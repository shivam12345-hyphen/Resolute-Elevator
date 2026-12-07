'use client';
import { useEffect, useRef, useState } from 'react';

// Floor panel (wide desktop only, see .lift in globals.css): a slim elevator button panel at the
// right edge. The window shows the current floor, the list below is one link per homepage section,
// and the arrows step to the previous / next section. Numbers count down the page like the
// floors of a building. Labels are the sections' own on-page labels; sections without a short one
// show none.
const FLOORS = [
  { id: 'top', sel: '.hero', label: '', name: 'Innovative Elevator Solutions' },
  { id: 'about', label: 'About Us' },
  { id: 'pros', label: 'The Pros' },
  { id: 'systems', label: 'Products and Services' },
  { id: 'why', name: 'How is Resolute Elevator Different?' },
  { id: 'projects', label: 'Our projects' },
  { id: 'journal', label: 'News & blog' },
];
const IDLE = 1000; // ms of quiet before the panel hides
const num = (i) => String(FLOORS.length - i).padStart(2, '0');
const Up = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Down = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function FloorIndicator() {
  const ref = useRef(null);
  const [cur, setCur] = useState(0);
  const [ready, setReady] = useState(false);
  const last = useRef({ y: 0, i: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const secs = FLOORS.map((f) => document.querySelector(f.sel || `#${f.id}`));
    last.current.y = scrollY;
    // current floor: the section crossing the middle of the screen
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const i = secs.indexOf(e.target);
        if (i < 0) return;
        el.dataset.dir = i > last.current.i ? 'down' : 'up';
        last.current.i = i;
        setCur(i);
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    secs.forEach((s) => s && io.observe(s));
    setReady(true);

    // idle while reading: the panel fades away after a few quiet seconds and returns on any
    // scroll, pointer move, touch or key press (it stays while hovered or focused)
    let timer = 0, lastT = 0;
    const hide = () => { el.dataset.idle = '1'; };
    const wake = () => {
      const t = performance.now();
      if (el.dataset.idle === '1') el.dataset.idle = '0';
      else if (t - lastT < 250) return;
      lastT = t;
      clearTimeout(timer);
      timer = setTimeout(hide, IDLE);
    };
    const evs = ['scroll', 'pointermove', 'pointerdown', 'wheel', 'keydown', 'touchstart'];
    evs.forEach((n) => addEventListener(n, wake, { passive: true }));
    timer = setTimeout(hide, IDLE + 1200);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      evs.forEach((n) => removeEventListener(n, wake));
    };
  }, []);

  const go = (i) => {
    const f = FLOORS[i];
    if (!f) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (i === 0) { window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); return; }
    const s = document.getElementById(f.id);
    if (s) s.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <nav className="lift" ref={ref} aria-label="Page sections" data-ready={ready ? '1' : '0'} data-idle="0" data-dir="down">
      <button type="button" className="lift-go" aria-label="Previous section" disabled={cur === 0} onClick={() => go(cur - 1)}><Up /></button>
      <div className="lift-win" aria-hidden="true"><span className="lift-d"><span key={cur}>{num(cur)}</span></span></div>
      <span className="lift-sep" aria-hidden="true" />
      <ol>
        {FLOORS.map((x, i) => (
          <li key={x.id}>
            <a href={`#${x.id}`} aria-label={x.label || x.name} aria-current={i === cur ? 'location' : undefined}>
              {num(i)}
              {x.label ? <span className="lift-tip" aria-hidden="true">{x.label}</span> : null}
            </a>
          </li>
        ))}
      </ol>
      <button type="button" className="lift-go" aria-label="Next section" disabled={cur === FLOORS.length - 1} onClick={() => go(cur + 1)}><Down /></button>
    </nav>
  );
}
