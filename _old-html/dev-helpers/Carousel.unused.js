'use client';
import { useEffect, useRef, useState } from 'react';

const pad = (n) => String(n).padStart(2, '0');

// With `pin`, on desktop the section sticks to the screen and the cards slide
// sideways as the page scrolls down, so every card is shown. On phones and
// for reduced-motion users it stays a normal swipeable carousel.
export default function Carousel({ count, pin = false, children }) {
  const ref = useRef(null);
  const drag = useRef({ on: false, x: 0, l: 0, moved: false });
  const pinR = useRef({ on: false, top: 0, dist: 0 });
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!pin) return;
    const track = ref.current;
    const sec = track.closest('.hs');
    if (!sec) return;
    const mq = matchMedia('(min-width:901px) and (prefers-reduced-motion:no-preference)');
    const P = pinR.current;
    const update = () => {
      if (!P.on) return;
      const p = P.dist > 0 ? Math.min(1, Math.max(0, (scrollY - P.top) / P.dist)) : 0;
      track.scrollLeft = p * P.dist;
    };
    const measure = () => {
      if (!mq.matches) {
        P.on = false;
        sec.classList.remove('pinned');
        sec.style.height = '';
        return;
      }
      sec.classList.add('pinned');
      P.on = true;
      P.dist = Math.max(0, track.scrollWidth - track.clientWidth);
      sec.style.height = `${innerHeight + P.dist}px`;
      P.top = sec.getBoundingClientRect().top + scrollY;
      update();
    };
    measure();
    const t = setTimeout(measure, 900);
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', measure);
    mq.addEventListener('change', measure);
    return () => {
      clearTimeout(t);
      removeEventListener('scroll', update);
      removeEventListener('resize', measure);
      mq.removeEventListener('change', measure);
      sec.classList.remove('pinned');
      sec.style.height = '';
    };
  }, [pin]);

  const step = () => (ref.current?.firstElementChild?.offsetWidth || 0) + 16;
  const onScroll = () => setI(Math.min(count - 1, Math.round(ref.current.scrollLeft / step())));
  const go = (d) => {
    const next = Math.max(0, Math.min(count - 1, i + d));
    const P = pinR.current;
    if (P.on) scrollTo({ top: P.top + Math.min(P.dist, next * step()), behavior: 'smooth' });
    else ref.current.scrollTo({ left: next * step(), behavior: 'smooth' });
  };
  const end = () => { drag.current.on = false; ref.current?.classList.remove('drag'); };
  return (
    <div className="car">
      <div className="car-bar">
        <span className="car-n">{pad(i + 1)} <i>/ {pad(count)}</i></span>
        <div className="car-btn">
          <button aria-label="Previous" onClick={() => go(-1)} disabled={i === 0}>←</button>
          <button aria-label="Next" onClick={() => go(1)} disabled={i === count - 1}>→</button>
        </div>
      </div>
      <div
        className="car-track" ref={ref} onScroll={onScroll}
        onDragStart={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse' || pinR.current.on) return;
          drag.current = { on: true, x: e.clientX, l: ref.current.scrollLeft, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.on) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 5) { d.moved = true; ref.current.classList.add('drag'); }
          if (d.moved) ref.current.scrollLeft = d.l - dx;
        }}
        onPointerUp={end} onPointerLeave={end}
        onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } }}
      >{children}</div>
    </div>
  );
}
