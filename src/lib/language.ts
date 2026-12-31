import { useRouterState } from '@tanstack/solid-router';
import { createSignal } from 'solid-js';

import type { Language } from '@/types';

/** What `?lang=` holds; English pages leave it out. */
export type LanguageSearch = { lang?: 'ko' };

export function languageSearch(language: unknown): LanguageSearch {
  return { lang: language === 'ko' ? 'ko' : undefined };
}

// The saved pages are in English, and hydration needs the browser to start from the same text.
const [isHydrated, setHydrated] = createSignal(false);
export { isHydrated, setHydrated };

export function useLanguage(): () => Language {
  const lang = useRouterState({ select: (state) => (state.location.search as LanguageSearch).lang });
  return () => (isHydrated() && lang() === 'ko' ? 'ko' : 'en');
}
