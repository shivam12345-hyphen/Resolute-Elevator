'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { picker } from './data';

// Three systems side by side. Scrolling the page pins the card on screen and moves from one
// system to the next; the tabs still work and jump the page to that system. Visitors who prefer
// reduced motion (or have no JavaScript) just get tabs that switch the card.
export default function Picker() {
  const [a, setA] = useState(0);
  const outer = useRef<HTMLDivElement>(null);
  const stick = useRef<HTMLDivElement>(null);
  const geo = useRef({ D: 0, top: 76 });
  const n = picker.length;

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const o = outer.current, s = stick.current;
    if (!o || !s) return;
    let raf = 0, pinned = false, fallback = false;
    const update = () => {
      raf = 0;
      if (!pinned) return;
      const { D, top } = geo.current;
      const f = D ? Math.min(1, Math.max(0, (top - o.getBoundingClientRect().top) / D)) : 0;
      const idx = Math.round(f * (n - 1));
      setA((v) => (v === idx ? v : idx));
    };
    const off = () => {
      pinned = false;
      o.removeAttribute('data-pin');
      o.style.height = '';
      s.style.top = '';
    };
    const place = (h: number) => Math.round(68 + (innerHeight - 68 - h) / 2);
    const measure = () => {
      fallback = false;
      // stacked (tablet / phone) layout is taller than a screen: keep plain tabs there
      if (innerWidth <= 1000) { fallback = true; off(); return; }
      o.setAttribute('data-pin', '1');
      const h = s.offsetHeight;
      if (h > innerHeight - 86) { fallback = true; off(); return; } // under the navbar: not enough room to pin
      pinned = true;
      const D = (n - 1) * Math.max(320, Math.round(innerHeight * 0.55));
      const top = place(h);
      geo.current = { D, top };
      o.style.height = `${h + D}px`;
      s.style.top = `${top}px`;
      update();
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    const ro = new ResizeObserver(() => { if (!fallback) measure(); });
    ro.observe(s);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
      off();
    };
  }, [n]);

  const pick = (i: number) => {
    const o = outer.current;
    if (o && o.hasAttribute('data-pin')) {
      const { D, top } = geo.current;
      window.scrollTo({ top: window.scrollY + o.getBoundingClientRect().top - top + (i / (n - 1)) * D, behavior: 'smooth' });
    } else {
      setA(i);
    }
  };

  return (
    <div className="pick" ref={outer}>
      <div className="pick-stick" ref={stick}>
        <div className="pick-tiles">
          {picker.map((x, i) => (
            <button key={x.k} className={i === a ? 'on' : ''} onClick={() => pick(i)}>
              <span className="th"><Image src={x.img} alt="" fill sizes="64px" /></span>{x.t}
            </button>
          ))}
        </div>
        <div className="pick-cards">
          {picker.map((x, i) => (
            <div className={`pick-card${i === a ? ' on' : ''}`} key={x.k} aria-hidden={i === a ? undefined : true}>
              <div className="pick-img"><Image src={x.img} alt={x.t} fill quality={85} sizes="(max-width:900px) 100vw, 50vw" /></div>
              <div className="pick-body">
                <h3>{x.t}</h3>
                <p>{x.d}</p>
                <dl>{x.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                <a className="link-arrow" href="#contact" tabIndex={i === a ? undefined : -1}>Talk to us about this system →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
