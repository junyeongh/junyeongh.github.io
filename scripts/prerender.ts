/* Saves every page as HTML in dist/client, by asking the built server for it and following its links. */
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ORIGIN = 'https://junyeongh.github.io';
const NOT_FOUND = '/404.html';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const { handleRequest } = (await import(join(dist, 'server/server.js'))) as {
  handleRequest: (request: Request) => Promise<Response>;
};

async function render(path: string, status: number): Promise<string> {
  const response = await handleRequest(new Request(ORIGIN + path, { headers: { accept: 'text/html' } }));
  if (response.status !== status) {
    throw new Error(`${path} answered ${response.status} instead of ${status}`);
  }
  return response.text();
}

const pages = new Map<string, string>();
const paths = new Set(['/']);
for (const path of paths) {
  const html = await render(path, 200);
  pages.set(path, html);
  for (const [, link] of html.matchAll(/<a\b[^>]*\shref="(\/[^"#?]*)/g)) {
    paths.add(link);
  }
}

/** GitHub Pages serves /about from about.html. */
function fileFor(path: string): string {
  return path.endsWith('/') ? `${path}index.html` : `${path}.html`;
}

const files = new Map([...pages].map(([path, html]) => [fileFor(path), html]));

// It answers any address, so the router could try to hydrate it as another page.
files.set(NOT_FOUND, (await render(NOT_FOUND, 404)).replaceAll(/<script type="module"[^>]*>.*?<\/script>/gs, ''));

for (const [name, html] of files) {
  const file = join(dist, 'client', name);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(name);
}

await rm(join(dist, 'server'), { recursive: true });
