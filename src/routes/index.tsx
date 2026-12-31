import { createFileRoute } from '@tanstack/solid-router';

import { pageHead } from '@/lib/head';
import { useLanguage } from '@/lib/language';

import { ExternalLink } from '@/components/ExternalLink';
import { Prose } from '@/components/Prose';
import { RecentPosts } from '@/components/RecentPosts';
import { Section } from '@/components/Section';

import en from '@/content/home.en.md';
import ko from '@/content/home.ko.md';

const PAGES = { en, ko };

function Home() {
  const language = useLanguage();
  const page = () => PAGES[language()];
  const text = () => page().frontmatter;

  return (
    <>
      <Prose html={page().md} />
      <Section title={text().writing}>
        <RecentPosts />
        <p>
          <ExternalLink href="https://junyeongh.github.io/blog/">{text().allPosts}</ExternalLink>
        </p>
      </Section>
    </>
  );
}

export const Route = createFileRoute('/')({
  head: () => pageHead('/', { description: 'Personal site of Junyeong Heo.' }),
  component: Home,
});
