import { createRootRoute, HeadContent, Outlet } from '@tanstack/solid-router';

import { languageSearch, type LanguageSearch } from '@/lib/language';

import { Layout } from '@/components/Layout';

export const Route = createRootRoute({
  validateSearch: (search: Record<string, unknown>): LanguageSearch => languageSearch(search.lang),
  head: () => ({ meta: [{ title: 'Junyeong Heo' }] }),
  component: () => (
    <>
      <HeadContent />
      <Layout>
        <Outlet />
      </Layout>
    </>
  ),
});
