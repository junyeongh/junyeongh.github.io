import '@fontsource/gowun-dodum';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import { RouterProvider } from '@tanstack/solid-router';

import { createAppRouter } from '@/router';

import './index.css';

const router = createAppRouter();

/** While prerendering, src/setup.tsx renders the same tree with a router of its own. */
export default function App() {
  return <RouterProvider router={router} />;
}
