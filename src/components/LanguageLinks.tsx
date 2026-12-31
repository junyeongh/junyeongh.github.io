import { Link } from '@tanstack/solid-router';
import { For, Show } from 'solid-js';

import type { Language } from '@/types';

import { isHydrated, languageSearch } from '@/lib/language';
import { usePage } from '@/lib/location';

const LANGUAGES: readonly { code: Language; name: string }[] = [
  { code: 'en', name: 'EN' },
  { code: 'ko', name: '한국어' },
];

const PAGES = ['/', '/about', '/contact'] as const;

function Links() {
  const page = usePage();
  // An unknown address has no translation, so its links lead home.
  const route = () => PAGES.find((path) => path === page().path) ?? '/';

  return (
    <For each={LANGUAGES}>
      {(language) => (
        <Link
          to={route()}
          search={languageSearch(language.code)}
          activeOptions={{ explicitUndefined: true }}
          lang={language.code}
          hreflang={language.code}
          class="text-ink-soft aria-[current=page]:text-ink aria-[current=page]:decoration-accent grid h-11 min-w-11 place-items-center px-2 no-underline underline-offset-[0.4em] aria-[current=page]:underline"
        >
          {language.name}
        </Link>
      )}
    </For>
  );
}

/** Rendered anew after hydration, which would leave the mark on English for a Korean address. */
export function LanguageLinks() {
  return (
    <Show when={isHydrated()} fallback={<Links />}>
      <Links />
    </Show>
  );
}
