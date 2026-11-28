import { useEffect, useRef } from 'react';

export default function ScrollManager({ location }) {
  const { pathname, hash } = location;
  const lastPath = useRef(pathname);

  useEffect(() => {
    const newPage = lastPath.current !== pathname;
    lastPath.current = pathname;
    const behavior = newPage ? 'instant' : 'smooth';
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: newPage ? 'instant' : 'auto' });
  }, [pathname, hash, location.key]);

  return null;
}
