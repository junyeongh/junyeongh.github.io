import { LANGUAGES } from '@/lib/i18n';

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

function createPostItem({ title, url, date, language }: Post): HTMLLIElement {
  const item = document.createElement('li');

  const link = document.createElement('a');
  link.href = url;
  link.lang = language;
  link.textContent = title;

  const time = document.createElement('time');
  time.className = 'note';
  time.dateTime = date.toISOString().slice(0, 10);
  for (const displayLanguage of LANGUAGES) {
    const label = document.createElement('span');
    label.dataset.lang = displayLanguage;
    label.lang = displayLanguage;
    // Feeds give a bare date as midnight UTC, which is the day before in the Americas.
    label.textContent = date.toLocaleDateString(displayLanguage, { dateStyle: 'long', timeZone: 'UTC' });
    time.append(label);
  }

  item.append(link, time);
  return item;
}

/**
 * <recent-posts feed="https://example.com/rss.xml"></recent-posts>
 * Lists the newest posts of an RSS feed. Stays empty when the feed can't be
 * read, so put a link to all the posts next to it.
 * Renders in the light DOM to share the page's list and link styles.
 */
export class RecentPosts extends HTMLElement {
  async connectedCallback() {
    const feed = this.getAttribute('feed');
    if (!feed || this.childElementCount > 0) {
      return;
    }

    let posts: Post[];
    try {
      const response = await fetch(feed);
      posts = response.ok ? parseFeed(await response.text()) : [];
    } catch {
      posts = [];
    }

    if (posts.length > 0) {
      const list = document.createElement('ul');
      list.className = 'entries';
      list.append(...posts.map(createPostItem));
      this.replaceChildren(list);
    }
  }
}

if (!customElements.get('recent-posts')) {
  customElements.define('recent-posts', RecentPosts);
}
