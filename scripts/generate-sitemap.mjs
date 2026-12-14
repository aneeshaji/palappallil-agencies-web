/**
 * Builds public/sitemap.xml from the product data file so new models and
 * collection categories are picked up automatically.
 *
 * Usage: npm run sitemap
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://palappallilagencies.in').replace(/\/+$/, '');
const DATA_FILE = path.resolve('src/data/palappallilData.js');
const OUTPUT = path.resolve('public/sitemap.xml');

const STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/collections', changefreq: 'weekly', priority: '0.9' },
  { path: '/services', changefreq: 'monthly', priority: '0.8' },
  { path: '/projects', changefreq: 'monthly', priority: '0.8' },
  { path: '/about', changefreq: 'yearly', priority: '0.6' },
  { path: '/contact', changefreq: 'monthly', priority: '0.9' },
  { path: '/privacy', changefreq: 'yearly', priority: '0.3' },
  { path: '/terms', changefreq: 'yearly', priority: '0.3' },
];

function extractBlock(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  if (start === -1) return '';
  const end = endMarker ? source.indexOf(endMarker, start) : -1;
  return source.slice(start, end === -1 ? undefined : end);
}

async function run() {
  const source = await fs.readFile(DATA_FILE, 'utf8');
  const productsBlock = extractBlock(source, 'export const PRODUCTS = [', 'export const BULK_TIERS');

  const productIds = [...productsBlock.matchAll(/\n\s*id: '([^']+)'/g)].map((match) => match[1]);
  const categorySlugs = [
    ...new Set([...productsBlock.matchAll(/\n\s*categorySlug: '([^']+)'/g)].map((match) => match[1])),
  ];

  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    ...STATIC_ROUTES,
    ...categorySlugs.map((slug) => ({
      path: `/collections/${slug}`,
      changefreq: 'weekly',
      priority: '0.8',
    })),
    ...productIds.map((id) => ({
      path: `/product/${id}`,
      changefreq: 'monthly',
      priority: '0.7',
    })),
  ];

  const body = urls
    .map(
      (url) =>
        `  <url>\n    <loc>${SITE_URL}${url.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${url.changefreq}</changefreq>\n    <priority>${url.priority}</priority>\n  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  await fs.writeFile(OUTPUT, xml, 'utf8');
  console.log(`sitemap.xml written — ${urls.length} URLs (${productIds.length} products, ${categorySlugs.length} categories)`);
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
