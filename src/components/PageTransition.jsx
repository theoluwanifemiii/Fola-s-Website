import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { CASE_TEASERS } from '../data/caseStudies.js';

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;



const holds = new Map();
const syncHold = () => {
  const held = [...holds.values()].some((n) => n > 0);
  document.documentElement.classList.toggle('is-held', held);
};

export function useHold(key, active, releaseDelay = 0) {
  useLayoutEffect(() => {
    if (!active) return undefined;
    holds.set(key, (holds.get(key) || 0) + 1);
    syncHold();
    return () => {
      const release = () => {
        holds.set(key, (holds.get(key) || 1) - 1);
        syncHold();
      };
      if (releaseDelay) setTimeout(release, releaseDelay);
      else release();
    };
  }, [key, active, releaseDelay]);
}



// Keep in step with the .curtain animations in motion.css.
const COVER_MS = 400;
const REVEAL_MS = 500;

function labelFor({ pathname, hash }) {
  if (pathname === '/') return hash === '#work' ? 'WORK' : 'HOME';
  if (pathname === '/about') return 'ABOUT';
  if (pathname === '/writing') return 'COPYWRITING';
  if (pathname === '/corner') return "FỌLÁ'S CORNER";
  const slug = pathname.match(/^\/work\/([^/]+)/)?.[1];
  return CASE_TEASERS[slug]?.name ?? '';
}


export function usePageTransition() {
  const location = useLocation();
  const navType = useNavigationType();
  const [shown, setShown] = useState(location);
  const [stage, setStage] = useState('idle'); // 'idle' | 'cover' | 'reveal'
  const [label, setLabel] = useState('');

  const latest = useRef(location);
  latest.current = location;
  const shownRef = useRef(shown);
  shownRef.current = shown;

  useEffect(() => {
    if (location.key === shownRef.current.key) return;
    // Only a link click (PUSH) gets the curtain. Back, Forward and redirects swap at once.
    if (location.pathname === shownRef.current.pathname || navType !== 'PUSH' || reducedMotion()) {
      setShown(location);
      return;
    }
    setLabel(labelFor(location));
    setStage('cover');
  }, [location]);

  useEffect(() => {
    if (stage === 'cover') {
      const t = setTimeout(() => {
        setShown(latest.current);
        setStage('reveal');
      }, COVER_MS);
      return () => clearTimeout(t);
    }
    if (stage === 'reveal') {
      const t = setTimeout(() => setStage('idle'), REVEAL_MS);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [stage]);

  useHold('transition', stage === 'cover', 200);

  return { shown, stage, label };
}

export function Curtain({ stage, label }) {
  return (
    <div className="curtain" data-stage={stage} aria-hidden="true">
      <div className="curtain__panel curtain__panel--accent" />
      <div className="curtain__panel curtain__panel--ink">
        <p className="curtain__marker">next up</p>
        <p className="curtain__label">{label}</p>
      </div>
    </div>
  );
}

// The preloader plays once per browser session.
const SEEN_KEY = 'preloader-seen';
function preloaderSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false; // Storage blocked: treat the visit as a new session and show the preloader.
  }
}
function markPreloaderSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    // Storage blocked: the next load shows the preloader again, which is the safe fallback.
  }
}

const MIN_MS = 1100; // long enough to read, short enough not to annoy
const MAX_MS = 2500; 
const LEAVE_MS = 900;

function waitForAssets() {
  let done = 0;
  const imgs = Array.from(document.images).filter((img) => img.loading !== 'lazy');
  const tasks = [
    document.fonts ? document.fonts.ready : Promise.resolve(),
    ...imgs.map((img) =>
      img.complete
        ? Promise.resolve()
        : new Promise((resolve) => {
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
          })
    ),
  ];
  tasks.forEach((p) => p.then(() => { done += 1; }));
  return () => done / tasks.length;
}

export function Preloader() {
  // Starts as 'done' so the prerendered HTML, and the first client render that hydrates it,
  // carry no preloader. The layout effect switches it on before the first paint.
  const [phase, setPhase] = useState('done');
  const [count, setCount] = useState(0);

  useHold('preloader', phase === 'loading', 250);

  // Hand over from the static cover in index.html.
  useLayoutEffect(() => {
    document.getElementById('boot')?.remove();
    if (reducedMotion() || preloaderSeen()) return;
    markPreloaderSeen();
    setPhase('loading');
  }, []);

  useEffect(() => {
    if (phase !== 'loading') return undefined;
    const progress = waitForAssets();
    const start = performance.now();
    let shownValue = 0;
    let raf = 0;
    const tick = (now) => {
      const elapsed = now - start;
      const target = elapsed >= MAX_MS ? 100 : Math.min(progress(), elapsed / MIN_MS) * 100;
      shownValue += (target - shownValue) * 0.12;
      if (target === 100 && shownValue > 99.5) {
        setCount(100);
        setPhase('leaving');
        return;
      }
      setCount(Math.floor(shownValue));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'leaving') return undefined;
    const t = setTimeout(() => setPhase('done'), LEAVE_MS);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === 'done') return null;
  return (
    <div className={`preloader preloader--${phase}`} role="status" aria-label="Loading">
      <div className="preloader__tag" aria-hidden="true">
        <p className="name-tag__hello">HELLO!</p>
        <p className="name-tag__sub">my name is</p>
        <p className="name-tag__name">FỌLÁBÒMÍ</p>
      </div>
      <div className="preloader__foot" aria-hidden="true">
        <p className="preloader__marker">finding my name tag…</p>
        <p className="preloader__count">{String(count).padStart(3, '0')}</p>
      </div>
    </div>
  );
}
