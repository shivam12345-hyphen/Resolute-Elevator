'use client';
import { useEffect, useRef } from 'react';
import Reveal from './Reveal';
import Image from 'next/image';
import { Arrow } from './Icons';

const n = (i) => String(i + 1).padStart(2, '0');

// Four photo tiles, one per profession. Left/right arrow keys move between them.
export default function Personas({ items }) {
  const box = useRef(null);

  useEffect(() => {
    const b = box.current;
    if (!b) return;
    const keys = (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const t = [...b.querySelectorAll('.pro')], i = t.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      t[(i + (e.key === 'ArrowRight' ? 1 : -1) + t.length) % t.length].focus();
    };
    b.addEventListener('keydown', keys);
    return () => b.removeEventListener('keydown', keys);
  }, []);

  return (
    <div className="pros" ref={box}>
      {items.map(([t, h, img], i) => (
        <Reveal as="a" href={h} className="pro" key={t} delay={i * 90}>
          {img && (
            <span className="pro-img" aria-hidden="true">
              <Image src={img} alt="" fill sizes="(max-width:700px) 100vw,(max-width:1000px) 50vw,25vw" quality={70} />
            </span>
          )}
          <span className="pro-n">{n(i)}</span>
          <span className="pro-t">{t}</span>
          <span className="pro-a" aria-hidden="true"><Arrow /></span>
        </Reveal>
      ))}
    </div>
  );
}
