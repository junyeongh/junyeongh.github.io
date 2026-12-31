const ORIGIN = 'https://junyeongh.github.io';

/** In English for both languages, because the saved page is the same file for both. */
export function pageHead(path: '/' | '/about' | '/contact', text: { title?: string; description: string }) {
  return {
    meta: [
      { title: text.title ? `${text.title} — Junyeong Heo` : 'Junyeong Heo' },
      { name: 'description', content: text.description },
    ],
    links: [
      { rel: 'alternate', hreflang: 'en', href: ORIGIN + path },
      { rel: 'alternate', hreflang: 'ko', href: `${ORIGIN}${path}?lang=ko` },
    ],
  };
}
