// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { copyFileSync, readdirSync, readFileSync } from 'node:fs';

const SITE_URL = 'https://aroheina.online';

/* ---------- lastmod for the sitemap ----------
   Read each post's front matter and use updatedAt (or publishedAt) as its <lastmod>.
   Listing pages get the newest date of the posts they show. Pages with no reliable
   date (About, Privacy, ...) get NO lastmod: a missing date is better than a wrong one. */
const day = (d) => new Date(d).toISOString().slice(0, 10);

function readPosts() {
  const dir = new URL('./src/content/posts/', import.meta.url);
  return readdirSync(dir)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => {
      const raw = readFileSync(new URL(f, dir), 'utf8');
      const fm = (raw.match(/^---\r?\n([\s\S]*?)\r?\n---/) ?? [])[1] ?? '';
      const get = (key) => {
        const m = fm.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
        return m ? m[1].trim().replace(/^["']|["']$/g, '') : undefined;
      };
      const block = fm.match(/^topics:\s*\r?\n((?:[ \t]+-[^\n]*\r?\n?)+)/m)?.[1] ?? '';
      const inline = fm.match(/^topics:\s*\[(.*)\]/m)?.[1] ?? '';
      const topics = [...(block || inline).matchAll(/["']?([a-z0-9][a-z0-9-]*)["']?\s*(?:,|\r?\n|$)/g)].map((m) => m[1]);
      return {
        slug: get('slug') ?? f.replace(/\.mdx?$/, ''),
        date: get('updatedAt') ?? get('publishedAt'),
        draft: get('draft') === 'true',
        topics,
      };
    })
    .filter((p) => p.date && !p.draft);
}

const posts = readPosts();
const newest = (list) => list.map((p) => day(p.date)).sort().at(-1);
const lastmod = new Map();
for (const p of posts) lastmod.set(`${SITE_URL}/posts/${p.slug}/`, day(p.date));
if (posts.length) {
  for (const path of ['/', '/posts/', '/topics/']) lastmod.set(SITE_URL + path, /** @type {string} */ (newest(posts)));
  for (const t of new Set(posts.flatMap((p) => p.topics))) {
    lastmod.set(`${SITE_URL}/topics/${t}/`, /** @type {string} */ (newest(posts.filter((p) => p.topics.includes(t)))));
  }
}

// Tools: lastmod from the "updated" date in src/tools.ts
try {
  const toolsSrc = readFileSync(new URL('./src/tools.ts', import.meta.url), 'utf8');
  const tools = [...toolsSrc.matchAll(/slug:\s*'([^']+)'[\s\S]*?updated:\s*'([^']+)'/g)].map((m) => ({ slug: m[1], updated: m[2] }));
  for (const t of tools) lastmod.set(`${SITE_URL}/tools/${t.slug}/`, day(t.updated));
  if (tools.length) lastmod.set(`${SITE_URL}/tools/`, tools.map((t) => day(t.updated)).sort().at(-1));
} catch {
  /* no tools file: nothing to add */
}

/**
 * @astrojs/sitemap writes sitemap-index.xml + sitemap-0.xml.
 * This tiny integration also copies the index to /sitemap.xml so the
 * conventional URL works (the index points to the real sitemap files).
 * It must come AFTER sitemap() in the integrations list.
 */
const sitemapAlias = {
  name: 'sitemap-alias',
  hooks: {
    'astro:build:done': ({ dir }) => {
      copyFileSync(new URL('sitemap-index.xml', dir), new URL('sitemap.xml', dir));
    },
  },
};

export default defineConfig({
  site: SITE_URL,
  base: '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    mdx(),
    sitemap({
      serialize(item) {
        const lm = lastmod.get(item.url);
        if (lm) item.lastmod = lm;
        return item;
      },
    }),
    sitemapAlias,
  ],
  markdown: { shikiConfig: { theme: 'github-light' } },
});
