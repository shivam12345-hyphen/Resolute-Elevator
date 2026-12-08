'use client';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

const pad = (n: number) => String(n).padStart(2, '0');

// A row of cards. With `pin`, scrolling the page pins the row on screen and slides the cards
// sideways until the last one is in view, then lets the page carry on (visitors who prefer
// reduced motion, and anyone without JavaScript, get the plain swipeable row instead).
export default function Carousel({ count, pin = false, children }: { count: number; pin?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const outer = useRef<HTMLDivElement>(null);
  const stick = useRef<HTMLDivElement>(null);
  const geo = useRef({ D: 0, top: 76 });
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!pin || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const o = outer.current, s = stick.current, t = ref.current;
    if (!o || !s || !t) return;
    let raf = 0, target = 0, cur = 0, last = 0, live = false, pinned = false, fallback = false;
    const read = () => {
      const { D, top } = geo.current;
      return D ? Math.min(1, Math.max(0, (top - o.getBoundingClientRect().top) / D)) : 0;
    };
    const paint = () => {
      const { D } = geo.current;
      t.style.transform = `translate3d(${(-cur * D).toFixed(2)}px,0,0)`;
      const idx = Math.round(cur * (count - 1));
      setI((v) => (v === idx ? v : idx));
    };
    // The row glides toward where the scroll position says it should be (frame-rate independent),
    // so wheel notches and trackpad flicks read as one smooth movement rather than steps.
    const tick = (now: number) => {
      const dt = Math.min(48, now - last || 16);
      last = now;
      target = read();
      const k = 1 - Math.pow(0.0015, dt / 1000);
      cur += (target - cur) * k;
      if (Math.abs(target - cur) < 0.0004) { cur = target; live = false; raf = 0; paint(); return; }
      paint();
      raf = requestAnimationFrame(tick);
    };
    const update = () => {
      if (live || !pinned) return;
      live = true; last = 0;
      raf = requestAnimationFrame(tick);
    };
    const off = () => {
      pinned = false;
      o.removeAttribute('data-pin');
      o.style.height = '';
      s.style.top = '';
      t.style.transform = '';
    };
    // Sits the pinned block in the middle of the space under the navbar, so a tall screen shows an
    // even margin above and below instead of a big empty strip at the bottom.
    const place = (h: number) => Math.round(68 + (innerHeight - 68 - h) / 2);
    const measure = () => {
      fallback = false;
      o.setAttribute('data-pin', '1');
      t.style.transform = 'none';
      const h = s.offsetHeight;
      if (h > innerHeight - 86) { fallback = true; off(); return; } // under the navbar: not enough room to pin // too tall to pin: plain swipe row
      pinned = true;
      const D = Math.max(0, t.scrollWidth - s.clientWidth);
      const top = place(h);
      geo.current = { D, top };
      o.style.height = `${h + D}px`;
      s.style.top = `${top}px`;
      cur = target = read();
      paint();
    };
    const onScroll = () => update();
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    const ro = new ResizeObserver(() => { if (!fallback) measure(); });
    ro.observe(s);
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
      off();
    };
  }, [pin, count]);

  const step = () => ((ref.current?.firstElementChild as HTMLElement | null)?.offsetWidth || 0) + 16;
  const onScroll = () => {
    if (outer.current?.hasAttribute('data-pin')) return;
    setI(Math.min(count - 1, Math.round((ref.current?.scrollLeft ?? 0) / step())));
  };
  const go = (d: number) => {
    const n = Math.max(0, Math.min(count - 1, i + d));
    const o = outer.current;
    if (o && o.hasAttribute('data-pin')) {
      const { D, top } = geo.current;
      const y = window.scrollY + o.getBoundingClientRect().top - top + (count > 1 ? (n / (count - 1)) * D : 0);
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      ref.current?.scrollTo({ left: n * step(), behavior: 'smooth' });
    }
  };
  return (
    <div className="car" ref={outer}>
      <div className="car-stick" ref={stick}>
        <div className="car-bar">
          <span className="car-n">{pad(i + 1)} <i>/ {pad(count)}</i></span>
          <div className="car-btn">
            <button aria-label="Previous" onClick={() => go(-1)} disabled={i === 0}>←</button>
            <button aria-label="Next" onClick={() => go(1)} disabled={i === count - 1}>→</button>
          </div>
        </div>
        <div className="car-track" ref={ref} onScroll={onScroll}>{children}</div>
      </div>
    </div>
  );
}
