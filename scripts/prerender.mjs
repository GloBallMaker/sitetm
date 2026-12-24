// Static site generation: renders every route to its own HTML file so search engines get full
// content, per-page meta tags and structured data without executing JavaScript.
// Run after `vite build` (client) and `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, preloadAllPages, getPrerenderRoutes, legacyRedirects, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

await preloadAllPages();

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');

function toHtml(url, { emptyRoot = false } = {}) {
  const { html, head, lang } = render(url);
  // Replacer functions, because "$" sequences in article text are special in replacement strings.
  // English pages have next to no Cyrillic text, so they do not preload that font.
  const page = lang === 'en' ? template.replace(/\s*<link rel="preload"[^>]*cyrillic[^>]*>/, '') : template;
  return page
    .replace('<html lang="uk">', `<html lang="${lang}">`)
    .replace(/<title data-seo>.*?<\/title>/s, '')
    .replace('<!--seo-head-->', () => head)
    .replace('<div id="root"></div>', () => (emptyRoot ? '<div id="root"></div>' : `<div id="root">${html}</div>`));
}

// "/" -> index.html, "/team" -> team.html, "/en/blog/x" -> en/blog/x.html.
// Netlify, Vercel (cleanUrls) and Cloudflare Pages all serve these at the extensionless URL.
const fileFor = (url) => (url === '/' ? 'index.html' : `${url.slice(1)}.html`);

const routes = getPrerenderRoutes();
for (const route of routes) {
  const file = path.join(dist, fileFor(route.path));
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, toHtml(route.path));
}

// 404 page: hosts serve it with a real 404 status. Its #root is left empty so the client router
// renders whatever URL was requested (including legacy redirects) instead of hydrating the 404 markup.
await fs.writeFile(path.join(dist, '404.html'), toHtml('/404-not-found', { emptyRoot: true }));

// sitemap.xml with hreflang alternates
const today = new Date().toISOString().slice(0, 10);
const loc = (p) => `${SITE_URL}${p === '/' ? '/' : p}`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes
  .map((r) => {
    const alternates =
      r.langs.length > 1
        ? [
            ...r.langs.map((l) => {
              const href = l === 'uk' ? r.basePath : r.basePath === '/' ? '/en' : `/en${r.basePath}`;
              return `    <xhtml:link rel="alternate" hreflang="${l}" href="${loc(href)}"/>`;
            }),
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${loc(r.basePath)}"/>`,
          ].join('\n') + '\n'
        : '';
    return `  <url>
    <loc>${loc(r.path)}</loc>
${alternates}    <lastmod>${r.lastmod ?? today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap);

// Netlify / Cloudflare Pages redirects (Vercel uses vercel.json, generated from the same list).
const redirects = legacyRedirects.map(([from, to]) => `${from}  ${to}  301`).join('\n') + '\n';
await fs.writeFile(path.join(dist, '_redirects'), redirects);

await fs.rm(ssrDir, { recursive: true, force: true });

console.log(`Prerendered ${routes.length} pages, 404.html, sitemap.xml and ${legacyRedirects.length} redirects.`);
