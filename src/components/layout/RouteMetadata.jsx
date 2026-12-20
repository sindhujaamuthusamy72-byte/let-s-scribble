import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getRouteMetadata, getStructuredData } from '@/utils/routeMetadata';

function setMetaContent(selector, attribute, value) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    const [key, name] = attribute;
    element.setAttribute(key, name);
    document.head.append(element);
  }
  element.setAttribute('content', value);
}

function setStructuredData(metadata) {
  let script = document.head.querySelector('script#structured-data');
  if (!script) {
    script = document.createElement('script');
    script.id = 'structured-data';
    script.type = 'application/ld+json';
    document.head.append(script);
  }
  script.textContent = JSON.stringify(getStructuredData(metadata)).replace(/</g, '\\u003c');
}

export function RouteMetadata() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const metadata = getRouteMetadata(pathname, search);
    document.title = metadata.title;
    setMetaContent('meta[name="description"]', ['name', 'description'], metadata.description);
    setMetaContent('meta[property="og:type"]', ['property', 'og:type'], metadata.openGraphType);
    setMetaContent('meta[property="og:title"]', ['property', 'og:title'], metadata.title);
    setMetaContent(
      'meta[property="og:description"]',
      ['property', 'og:description'],
      metadata.description
    );
    setMetaContent(
      'meta[property="og:url"]',
      ['property', 'og:url'],
      metadata.canonical || 'https://let-s-scribble.vercel.app/'
    );
    setMetaContent('meta[property="og:image"]', ['property', 'og:image'], metadata.image);
    setMetaContent(
      'meta[property="og:image:alt"]',
      ['property', 'og:image:alt'],
      metadata.imageAlt
    );
    setMetaContent('meta[name="twitter:title"]', ['name', 'twitter:title'], metadata.title);
    setMetaContent(
      'meta[name="twitter:description"]',
      ['name', 'twitter:description'],
      metadata.description
    );
    setMetaContent('meta[name="twitter:image"]', ['name', 'twitter:image'], metadata.image);
    setStructuredData(metadata);
    setMetaContent(
      'meta[name="robots"]',
      ['name', 'robots'],
      metadata.indexable ? 'index,follow,max-image-preview:large' : 'noindex,follow'
    );

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (metadata.canonical) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.append(canonical);
      }
      canonical.setAttribute('href', metadata.canonical);
    } else {
      canonical?.remove();
    }
  }, [pathname, search]);

  return null;
}
