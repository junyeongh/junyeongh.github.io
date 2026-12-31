import markdown from '@motherload/md/vite';
import solid from '@solidjs/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import { marked } from 'marked';
import { defineConfig, type Plugin } from 'vite';

/**
 * Turns the body of an imported Markdown file into HTML, with links to other sites opening in a new tab.
 * It changes the module that @motherload/md has made of the file.
 */
function markdownToHtml(): Plugin {
  return {
    name: 'markdown-to-html',
    async transform(code, id) {
      if (!id.endsWith('.md')) {
        return;
      }
      const body = /^export const md = (".*");$/m.exec(code);
      if (!body) {
        this.error('@motherload/md no longer exports the body as a string on a line of its own.');
      }
      const html = (await marked.parse(JSON.parse(body[1]))).replaceAll(
        '<a href="http',
        '<a target="_blank" href="http'
      );
      return { code: code.replace(body[0], () => `export const md = ${JSON.stringify(html)};`), map: null };
    },
  };
}

export default defineConfig({
  plugins: [
    // Writes src/routeTree.gen.ts from src/routes; it has to come before solid().
    tanstackRouter({ target: 'solid', autoCodeSplitting: true }),
    // `ssr` is for scripts/prerender.ts, which saves the rendered pages; the site itself has no server.
    solid({ start: { renderMode: 'async', serverRenderSetup: './src/setup.tsx' }, ssr: true, diagnostics: true }),
    markdown(),
    markdownToHtml(),
    tailwindcss(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  ssr: {
    // Node can't load the CSS files that src/App.tsx imports from these.
    noExternal: ['@fontsource-variable/noto-serif-kr', 'pretendard'],
  },
  build: {
    assetsInlineLimit: 0,
  },
});
