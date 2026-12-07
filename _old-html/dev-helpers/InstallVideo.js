'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const Play = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 5.6v12.8a.6.6 0 0 0 .92.5l10.1-6.4a.6.6 0 0 0 0-1L8.92 5.1a.6.6 0 0 0-.92.5Z" /></svg>
);
const Pause = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="3.8" height="14" rx="1.2" /><rect x="13.7" y="5" width="3.8" height="14" rx="1.2" /></svg>
);
const Expand = () => (
  <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
);

// Autoplaying, muted, looping install film with a glass control bar and chapter cards.
// It only downloads once it scrolls near the viewport and pauses whenever it is off screen.
export default function InstallVideo({ src, poster, chapters, label }) {
  const frame = useRef(null);
  const root = useRef(null);
  const vid = useRef(null);
  const range = useRef(null);
  const raf = useRef(0);
  const want = useRef(true);        // false once the visitor pauses it themselves
  const seekTo = useRef(null);      // seek requested before the file was loaded
  const dragging = useRef(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [cur, setCur] = useState(0);
  const [sec, setSec] = useState(0);
  const [dur, setDur] = useState(61.6);
  const [canFs, setCanFs] = useState(false);

  const chapterAt = useCallback((t) => {
    let i = 0;
    chapters.forEach((c, k) => { if (t >= c.at) i = k; });
    return i;
  }, [chapters]);

  const paint = useCallback(() => {
    const v = vid.current;
    if (!v) return;
    const t = v.currentTime, d = v.duration || dur;
    const i = chapterAt(t);
    const end = chapters[i + 1] ? chapters[i + 1].at : d;
    root.current.style.setProperty('--p', `${(t / d) * 100}%`);
    root.current.style.setProperty('--cp', `${Math.min(100, ((t - chapters[i].at) / (end - chapters[i].at)) * 100)}%`);
    if (range.current && !dragging.current) range.current.value = t;
    setCur((c) => (c === i ? c : i));
    setSec((s) => (s === Math.floor(t) ? s : Math.floor(t)));
  }, [chapterAt, chapters, dur]);

  const loop = useCallback(() => {
    paint();
    raf.current = requestAnimationFrame(loop);
  }, [paint]);

  const play = useCallback(() => {
    const v = vid.current;
    if (!v) return;
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  }, []);

  // fetch + autoplay when it scrolls into view, pause when it leaves
  useEffect(() => {
    const el = frame.current;
    setCanFs(!!(el.requestFullscreen || el.webkitRequestFullscreen || vid.current.webkitEnterFullscreen));
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) want.current = false;
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setReady(true); near.disconnect(); } }, { rootMargin: '500px 0px' });
    near.observe(el);
    const seen = new IntersectionObserver(([e]) => {
      const v = vid.current;
      if (!v || !v.src) return;
      if (e.isIntersecting) { if (want.current) play(); } else v.pause();
    }, { threshold: 0.35 });
    seen.observe(el);
    const hide = () => { if (document.hidden) vid.current && vid.current.pause(); else if (want.current && vid.current && vid.current.src) { const r = el.getBoundingClientRect(); if (r.top < innerHeight * 0.65 && r.bottom > innerHeight * 0.35) play(); } };
    document.addEventListener('visibilitychange', hide);
    return () => { near.disconnect(); seen.disconnect(); document.removeEventListener('visibilitychange', hide); cancelAnimationFrame(raf.current); };
  }, [play]);

  // once the file is attached, start if it is already on screen
  useEffect(() => {
    if (!ready) return;
    const v = vid.current;
    const onMeta = () => {
      setDur(v.duration);
      if (seekTo.current != null) { v.currentTime = seekTo.current; seekTo.current = null; want.current = true; play(); }
      else if (want.current) {
        const r = frame.current.getBoundingClientRect();
        if (r.top < innerHeight * 0.65 && r.bottom > innerHeight * 0.35) play();
      }
    };
    v.addEventListener('loadedmetadata', onMeta);
    if (v.readyState >= 1) onMeta();
    return () => v.removeEventListener('loadedmetadata', onMeta);
  }, [ready, play]);

  const onPlay = () => { setPlaying(true); cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(loop); };
  const onPause = () => { setPlaying(false); cancelAnimationFrame(raf.current); paint(); };

  const toggle = () => {
    const v = vid.current;
    if (!ready) { want.current = true; setReady(true); return; }
    if (v.paused) { want.current = true; play(); } else { want.current = false; v.pause(); }
  };
  const jump = (t) => {
    const v = vid.current;
    if (!ready || !v.src) { seekTo.current = t; setReady(true); return; }
    v.currentTime = t;
    want.current = true;
    play();
    paint();
  };
  const scrub = (e) => {
    const v = vid.current;
    const t = parseFloat(e.target.value);
    if (v && v.src) { v.currentTime = t; paint(); }
  };
  const full = () => {
    const el = frame.current, v = vid.current;
    if (document.fullscreenElement || document.webkitFullscreenElement) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  };

  return (
    <div className="vp-wrap" ref={root}>
      <div className="vp" ref={frame} data-playing={playing ? '1' : '0'}>
        <video
          ref={vid}
          src={ready ? src : undefined}
          poster={poster}
          muted
          loop
          playsInline
          preload={ready ? 'metadata' : 'none'}
          disablePictureInPicture
          aria-label={label}
          onPlay={onPlay}
          onPause={onPause}
          onClick={toggle}
        />
        <div className="vp-shade" aria-hidden="true" />
        <button className="vp-big" onClick={toggle} aria-label="Play video" tabIndex={playing ? -1 : 0}><Play /></button>
        <div className="vp-bar">
          <button className="vp-b" onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'}>{playing ? <Pause /> : <Play />}</button>
          <span className="vp-t" aria-hidden="true">{fmt(sec)}</span>
          <input
            ref={range}
            className="vp-range"
            type="range"
            min="0"
            max={dur}
            step="0.1"
            defaultValue="0"
            aria-label="Seek video"
            onChange={scrub}
            onPointerDown={() => { dragging.current = true; }}
            onPointerUp={() => { dragging.current = false; }}
            onBlur={() => { dragging.current = false; }}
          />
          <span className="vp-t vp-d" aria-hidden="true">{fmt(dur)}</span>
          {canFs && <button className="vp-b" onClick={full} aria-label="Full screen"><Expand /></button>}
        </div>
      </div>

      <ol className="vp-ch">
        {chapters.map((c, i) => (
          <li key={c.title}>
            <button className={`ch${i === cur ? ' on' : ''}`} onClick={() => jump(c.at)} aria-current={i === cur ? 'true' : undefined}>
              <small>{String(i + 1).padStart(2, '0')}</small>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <i className="ch-bar" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
