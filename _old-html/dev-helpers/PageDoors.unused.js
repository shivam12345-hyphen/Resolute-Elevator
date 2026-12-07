'use client';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';

// Elevator-door page transition.
// Clicking an internal link closes two steel doors from the sides, the route changes
// behind them, then the doors part from the middle on the new page.
// Skipped entirely for reduced motion, new-tab links, downloads, hash-only links and
// external links, which behave exactly as before.
const CLOSE = 460, OPEN = 720, HOLD = 170, GIVE_UP = 7000;
const EASE_CLOSE = 'cubic-bezier(.5,0,.3,1)';
const EASE_OPEN = 'cubic-bezier(.7,0,.22,1)';

export default function PageDoors() {
  const root = useRef(null), L = useRef(null), R = useRef(null);
  const router = useRef(null);
  const S = useRef({ s: 'open', busy: false, path: undefined, tok: 0, t: 0, anims: [] });
  const path = usePathname();
  router.current = useRouter();

  const set = (s) => { S.current.s = s; if (root.current) root.current.dataset.s = s; };
  const place = (open) => {
    if (!L.current || !R.current) return;
    L.current.style.transform = open ? 'translateX(-101%)' : 'translateX(0)';
    R.current.style.transform = open ? 'translateX(101%)' : 'translateX(0)';
    S.current.anims.forEach((a) => { try { a.cancel(); } catch (e) {} });
    S.current.anims = [];
  };
  const run = (toClosed, ms, easing) => new Promise((done) => {
    const a = [L.current, R.current].map((el, i) => {
      const off = `translateX(${i ? 101 : -101}%)`, zero = 'translateX(0)';
      return el.animate({ transform: toClosed ? [off, zero] : [zero, off] }, { duration: ms, easing, fill: 'forwards' });
    });
    S.current.anims = a;
    Promise.all(a.map((x) => x.finished)).then(() => { place(!toClosed); done(true); }).catch(() => done(false));
  });
  const settle = () => {
    const h = document.documentElement;
    h.classList.remove('doors-hold');
    h.style.scrollBehavior = '';
    S.current.busy = false;
  };
  const reveal = async (hold) => {
    const s = S.current, tok = ++s.tok;
    if (hold) {
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      await new Promise((r) => setTimeout(r, HOLD));
      if (tok !== s.tok) return;
    }
    document.documentElement.classList.remove('doors-hold');
    window.dispatchEvent(new Event('doors-go'));
    set('opening');
    await run(false, OPEN, EASE_OPEN);
    if (tok !== s.tok) return;
    set('open');
    settle();
  };

  // new route is on screen: make sure the doors are shut (back/forward too), then open them
  useLayoutEffect(() => {
    const s = S.current;
    if (s.path === undefined || s.path === path) { s.path = path; return; }
    s.path = path;
    clearTimeout(s.t);
    s.tok++;
    const h = document.documentElement;
    h.classList.add('doors-hold');
    h.style.scrollBehavior = 'auto';
    if (s.s !== 'closed') { place(false); set('closed'); }
    s.busy = true;
    reveal(true);
  }, [path]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const go = async (href) => {
      const s = S.current, tok = ++s.tok;
      s.busy = true;
      document.documentElement.style.scrollBehavior = 'auto';
      set('closing');
      const ok = await run(true, CLOSE, EASE_CLOSE);
      if (!ok || tok !== s.tok) return;
      set('closed');
      // if the route never changes (error, same page) don't leave the visitor staring at doors
      s.t = setTimeout(() => { place(false); set('closed'); reveal(false); }, GIVE_UP);
      router.current.push(href);
    };
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download') || a.hasAttribute('data-no-door')) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let u;
      try { u = new URL(a.href, location.href); } catch (er) { return; }
      if (u.origin !== location.origin || /\.[a-z0-9]{2,5}$/i.test(u.pathname)) return;
      if (u.pathname === location.pathname && u.search === location.search) return;
      e.preventDefault();
      if (!S.current.busy) go(u.pathname + u.search + u.hash);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={root} className="doors" data-s="open" aria-hidden="true">
      <i ref={L} className="dl" />
      <i ref={R} className="dr" />
    </div>
  );
}
