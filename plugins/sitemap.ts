import type { Plugin } from 'vite';

import { relative } from 'node:path';

import { routeEntries, routesDirectory } from './routes.ts';

const ORIGIN = 'https://junyeongh.github.io';

/** Pages marked `noindex`, which a sitemap shouldn't ask search engines to visit. */
const UNLISTED = /^old\//;

/** Writes sitemap.xml, listing every route at the address GitHub Pages serves it from. */
export function sitemap(): Plugin {
  return {
    name: 'site-sitemap',
    apply: 'build',

    generateBundle() {
      const urls = routeEntries()
        .map((file) => relative(routesDirectory, file).replaceAll('\\', '/'))
        .filter((route) => !UNLISTED.test(route))
        .map((route) => route.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, ''))
        .sort()
        .map((path) => `  <url><loc>${ORIGIN}/${path}</loc></url>`);

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
      });
    },
  };
}
