import type { ParentProps } from 'solid-js';

import { ColorModeScript } from '@kobalte/core/color-mode';
import { HydrationScript } from '@solidjs/web';

/** Hides the English text of the saved page until the site has put the Korean in its place. */
const markTranslating = `if(new URLSearchParams(location.search).get('lang')==='ko')document.documentElement.setAttribute('data-translating','')`;

export default function Document(props: ParentProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <ColorModeScript />
        {/* oxlint-disable-next-line solid/no-innerhtml -- a constant, with nothing from outside in it */}
        <script innerHTML={markTranslating} />
        <HydrationScript />
      </head>
      <body>{props.children}</body>
    </html>
  );
}
