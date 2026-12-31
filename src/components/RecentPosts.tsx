import { createSignal, For, onSettled, Show } from 'solid-js';

import { useLanguage } from '@/lib/language';

import { ExternalLink } from '@/components/ExternalLink';

const FEED = 'https://junyeongh.github.io/blog/rss.xml';
const POST_COUNT = 3;

type Post = {
  title: string;
  url: string;
  date: Date;
  language: string;
};

function parseFeed(xml: string): Post[] {
  const feed = new DOMParser().parseFromString(xml, 'application/xml');
  const language = feed.querySelector('channel > language')?.textContent?.trim() ?? '';

  return [...feed.querySelectorAll('item')]
    .map((item) => {
      const text = (tag: string) => item.querySelector(`:scope > ${tag}`)?.textContent?.trim() ?? '';
      return { title: text('title'), url: text('link'), date: new Date(text('pubDate')), language };
    })
    .filter(({ title, url, date }) => title && /^https?:\/\//.test(url) && !Number.isNaN(date.getTime()))
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, POST_COUNT);
}

/**
 * Lists the newest posts of the blog, read in the browser so that a new post needs no build of this site.
 * Shows nothing when the feed can't be read, so put a link to all the posts next to it.
 */
export function RecentPosts() {
  const language = useLanguage();
  const [posts, setPosts] = createSignal<Post[]>([]);

  onSettled(() => {
    fetch(FEED)
      .then((response) => (response.ok ? response.text() : ''))
      .then((xml) => setPosts(parseFeed(xml)))
      .catch(() => {});
  });

  // Feeds give a bare date as midnight UTC, which is the day before in the Americas.
  const format = (date: Date) => date.toLocaleDateString(language(), { dateStyle: 'long', timeZone: 'UTC' });

  return (
    <Show when={posts().length > 0}>
      <ul class="mb-4 flex flex-col gap-4">
        <For each={posts()}>
          {(post) => (
            <li>
              <ExternalLink href={post.url} lang={post.language}>
                {post.title}
              </ExternalLink>
              <time datetime={post.date.toISOString().slice(0, 10)} class="text-ink-soft text-small block">
                {format(post.date)}
              </time>
            </li>
          )}
        </For>
      </ul>
    </Show>
  );
}
