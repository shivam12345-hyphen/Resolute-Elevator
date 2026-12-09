'use client';
import { useEffect, useRef, useState } from 'react';

// Counts up to a number the first time it scrolls into view. Server render (and visitors who prefer
// reduced motion, or have no JavaScript) show the final value straight away.
// Anything that is not a plain number (e.g. "Days") is shown as it is.
export default function Counter({ value, duration = 1800 }: { value: string; duration?: number }) {
  const num = /^\d+$/.test(value) ? parseInt(value, 10) : null;
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(num ?? 0);

  useEffect(() => {
    const el = ref.current;
    if (num === null || !el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 4); // ease-out quart
        setN(Math.round(num * eased));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, [num, duration]);

  return <span ref={ref} className="cnt">{num === null ? value : n}</span>;
}
