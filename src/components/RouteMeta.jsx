import { useEffect } from 'react';
import { headFor } from '../data/seo.js';

// Updates the prerendered head tags in place, so client-side navigation never leaves stale or
// duplicate tags. Tags are created only when missing (the dev server serves the bare template).
function upsert(selector, create) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  return el;
}

export default function RouteMeta({ pathname }) {
  useEffect(() => {
    const head = headFor(pathname);
    document.title = head.title;
    upsert('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }))
      .setAttribute('href', head.canonical);
    head.meta.forEach(([attr, key, content]) => {
      upsert(`meta[${attr}="${key}"]`, () => {
        const el = document.createElement('meta');
        el.setAttribute(attr, key);
        return el;
      }).setAttribute('content', content);
    });
  }, [pathname]);
  return null;
}
