'use client';
import { useEffect, useRef } from 'react';

// Full-bleed looping background film for the hero.
// The poster is frame 0 of the clip, so the hand-off from still to motion is invisible.
// It pauses when the hero leaves the screen or the tab is hidden, and stays a still for
// visitors who ask for reduced motion.
export default function HeroVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let seen = true;
    const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen && !document.hidden) go(); else v.pause();
    }, { threshold: 0.05 });
    io.observe(v);
    const vis = () => { if (document.hidden) v.pause(); else if (seen) go(); };
    document.addEventListener('visibilitychange', vis);
    go();
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, []);

  return (
    <video
      ref={ref}
      className="hero-vid"
      data-hero-video
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
