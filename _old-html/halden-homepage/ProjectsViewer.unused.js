'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const n = (i) => String(i + 1).padStart(2, '0');
const Arrow = ({ flip }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

// One project at a time: big picture with counter and progress line, details beside it,
// a preview of the next project and previous / next buttons. Advances by itself every few seconds.
export default function ProjectsViewer({ items }) {
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState(false);
  const box = useRef(null);
  const len = items.length;
  const go = (k) => setI((k + len) % len);

  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const p = items[i], next = items[(i + 1) % len];
  return (
    <div className="pv" ref={box} data-seen={seen ? '1' : '0'}>
      <div className="pv-media">
        {items.map((s, k) => (
          <div className={`pv-img${k === i ? ' on' : ''}`} key={s.t} aria-hidden={k !== i}>
            <Image src={s.img} alt={k === i ? s.alt : ''} fill quality={85} sizes="(max-width:900px) 100vw, 55vw" />
          </div>
        ))}
        <div className="pv-count" aria-hidden="true">
          <span>{n(i)} / {n(len - 1)}</span>
          <span className="pv-bar"><i key={i} onAnimationEnd={() => go(i + 1)} /></span>
        </div>
      </div>
      <div className="pv-side">
        <div className="pv-txt" key={i} aria-live="polite">
          <h3>{p.t}</h3>
          <p>{p.d}</p>
          <a className="ul-link wide" href={p.href}>View more <Arrow /></a>
        </div>
        <div className="pv-nav">
          <button type="button" className="pv-btn" aria-label="Previous project" onClick={() => go(i - 1)}><Arrow flip /></button>
          <button type="button" className="pv-next" onClick={() => go(i + 1)}>
            <span className="pv-th"><Image src={next.img} alt="" fill sizes="96px" quality={60} /></span>
            <span className="pv-nt"><small>Next project</small><b>{next.t}</b></span>
            <Arrow />
          </button>
        </div>
      </div>
    </div>
  );
}
