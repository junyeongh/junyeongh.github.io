import { createFileRoute } from '@tanstack/solid-router';
import { For, type ParentProps } from 'solid-js';

import { pageHead } from '@/lib/head';

import { Section } from '@/components/Section';
import { SiteLink } from '@/components/SiteLink';

const SOCIAL = [
  { name: 'GitHub', handle: 'junyeongh', href: 'https://github.com/junyeongh' },
  { name: 'LinkedIn', handle: 'junyeongh', href: 'https://linkedin.com/in/junyeongh' },
  { name: "Hackers' Pub", handle: '@junyeongh', href: 'https://hackers.pub/@junyeongh' },
  {
    name: 'Bluesky',
    handle: '@junyeongh',
    server: '.bsky.social',
    href: 'https://bsky.app/profile/junyeongh.bsky.social',
  },
];

function ContactRow(props: ParentProps<{ name: string }>) {
  return (
    <div class="flex items-center gap-4">
      <dt class="text-ink-soft w-27 shrink-0">{props.name}</dt>
      <dd class="min-w-0 flex-1">{props.children}</dd>
    </div>
  );
}

function Contact() {
  return (
    <>
      <h1 class="sr-only">Contact</h1>
      <dl class="space-y-2">
        <ContactRow name="Email">
          <a href="mailto:yeong.heo@outlook.com">yeong.heo@outlook.com</a>
        </ContactRow>
        <ContactRow name="Discord">@junyeongh</ContactRow>
        <ContactRow name="Matrix">@junyeongh:matrix.org</ContactRow>
      </dl>
      <Section title="Social">
        <dl class="space-y-2">
          <For each={SOCIAL}>
            {(account) => (
              <ContactRow name={account.name}>
                <SiteLink href={account.href}>
                  {account.handle}
                  <wbr />
                  {account.server}
                </SiteLink>
              </ContactRow>
            )}
          </For>
        </dl>
      </Section>
    </>
  );
}

export const Route = createFileRoute('/contact')({
  head: () => pageHead('/contact', { title: 'Contact', description: 'How to reach Junyeong Heo.' }),
  component: Contact,
});
