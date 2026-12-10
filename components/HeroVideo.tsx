'use client';
import { useEffect, useRef } from 'react';

// Full-bleed looping background film for the hero.
// The poster is frame 0 of the clip, so the hand-off from still to motion is invisible.
// It pauses when the hero leaves the screen or the tab is hidden, and stays a still for
// visitors who ask for reduced motion or who have turned on Data Saver.
// The film itself starts downloading only after the page has finished loading, so the poster (the largest
// image on first paint) and the page code get the whole connection first.
export default function HeroVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    let seen = true;
    const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    const start = () => {
      if (!v.getAttribute('src')) v.src = src;
      if (seen && !document.hidden) go();
    };
    const idle = () => (typeof requestIdleCallback === 'function' ? requestIdleCallback(start, { timeout: 2500 }) : setTimeout(start, 300));
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (!v.getAttribute('src')) return;
      if (seen && !document.hidden) go(); else v.pause();
    }, { threshold: 0.05 });
    io.observe(v);
    const vis = () => { if (!v.getAttribute('src')) return; if (document.hidden) v.pause(); else if (seen) go(); };
    document.addEventListener('visibilitychange', vis);
    if (document.readyState === 'complete') idle(); else window.addEventListener('load', idle, { once: true });
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis); window.removeEventListener('load', idle); };
  }, [src]);

  return (
    <video
      ref={ref}
      className="hero-vid"
      data-hero-video
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
