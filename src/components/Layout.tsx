import { Link } from '@tanstack/solid-router';
import { createEffect, createMemo, createSignal, onSettled, Show, type ParentProps } from 'solid-js';

import { isHydrated, languageSearch, setHydrated, useLanguage } from '@/lib/language';
import { usePage } from '@/lib/location';

import { LanguageLinks } from '@/components/LanguageLinks';
import { Menu } from '@/components/Menu';
import { ThemeMenu } from '@/components/ThemeMenu';

const EMAIL = 'yeong.heo@outlook.com';

/** How long a jump may scroll before scrolling moves the mark in the menu again. */
const JUMP_DURATION = 900;

export function Layout(props: ParentProps) {
  const language = useLanguage();
  const page = usePage();
  const path = createMemo(() => page().path);
  const hash = createMemo(() => page().hash);
  // Follows the address until scrolling writes another section. The saved page has no hash, so hydration starts without it.
  const [section, setSection] = createSignal(() => {
    path();
    return isHydrated() ? hash() : '';
  });

  let main!: HTMLElement;
  let jumpEnds = 0;

  const jumpTo = (id: string, behavior: ScrollBehavior) => {
    const target = id ? document.getElementById(id) : null;
    const isReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    jumpEnds = Date.now() + JUMP_DURATION;
    setSection(target ? id : '');
    main.scrollTo({ top: target ? target.offsetTop - 12 : 0, behavior: isReduced ? 'instant' : behavior });
  };

  createEffect(
    () => ({ path: path(), hash: hash() }),
    (next, previous) => jumpTo(next.hash, previous?.path === next.path ? 'smooth' : 'instant')
  );

  onSettled(() => {
    setHydrated(true);
  });

  createEffect(
    () => ({ language: language(), isReady: isHydrated() }),
    ({ language, isReady }) => {
      document.documentElement.lang = language;
      if (isReady) {
        document.documentElement.removeAttribute('data-translating');
      }
    }
  );

  /** Marks the section being read; the reading line moves down with the page, so the last section gets its turn. */
  const markSection = () => {
    if (Date.now() < jumpEnds) {
      return;
    }
    const distance = main.scrollHeight - main.clientHeight;
    const readingLine = main.scrollTop + (distance > 0 ? (main.clientHeight * main.scrollTop) / distance : 0);
    const sections = [...main.querySelectorAll<HTMLElement>('section[id]')];
    setSection(sections.findLast((element) => element.offsetTop <= readingLine)?.id ?? '');
  };

  const name = () => (
    <Link to="/" search={languageSearch(language())} class="not-hover:no-underline">
      Junyeong Heo
    </Link>
  );

  return (
    <div class="xs:px-6 wide:max-w-[calc(56rem+1px)] wide:pt-12 wide:pb-8 short:h-auto short:min-h-dvh short:overflow-visible mx-auto flex h-dvh max-w-148 flex-col overflow-hidden px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <noscript class="text-ink-soft text-small pb-2 text-center">
        <p lang="ko">한국어로 보려면 JavaScript를 켜 주세요.</p>
      </noscript>

      <header class="wide:h-24 wide:shrink-0 wide:items-start flex items-center justify-between">
        <div class="font-heading text-title/11">
          <Show when={path() === '/'} fallback={<p>{name()}</p>}>
            <h1>{name()}</h1>
          </Show>
        </div>
        <div
          role="group"
          aria-label={language() === 'ko' ? '화면 설정' : 'Display settings'}
          class="text-small -mr-2 flex items-start justify-end"
        >
          <LanguageLinks />
          <ThemeMenu />
        </div>
      </header>

      {/* The menu's column is as wide as its widest label, the indented "Projects". */}
      <div class="wide:grid wide:min-h-0 wide:flex-1 wide:grid-cols-[4.2rem_1px_minmax(0,34rem)] wide:grid-rows-[minmax(0,1fr)] wide:justify-center wide:gap-x-10 contents">
        <Menu section={section()} onJump={(id) => jumpTo(id, 'smooth')} />
        <span aria-hidden="true" class="bg-line wide:block hidden" />
        <main
          ref={main}
          tabindex="0"
          onScroll={markSection}
          class="fade-edges wide:-mt-1 short:overflow-visible short:mask-none relative -mx-1 mt-5 -mr-4 min-h-0 flex-1 [scrollbar-width:thin] [scrollbar-color:var(--color-line)_transparent] overflow-y-auto overscroll-contain pt-3 pr-4 pb-8 pl-1 focus-visible:-outline-offset-2"
        >
          {props.children}
        </main>
      </div>

      <footer class="text-ink-soft wide:pt-4 text-small flex flex-wrap justify-between gap-x-4 pt-3">
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <span>&copy; {new Date().getFullYear()} Junyeong Heo</span>
      </footer>
    </div>
  );
}
