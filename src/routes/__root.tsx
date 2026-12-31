import { createRootRoute, HeadContent, Outlet } from '@tanstack/solid-router';

import { Layout } from '@/components/Layout';
import { languageSearch, type LanguageSearch } from '@/lib/language';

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
