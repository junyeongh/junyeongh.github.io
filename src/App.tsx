import '@fontsource-variable/noto-serif-kr';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import { ColorModeProvider } from '@kobalte/core/color-mode';
import { RouterProvider } from '@tanstack/solid-router';

import { createAppRouter } from '@/router';

import './index.css';

const router = createAppRouter();

/** While prerendering, src/setup.tsx renders the same tree with a router of its own. */
export default function App() {
  return (
    <ColorModeProvider>
      <RouterProvider router={router} />
    </ColorModeProvider>
  );
}
