'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

// The page's scroll layer, in one place (homepage and inner pages):
//  · Lenis smooth scrolling (eased wheel scrolling, smooth #anchor jumps); touch stays native
//  · parallax: any element with data-par="0.06" drifts its image against the scroll (clamped
//    so the image never shows its edge)
//  · data-drift="360": sets --dx, a horizontal drift of ±half that many px across the element's
//    trip through the screen (the large word behind the projects)
//  · data-lift="-0.12": sets --ly, a vertical drift against the scroll, so neighbouring cards travel at
//    different speeds (the staggered project panels); off on single-column layouts
//  · data-focus: sets --f 1→0 by how far the element's centre is from the middle of the screen, so
//    in a row that slides sideways the card in the middle is the big, raised one
//  · data-play: sets --gp 0→1 as the element is scrolled through (a timeline that plays as you read it)
//  · data-scrub: sets --sp 0→1 as the element travels from 85% to 35% of the screen, so a
//    split statement brightens word by word as it is read
//  · the hero film zooms in slowly and the hero copy lifts away as you scroll past it
//  · marks <html> as `scrolled` so the menu can show a hairline, and shows back-to-top
// Visitors who ask for reduced motion get native scrolling and a still page.

let current: Lenis | null = null;

// Scroll the page to y: through Lenis when it is running, otherwise natively.
export function scrollPageTo(y: number) {
  if (current) current.scrollTo(y);
  else scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

export default function SiteFX() {
  const btn = useRef<HTMLButtonElement>(null);
  const path = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hero = document.querySelector<HTMLElement>('.hero');
    const par = [...document.querySelectorAll<HTMLElement>('[data-par]')];
    const drift = [...document.querySelectorAll<HTMLElement>('[data-drift]')];
    const lift = [...document.querySelectorAll<HTMLElement>('[data-lift]')];
    const focus = [...document.querySelectorAll<HTMLElement>('[data-focus]')];
    const play = [...document.querySelectorAll<HTMLElement>('[data-play]')];
    const scrub = [...document.querySelectorAll<HTMLElement>('[data-scrub]')];
    scrub.forEach((el) => el.style.setProperty('--n', String(el.querySelectorAll('.wd').length || 1)));
    let raf = 0;

    const frame = () => {
      raf = 0;
      const y = scrollY;
      const vh = innerHeight;
      root.classList.toggle('scrolled', y > 8);
      btn.current?.classList.toggle('on', y > vh);
      if (calm) return;
      // read everything first, then write, so the browser lays out once per frame
      const hp = hero ? Math.min(1, Math.max(0, y / Math.max(hero.offsetHeight, 1))) : 0;
      const pr = par.map((el) => el.getBoundingClientRect());
      const dr = drift.map((el) => el.getBoundingClientRect());
      const lr = lift.map((el) => el.getBoundingClientRect());
      const fr = focus.map((el) => el.getBoundingClientRect());
      const yr = play.map((el) => el.getBoundingClientRect());
      const sr = scrub.map((el) => el.getBoundingClientRect());
      if (hero) hero.style.setProperty('--hp', hp.toFixed(4));
      par.forEach((el, i) => {
        const r = pr[i];
        if (r.bottom < -200 || r.top > vh + 200) return;
        const lim = r.height * 0.075; // the image is scaled 1.16: 8% spare on each side
        const v = -(r.top + r.height / 2 - vh / 2) * Number(el.dataset.par || 0.06);
        el.style.setProperty('--py', `${Math.max(-lim, Math.min(lim, v)).toFixed(1)}px`);
      });
      drift.forEach((el, i) => {
        const r = dr[i];
        if (r.bottom < 0 || r.top > vh) return;
        const p = (vh - r.top) / (vh + r.height); // 0 entering at the bottom, 1 leaving at the top
        el.style.setProperty('--dx', `${((0.5 - p) * Number(el.dataset.drift || 300)).toFixed(1)}px`);
      });
      const wide = innerWidth > 900;
      play.forEach((el, i) => {
        const r = yr[i];
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height * 0.9)));
        el.style.setProperty('--gp', (innerWidth > 900 ? p : 1).toFixed(3));
      });
      focus.forEach((el, i) => {
        const r = fr[i];
        const d = Math.abs(r.left + r.width / 2 - innerWidth / 2) / (innerWidth * 0.3);
        el.style.setProperty('--f', (innerWidth > 900 ? Math.max(0, 1 - d) : 1).toFixed(3));
      });
      lift.forEach((el, i) => {
        const r = lr[i];
        if (r.bottom < -300 || r.top > vh + 300) return;
        const v = wide ? (r.top + r.height / 2 - vh / 2) * Number(el.dataset.lift || 0) : 0;
        el.style.setProperty('--ly', `${Math.max(-110, Math.min(110, v)).toFixed(1)}px`);
      });
      scrub.forEach((el, i) => {
        const r = sr[i];
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.5)));
        el.style.setProperty('--sp', p.toFixed(3));
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };
    frame();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);

    let l: Lenis | null = null;
    let tick = 0;
    let lock: MutationObserver | null = null;
    if (!calm) {
      l = new Lenis({
        lerp: 0.1,                  // the same gentle catch-up as the reference sites
        anchors: { offset: -84 },
        allowNestedScroll: true,    // the mobile menu panel and wide tables scroll on their own
        stopInertiaOnNavigate: true // a link click does not carry the glide into the next page
      });
      current = l;
      const loop = (time: number) => { l?.raf(time); tick = requestAnimationFrame(loop); };
      tick = requestAnimationFrame(loop);
      // a modal or the lightbox sets body overflow hidden: hold the page still while it is open
      lock = new MutationObserver(() => { if (document.body.style.overflow === 'hidden') l?.stop(); else l?.start(); });
      lock.observe(document.body, { attributes: true, attributeFilter: ['style'] });
    }

    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
      cancelAnimationFrame(tick);
      lock?.disconnect();
      l?.destroy();
      if (current === l) current = null;
      root.classList.remove('scrolled');
    };
  }, [path]);

  const top = () => {
    if (current) current.scrollTo(0, { duration: 1.2 });
    else scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <button ref={btn} className="sx-top" type="button" aria-label="Back to top" onClick={top}>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  );
}
