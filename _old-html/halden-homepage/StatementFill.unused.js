'use client';
import { useEffect, useRef } from 'react';

// A big statement whose words fill in from grey to ink as it scrolls up the screen.
// Without JavaScript or with reduced motion the whole sentence is simply ink (see .sf in globals.css).
export default function StatementFill({ text, as: Tag = 'h2', className = '' }) {
  const ref = useRef(null);
  const words = text.split(/\s+/).filter(Boolean);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = [...el.querySelectorAll('span')];
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { spans.forEach((s) => s.classList.add('on')); return; }
    let raf = 0, shown = -1;
    const run = () => {
      raf = 0;
      const vh = innerHeight, top = el.getBoundingClientRect().top;
      // starts filling when the heading is 66% down the screen, finished at 22%
      const f = Math.max(0, Math.min(1, (vh * 0.66 - top) / (vh * 0.44)));
      const n = Math.ceil(f * spans.length);
      if (n === shown) return;
      shown = n;
      spans.forEach((s, i) => s.classList.toggle('on', i < n));
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(run); };
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', kick);
    run();
    return () => { removeEventListener('scroll', kick); removeEventListener('resize', kick); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <Tag className={`sf ${className}`} ref={ref} aria-label={text}>
      {words.map((w, i) => <span key={i} aria-hidden="true">{w}{' '}</span>)}
    </Tag>
  );
}
