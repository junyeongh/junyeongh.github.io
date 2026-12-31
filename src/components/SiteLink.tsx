import { Globe } from '@lucide/solid';
import { Show, type ParentProps } from 'solid-js';

/** Named by the host they stand for. They are saved here so that a visit tells no other site about the visitor. */
const ICONS = import.meta.glob<string>('../assets/site-icons/*', { eager: true, query: '?url', import: 'default' });

const iconByHost = new Map(
  Object.entries(ICONS).map(([path, url]) => [path.slice(path.lastIndexOf('/') + 1, path.lastIndexOf('.')), url])
);

/** A link to another site that stands on its own line, with the icon of the site. In text, use ExternalLink. */
export function SiteLink(props: ParentProps<{ href: string }>) {
  const icon = () => iconByHost.get(new URL(props.href).hostname.replace(/^www\./, ''));

  return (
    <a
      href={props.href}
      rel="external"
      target="_blank"
      class="group relative flex w-fit max-w-full items-center gap-2.5 py-1 no-underline before:absolute before:inset-x-0 before:-inset-y-1"
    >
      {/* Icons are drawn for a light background, so the plate stays light in the dark theme. */}
      <span class="ring-line grid size-7 shrink-0 place-items-center rounded-lg bg-[light-dark(var(--color-surface),var(--color-ink))] text-[light-dark(var(--color-ink-soft),var(--color-surface))] ring-1">
        <Show when={icon()} fallback={<Globe size={16} strokeWidth={1.5} aria-hidden="true" />}>
          {(url) => <img src={url()} alt="" width="16" height="16" />}
        </Show>
      </span>
      <span class="after:text-ink-soft decoration-accent/55 min-w-0 underline group-hover:decoration-current after:text-[0.8em] after:content-['\00a0↗']">
        {props.children}
      </span>
    </a>
  );
}
