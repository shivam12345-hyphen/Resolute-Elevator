'use client';
import { useRef, useState } from 'react';

const pad = (n) => String(n).padStart(2, '0');

export default function Carousel({ count, children }) {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const step = () => (ref.current?.firstElementChild?.offsetWidth || 0) + 16;
  const onScroll = () => setI(Math.min(count - 1, Math.round(ref.current.scrollLeft / step())));
  const go = (d) => ref.current.scrollTo({ left: Math.max(0, Math.min(count - 1, i + d)) * step(), behavior: 'smooth' });
  return (
    <div className="car">
      <div className="car-bar">
        <span className="car-n">{pad(i + 1)} <i>/ {pad(count)}</i></span>
        <div className="car-btn">
          <button aria-label="Previous" onClick={() => go(-1)} disabled={i === 0}>←</button>
          <button aria-label="Next" onClick={() => go(1)} disabled={i === count - 1}>→</button>
        </div>
      </div>
      <div className="car-track" ref={ref} onScroll={onScroll}>{children}</div>
    </div>
  );
}
