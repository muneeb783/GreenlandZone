import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useLocation, useNavigationType } from 'react-router-dom';
import heroHome from '../../assets/web/hero1.webp';
import heroAbout from '../../assets/web/hero-about.webp';
import heroProducts from '../../assets/web/hero4.webp';
import heroCowComfort from '../../assets/web/hero3.webp';
import heroFeed from '../../assets/web/hero-feed.webp';
import heroPoultry from '../../assets/web/hero-poultry.webp';
import heroFootprint from '../../assets/web/hero5.webp';
import heroTeam from '../../assets/web/dairy-expo-2026-glz-booth.webp';

/* Each page's banner photo, fetched as soon as a visitor points at a link, so
   the new page fades in complete instead of its photo popping in late. */
const HEROES = {
  '/': heroHome,
  '/about': heroAbout,
  '/team': heroTeam,
  '/products': heroProducts,
  '/products/mechanization': heroHome,
  '/products/cowcomfort': heroCowComfort,
  '/products/feed': heroFeed,
  '/products/poultry': heroPoultry,
  '/footprint': heroFootprint,
};
const MAX_WAIT = 300; // ms to hold the old page for a photo still on its way

const loading = new Map();
function loadHero(pathname) {
  const src = HEROES[pathname];
  if (!src) return undefined;
  if (!loading.has(src)) {
    const img = new Image();
    img.src = src;
    loading.set(src, img.decode().catch(() => loading.delete(src)));
  }
  return loading.get(src);
}

function usePreloadOnIntent() {
  useEffect(() => {
    const onIntent = (e) => {
      const link = e.target.closest?.('a[href^="/"]');
      if (link) loadHero(new URL(link.href).pathname);
    };
    const events = ['pointerover', 'touchstart', 'focusin'];
    events.forEach((name) => document.addEventListener(name, onIntent, { passive: true }));
    return () => events.forEach((name) => document.removeEventListener(name, onIntent));
  }, []);
}

/* Returns the location the app should show. It follows the address bar, but
   when the page changes it does so inside a View Transition, which cross-fades
   the old page into the new one. New pages open at the top; Back and Forward
   return to where the visitor was. */
export function usePageTransition() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const [shown, setShown] = useState(location);
  const latest = useRef(location);
  const positions = useRef(new Map());
  const restore = useRef(null);
  usePreloadOnIntent();

  useLayoutEffect(() => {
    latest.current = location;
    if (location === shown) return;

    if (location.pathname === shown.pathname) {
      setShown(location);
      // A link to the page you are already on: go to its top
      if (navigationType !== 'POP' && location.search === shown.search) window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    positions.current.set(shown.key, window.scrollY);
    const swap = () => {
      if (latest.current !== location) return; // a newer click has taken over
      restore.current = navigationType === 'POP' ? positions.current.get(location.key) ?? 0 : 0;
      flushSync(() => setShown(location));
    };
    const ready = Promise.race([loadHero(location.pathname), new Promise((done) => setTimeout(done, MAX_WAIT))]);
    ready.then(() => {
      if (latest.current !== location) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!document.startViewTransition || reduced) {
        swap();
        return;
      }
      const transition = document.startViewTransition(swap);
      transition.ready.catch(() => {}); // skipped by a newer one, or the tab is hidden
    });
  }, [location, shown, navigationType]);

  return { shown, restore };
}

/* Rendered before the page, so a page that sets its own position still wins. */
export function PageScroll({ pathname, restore }) {
  useLayoutEffect(() => {
    // 'instant': smooth scrolling is for anchors, not page changes
    window.scrollTo({ top: restore.current ?? 0, left: 0, behavior: 'instant' });
  }, [pathname, restore]);
  return null;
}
