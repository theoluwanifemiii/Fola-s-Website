import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Scroll position per history entry, so Back and Forward return to where the visitor left.
const positions = new Map();

export default function ScrollManager({ location }) {
  const { pathname, hash, key } = location;
  const url = useLocation();
  const navType = useNavigationType();
  const lastPath = useRef(pathname);
  const shownKey = useRef(key);
  shownKey.current = key;

  // The URL changes while the outgoing page is still on screen, so record its position now.
  useLayoutEffect(() => {
    if (url.key !== shownKey.current) positions.set(shownKey.current, window.scrollY);
  }, [url.key]);

  // `navType` is read from the render that swapped the page in, not tracked as a dependency:
  // it changes with the URL, before the swap, and must not scroll the outgoing page.
  useLayoutEffect(() => {
    const newPage = lastPath.current !== pathname;
    lastPath.current = pathname;
    const behavior = newPage ? 'instant' : 'smooth';
    const saved = navType === 'POP' ? positions.get(key) : undefined;
    if (saved !== undefined) {
      window.scrollTo({ top: saved, left: 0, behavior });
      return;
    }
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: newPage ? 'instant' : 'auto' });
  }, [pathname, hash, key]);

  return null;
}
