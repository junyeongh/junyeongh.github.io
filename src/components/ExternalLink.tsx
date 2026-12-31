import type { ParentProps } from 'solid-js';

/** The blog and the resume share this origin, so `external` keeps the router from handling their links. */
export function ExternalLink(props: ParentProps<{ href: string; lang?: string }>) {
  return (
    <a
      href={props.href}
      lang={props.lang}
      rel="external"
      target="_blank"
      class="after:text-ink-soft after:font-sans after:text-[0.8em] after:content-['\00a0↗']"
    >
      {props.children}
    </a>
  );
}
