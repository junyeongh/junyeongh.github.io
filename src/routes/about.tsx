import { createFileRoute } from '@tanstack/solid-router';
import { For, Show } from 'solid-js';

import { pageHead } from '@/lib/head';
import { useLanguage } from '@/lib/language';

import { ExternalLink } from '@/components/ExternalLink';
import { Prose } from '@/components/Prose';
import { Section } from '@/components/Section';

import en from '@/content/about.en.md';
import ko from '@/content/about.ko.md';

const PAGES = { en, ko };

function About() {
  const language = useLanguage();
  const page = () => PAGES[language()];
  const text = () => page().frontmatter;

  return (
    <>
      <h1 class="sr-only">{text().title}</h1>
      <p class="text-small/7 mb-6 flex flex-wrap gap-x-6">
        <For each={text().resumes}>
          {(resume) => (
            <a href={resume.href} rel="external" target="_blank" class="not-first:not-hover:text-ink-soft">
              {resume.label}
            </a>
          )}
        </For>
      </p>
      <Prose html={page().md} />

      <Section id="work" title={text().work.title}>
        <ul class="flex flex-col gap-6">
          <For each={text().work.positions}>
            {(position) => (
              <li>
                <h3 class="font-serif font-semibold">{position.title}</h3>
                <p class="text-ink-soft text-small">{position.note}</p>
                <p class="mt-1 font-serif">{position.text}</p>
              </li>
            )}
          </For>
        </ul>
      </Section>
      <Section id="projects" title={text().projects.title}>
        <ul class="flex flex-col gap-4">
          <For each={text().projects.items}>
            {(project) => (
              <li>
                <h3 class="font-serif font-semibold">
                  <Show when={project.url} fallback={project.title}>
                    {(url) => <ExternalLink href={url()}>{project.title}</ExternalLink>}
                  </Show>
                </h3>
                <p class="text-ink-soft text-small">{project.note}</p>
              </li>
            )}
          </For>
        </ul>
      </Section>
    </>
  );
}

export const Route = createFileRoute('/about')({
  head: () => pageHead('/about', { title: 'About', description: 'About Junyeong Heo, with work and projects.' }),
  component: About,
});
