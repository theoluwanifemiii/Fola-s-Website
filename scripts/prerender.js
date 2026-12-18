// Runs after the client and SSR builds (see "build" in package.json). Writes one HTML file per
// route with its own head tags and rendered markup, so crawlers, link previews and visitors
// without JavaScript get the page itself, then writes sitemap.xml from the same route list.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { render, PAGES, headFor } from '../.ssr/entry-server.js';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');

const escape = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function headHtml(path) {
  const head = headFor(path);
  return [
    `<title>${escape(head.title)}</title>`,
    `<link rel="canonical" href="${escape(head.canonical)}">`,
    ...head.meta.map(([attr, key, content]) => `<meta ${attr}="${key}" content="${escape(content)}">`),
  ].join('\n');
}

function fill(template, marker, value) {
  if (!template.includes(marker)) throw new Error(`dist/index.html has no ${marker}`);
  return template.replace(marker, () => value);
}

const template = await readFile(join(dist, 'index.html'), 'utf8');

for (const path of Object.keys(PAGES)) {
  const app = render(path);
  if (!app) throw new Error(`Rendering ${path} produced no markup`);
  let html = fill(template, '<!--app-head-->', headHtml(path));
  html = fill(html, '<div id="root"></div>', `<div id="root">${app}</div>`);
  // "/about" is served from about.html ("cleanUrls" in vercel.json).
  const file = join(dist, path === '/' ? 'index.html' : `${path.slice(1)}.html`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`prerendered ${path}`);
}

const urls = Object.keys(PAGES).map((path) => `  <url><loc>${escape(headFor(path).canonical)}</loc></url>`);
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
);
console.log(`wrote sitemap.xml (${urls.length} URLs)`);
