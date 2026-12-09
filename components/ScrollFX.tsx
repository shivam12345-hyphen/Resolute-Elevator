'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Inner pages: parallax images and the page hero's slow drift. Smooth scrolling, back-to-top
// and the shared scroll motion come from SiteFX. Where the browser has scroll-driven animations,
// the [data-par] images are animated by CSS instead (see MOTION ROUND 1 in globals.css).
export default function ScrollFX() {
  const path = usePathname();
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sda = typeof CSS !== 'undefined' && CSS.supports
      && CSS.supports('animation-timeline: scroll()') && CSS.supports('animation-range: 0% 100%');
    const pars = sda ? [] : [...document.querySelectorAll<HTMLElement>('[data-par]')];
    const hb = document.querySelector<HTMLElement>('[data-hero-bg]');
    const hi = document.querySelector<HTMLElement>('[data-hero]');

    let last = scrollY, lt = performance.now(), ss = 0, raf = 0;
    const frame = (t: number) => {
      raf = 0;
      const y = scrollY, dt = Math.max(6, t - lt);
      lt = t;
      const dy = y - last;
      last = y;
      ss += (dy * (16.7 / dt) - ss) * 0.22;

      if (!reduce) {
        if (hb) hb.style.transform = `translate3d(0,${(y * 0.22).toFixed(1)}px,0) scale(${(1 + Math.min(y, 1200) / 3600).toFixed(4)})`;
        if (hi) {
          hi.style.transform = `translate3d(0,${(y * 0.1).toFixed(1)}px,0)`;
          hi.style.setProperty('--hf', Math.max(0, 1 - y / (innerHeight * 0.85)).toFixed(3));
        }
        pars.forEach((el) => {
          const r = el.parentElement?.getBoundingClientRect();
          if (!r) return;
          if (r.bottom < -120 || r.top > innerHeight + 120) return;
          const c = r.top + r.height / 2 - innerHeight / 2;
          const lim = el.offsetHeight * 0.075;
          const ty = Math.max(-lim, Math.min(lim, -c * parseFloat(el.dataset.par ?? '0')));
          el.style.transform = `translate3d(0,${ty.toFixed(1)}px,0)`;
        });
      }
      if (Math.abs(ss) > 0.08 || dy !== 0) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', kick);
    kick();
    return () => {
      removeEventListener('scroll', kick);
      removeEventListener('resize', kick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [path]);

  return null;
}
