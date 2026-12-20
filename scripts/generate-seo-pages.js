import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { createServer } from 'vite';

const ROOT_DIRECTORY = fileURLToPath(new URL('../', import.meta.url));
const DIST_DIRECTORY = path.join(ROOT_DIRECTORY, 'dist');
const INDEX_PATH = path.join(DIST_DIRECTORY, 'index.html');
const VITE_CONFIG_PATH = path.join(ROOT_DIRECTORY, 'vite.config.js');

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const replacements = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return replacements[character];
  });
}

function replaceHeadTag(html, pattern, tag) {
  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }
  return html.replace('</head>', `  ${tag}\n  </head>`);
}

function replaceMeta(html, attribute, name, content) {
  const pattern = new RegExp(`<meta\\s+${attribute}=["']${name}["'][^>]*>`, 'i');
  return replaceHeadTag(
    html,
    pattern,
    `<meta ${attribute}="${escapeHtml(name)}" content="${escapeHtml(content)}" />`
  );
}

function buildRouteHtml(baseHtml, pathname, metadata, structuredData, siteUrl) {
  const canonicalUrl = metadata.canonical || new URL(pathname, siteUrl).href;
  const robots = metadata.indexable
    ? 'index,follow,max-image-preview:large'
    : 'noindex,follow';
  let html = replaceHeadTag(
    baseHtml,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(metadata.title)}</title>`
  );

  html = replaceMeta(html, 'name', 'description', metadata.description);
  html = replaceMeta(html, 'name', 'robots', robots);
  html = replaceMeta(html, 'property', 'og:type', metadata.openGraphType);
  html = replaceMeta(html, 'property', 'og:title', metadata.title);
  html = replaceMeta(html, 'property', 'og:description', metadata.description);
  html = replaceMeta(html, 'property', 'og:url', canonicalUrl);
  html = replaceMeta(html, 'property', 'og:image', metadata.image);
  html = replaceMeta(html, 'property', 'og:image:alt', metadata.imageAlt);
  html = replaceMeta(html, 'name', 'twitter:title', metadata.title);
  html = replaceMeta(html, 'name', 'twitter:description', metadata.description);
  html = replaceMeta(html, 'name', 'twitter:image', metadata.image);
  html = replaceHeadTag(
    html,
    /<link\s+rel=["']canonical["'][^>]*>/i,
    metadata.canonical
      ? `<link rel="canonical" href="${escapeHtml(metadata.canonical)}" />`
      : ''
  );

  const jsonLd = JSON.stringify(structuredData).replace(/</g, '\\u003c');
  return replaceHeadTag(
    html,
    /<script\s+id=["']structured-data["'][^>]*>[\s\S]*?<\/script>/i,
    `<script id="structured-data" type="application/ld+json">${jsonLd}</script>`
  );
}

function outputPathForRoute(pathname) {
  const segments = pathname.split('/').filter(Boolean);
  if (!segments.length) {
    return INDEX_PATH;
  }
  const fileName = `${segments.pop()}.html`;
  return path.join(DIST_DIRECTORY, ...segments, fileName);
}

async function loadRouteMetadata() {
  const vite = await createServer({
    configFile: VITE_CONFIG_PATH,
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    return await vite.ssrLoadModule('/src/utils/routeMetadata.js');
  } finally {
    await vite.close();
  }
}

async function generateSeoPages() {
  const { getRouteMetadata, getSeoRoutePaths, getStructuredData, SITE_URL } =
    await loadRouteMetadata();
  const baseHtml = await readFile(INDEX_PATH, 'utf8');
  const routePaths = getSeoRoutePaths();
  if (new Set(routePaths).size !== routePaths.length) {
    throw new Error('The generated SEO route list contains duplicate paths.');
  }

  for (const pathname of routePaths) {
    const metadata = getRouteMetadata(pathname);
    const html = buildRouteHtml(
      baseHtml,
      pathname,
      metadata,
      getStructuredData(metadata),
      SITE_URL
    );
    const outputPath = outputPathForRoute(pathname);
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html, 'utf8');
  }

  console.log(`Generated static SEO metadata for ${routePaths.length} application routes.`);
}

generateSeoPages().catch((error) => {
  console.error('Static SEO page generation failed:', error);
  process.exitCode = 1;
});
