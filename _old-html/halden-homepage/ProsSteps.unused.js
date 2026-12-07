'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const n = (i) => String(i + 1).padStart(2, '0');
const STEP_MS = 6000;
const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

// Four numbered steps with a picture card. The active step shows a thin progress line and moves on by itself
// (paused while the pointer is over the block, or when it is off screen); clicking a step jumps to it.
export default function ProsSteps({ items }) {
  const [i, setI] = useState(0);
  const box = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cur = items[i];
  return (
    <div className="ps" ref={box} data-seen={seen ? '1' : '0'}>
      <ol className="ps-list">
        {items.map((s, k) => (
          <li className={k === i ? 'on' : ''} key={s.t}>
            <button type="button" className="ps-h" aria-current={k === i ? 'true' : undefined} onClick={() => setI(k)}>
              <small>{n(k)}</small>
              <span><b>{s.t}</b><em>{s.line}</em></span>
            </button>
            <span className="ps-bar" aria-hidden="true">
              {k === i && <i key={i} onAnimationEnd={() => setI((x) => (x + 1) % items.length)} />}
            </span>
          </li>
        ))}
      </ol>
      <div className="ps-card">
        <div className="ps-media">
          {items.map((s, k) => (
            <div className={`ps-img${k === i ? ' on' : ''}`} key={s.t} aria-hidden={k !== i}>
              {s.img && <Image src={s.img} alt={k === i ? s.t : ''} fill quality={80} sizes="(max-width:900px) 100vw, 46vw" />}
            </div>
          ))}
        </div>
        <div className="ps-foot">
          <span>{cur.t}</span>
          <a className="ul-link" href={cur.href}>Learn more <Arrow /></a>
        </div>
      </div>
    </div>
  );
}
