import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getRouteMetadata } from '@/utils/routeMetadata';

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

export function RouteMetadata() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const metadata = getRouteMetadata(pathname, search);
    document.title = metadata.title;
    setMetaContent('meta[name="description"]', ['name', 'description'], metadata.description);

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
