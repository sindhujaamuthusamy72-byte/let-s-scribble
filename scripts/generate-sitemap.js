import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const SITE_URL = 'https://let-s-scribble.vercel.app';
const OUTPUT_PATH = fileURLToPath(new URL('../public/sitemap.xml', import.meta.url));
const STATIC_PATHS = ['/', '/about', '/products', '/why-choose-us', '/contact'];

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

async function loadCatalog() {
  const vite = await createServer({
    configFile: fileURLToPath(new URL('../vite.config.js', import.meta.url)),
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    const [{ PRODUCT_CATEGORIES }, { PRODUCTS_CATALOG, getProductsByCategory }] =
      await Promise.all([
        vite.ssrLoadModule('/src/data/productCategories.js'),
        vite.ssrLoadModule('/src/data/productsCatalog.js'),
      ]);

    return { PRODUCT_CATEGORIES, PRODUCTS_CATALOG, getProductsByCategory };
  } finally {
    await vite.close();
  }
}

function buildSitemapPaths({ PRODUCT_CATEGORIES, PRODUCTS_CATALOG, getProductsByCategory }) {
  const categoryPaths = PRODUCT_CATEGORIES.map((category) => {
    const pathname = new URL(category.to, SITE_URL).pathname;
    const match = pathname.match(/^\/products\/category\/([^/]+)$/);
    if (!match || !getProductsByCategory(match[1]).length) {
      throw new Error(`Category "${category.id}" has no valid product route: ${category.to}`);
    }
    return pathname;
  });

  const productIds = PRODUCTS_CATALOG.map((product) => product.id);
  if (new Set(productIds).size !== productIds.length) {
    throw new Error('The product catalog contains duplicate product IDs.');
  }

  return [
    ...STATIC_PATHS,
    ...categoryPaths,
    ...productIds.map((productId) => `/products/${encodeURIComponent(productId)}`),
  ];
}

async function generateSitemap() {
  const catalog = await loadCatalog();
  const paths = buildSitemapPaths(catalog);
  const urls = paths.map((pathname) => new URL(pathname, SITE_URL).href);

  if (new Set(urls).size !== urls.length) {
    throw new Error('The generated sitemap contains duplicate URLs.');
  }

  const entries = urls
    .map((url) => `  <url>\n    <loc>${escapeXml(url)}</loc>\n  </url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

  await mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await writeFile(OUTPUT_PATH, xml, 'utf8');
  console.log(`Generated ${OUTPUT_PATH} with ${urls.length} unique URLs.`);
}

generateSitemap().catch((error) => {
  console.error('Sitemap generation failed:', error);
  process.exitCode = 1;
});
