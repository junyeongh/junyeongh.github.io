import { useRouter } from '@tanstack/solid-router';

/** Shows text from a Markdown file in src/content, which the build has already turned into HTML. */
export function Prose(props: { html: string }) {
  const router = useRouter();

  /** Opens the pages of this site without a reload, which the router only does for its own links. */
  const followLink = (event: MouseEvent) => {
    const link = (event.target as Element).closest('a');
    if (!link || event.defaultPrevented || event.button !== 0) {
      return;
    }
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    // The blog and the resume share this origin, but the router doesn't know them.
    if (link.origin !== location.origin || !Object.hasOwn(router.routesByPath, link.pathname)) {
      return;
    }
    event.preventDefault();
    router.history.push(link.pathname + link.search + link.hash);
  };

  return (
    <div
      class="[&_h2]:text-title [&_a[href^=http]]:after:text-ink-soft space-y-4 font-serif [&_a[href^=http]]:after:font-sans [&_a[href^=http]]:after:text-[0.8em] [&_a[href^=http]]:after:content-['\00a0↗'] [&_h2]:font-semibold"
      onClick={followLink}
      // oxlint-disable-next-line solid/no-innerhtml -- only holds files of this repository
      innerHTML={props.html}
    />
  );
}
