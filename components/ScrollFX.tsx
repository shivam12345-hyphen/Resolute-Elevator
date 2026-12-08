'use client';
import { useEffect } from 'react';

// Scroll progress bar, parallax images and a marquee that speeds up with the scroll.
// Where the browser has scroll-driven animations, the bar and the [data-par] images are
// animated by CSS instead (see MOTION ROUND 1 in globals.css), so they are skipped here.
export default function ScrollFX() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sda = typeof CSS !== 'undefined' && CSS.supports
      && CSS.supports('animation-timeline: scroll()') && CSS.supports('animation-range: 0% 100%');
    // CSS drives the bar unless motion is reduced (its scroll animation is switched off there)
    const bar = sda && !reduce ? null : document.querySelector<HTMLElement>('.progress i');
    const pars = sda ? [] : [...document.querySelectorAll<HTMLElement>('[data-par]')];
    const hb = document.querySelector<HTMLElement>('[data-hero-bg]');
    const hi = document.querySelector<HTMLElement>('[data-hero]');
    const mq = document.querySelector<HTMLElement>('.marq-t');

    let last = scrollY, lt = performance.now(), ss = 0, raf = 0;
    const frame = (t: number) => {
      raf = 0;
      const y = scrollY, dt = Math.max(6, t - lt);
      lt = t;
      const dy = y - last;
      last = y;
      ss += (dy * (16.7 / dt) - ss) * 0.22;

      const h = root.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;

      if (!reduce) {
        if (mq) {
          const a = mq.getAnimations?.()[0];
          if (a) a.playbackRate = Math.max(-6, Math.min(8, 1 + ss * 0.12));
        }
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
  }, []);

  return (
    <>
      <div className="progress" aria-hidden="true"><i /></div>
    </>
  );
}
