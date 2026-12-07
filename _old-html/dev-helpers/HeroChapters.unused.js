'use client';
import { useEffect, useRef, useState } from 'react';
import { install } from './data';

const FILM = 61.6; // length of the hero film in seconds (used until the video reports its own)

// Small glass capsule that follows the hero film: the three install steps, the current one
// lit with a hairline that fills while that part of the film plays. Driven by the video's
// `timeupdate` event (about four times a second); a short linear transition smooths the fill.
// Decorative only. Hidden for reduced motion (the film is a still there) and until the
// film is actually playing.
export default function HeroChapters() {
  const steps = install.chapters;
  const root = useRef(null);
  const bars = useRef([]);
  const [on, setOn] = useState(false);
  const [cur, setCur] = useState(0);

  useEffect(() => {
    const v = document.querySelector('[data-hero-video]');
    const el = root.current;
    if (!v || !el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let last = -1;
    const tick = () => {
      const d = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : FILM;
      const t = v.currentTime;
      let i = 0;
      for (let k = 0; k < steps.length; k++) if (t >= steps[k].at) i = k;
      const end = i + 1 < steps.length ? steps[i + 1].at : d;
      const p = Math.max(0, Math.min(1, (t - steps[i].at) / Math.max(0.1, end - steps[i].at)));
      // the film looped (or jumped back): drop the fill transition for one frame
      if (i < last) {
        el.dataset.snap = '1';
        requestAnimationFrame(() => requestAnimationFrame(() => { el.dataset.snap = '0'; }));
      }
      bars.current.forEach((b, k) => b && b.style.setProperty('--p', (k < i ? 1 : k === i ? p : 0).toFixed(3)));
      if (i !== last) { last = i; setCur(i); }
    };
    const play = () => { setOn(true); tick(); };
    v.addEventListener('timeupdate', tick);
    v.addEventListener('playing', play);
    if (!v.paused && v.readyState > 2) play();
    return () => { v.removeEventListener('timeupdate', tick); v.removeEventListener('playing', play); };
  }, [steps]);

  return (
    <div className="hc" ref={root} data-on={on ? '1' : '0'} data-snap="0" aria-hidden="true">
      {steps.map((s, i) => (
        <span className={`hc-s${i === cur ? ' on' : ''}`} key={s.title}>
          <span className="hc-t">{s.title}</span>
          <span className="hc-b"><i ref={(n) => { bars.current[i] = n; }} /></span>
        </span>
      ))}
    </div>
  );
}
