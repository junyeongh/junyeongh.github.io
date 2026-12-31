import { Link } from '@tanstack/solid-router';
import { For, Show } from 'solid-js';

import { languageSearch, useLanguage } from '@/lib/language';
import { usePage } from '@/lib/location';

import { ExternalLink } from '@/components/ExternalLink';

type MenuItem = {
  to: '/' | '/about' | '/contact';
  /** The id of an element on the page. */
  section?: string;
  label: string;
};

const ITEMS: readonly MenuItem[] = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/about', section: 'work', label: 'Work' },
  { to: '/about', section: 'projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

type MenuProps = {
  /** The section being read, or an empty string above the first one. */
  section: string;
  /** Called for a link to the page that is already open, which the router doesn't scroll. */
  onJump: (section: string) => void;
};

export function Menu(props: MenuProps) {
  const page = usePage();
  const language = useLanguage();

  return (
    <nav
      aria-label={language() === 'ko' ? '주 메뉴' : 'Primary'}
      class="border-line xs:gap-x-4.5 wide:mt-0 wide:block wide:border-0 mt-2 flex flex-wrap gap-x-2.5 border-b"
    >
      <For each={ITEMS}>
        {(item) => {
          const isOnPage = () => item.to === page().path;
          const isMarked = () => isOnPage() && (item.section ?? '') === props.section;

          return (
            <div class={['relative items-center', item.section ? 'wide:flex text-small hidden h-9 pl-4' : 'flex h-11']}>
              <Link
                to={item.to}
                search={languageSearch(language())}
                hash={item.section}
                activeOptions={{ exact: true, includeHash: item.section !== undefined }}
                // The router joins an array with commas when the link is active.
                // oxlint-disable-next-line solid/prefer-structured-class
                class={`no-underline ${(item.section ? isMarked() : isOnPage()) ? 'text-accent' : 'text-ink-soft hover:text-accent'}`}
                onClick={() => isOnPage() && props.onJump(item.section ?? '')}
              >
                {item.label}
              </Link>
              {/* The point where the item meets the line; narrow screens hide the sections, so there the page keeps it. */}
              <Show when={isOnPage()}>
                <span
                  aria-hidden="true"
                  class={[
                    'bg-accent ring-surface wide:bottom-auto wide:left-[calc(100%+37px)] absolute -bottom-1 left-[calc(50%-3.5px)] size-[7px] rounded-full ring-4 [corner-shape:round]',
                    { 'wide:hidden': !isMarked() },
                  ]}
                />
              </Show>
            </div>
          );
        }}
      </For>
      <div class="text-ink-soft wide:mt-4 wide:ml-0 ml-auto flex h-11 items-center [&_a]:no-underline">
        <ExternalLink href="https://junyeongh.github.io/blog/">Blog</ExternalLink>
      </div>
    </nav>
  );
}
