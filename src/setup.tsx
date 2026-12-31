import type { RequestEvent, ResponseStub } from '@solidjs/web';

import { ColorModeProvider } from '@kobalte/core/color-mode';
import { createMemoryHistory, RouterProvider } from '@tanstack/solid-router';

import { createAppRouter } from '@/router';

/** Prepares a page for prerendering: the router has to have loaded it before it renders. */
export default async function setup(event: RequestEvent & { response: ResponseStub }) {
  const { pathname } = new URL(event.request.url);
  const router = createAppRouter(createMemoryHistory({ initialEntries: [pathname] }));
  await router.load();

  const result = router._serverResult;
  if (result?.type === 'redirect') {
    event.response.headers.set('location', result.redirect.headers.get('location') ?? '/');
    event.response.status = result.redirect.status;
    return () => null;
  }
  if (result) {
    event.response.status = result.status;
  }

  return () => (
    <ColorModeProvider>
      <RouterProvider router={router} />
    </ColorModeProvider>
  );
}
