'use client';
import { useEffect } from 'react';

const GLOW = '.cc, .pj, .post, .pro';
const MAG = '.btn.red, .btn.dark';
const PULL = 4; // px, the most a button leans toward the pointer

// One delegated pointermove listener for the whole page (fine pointers only, no reduced motion):
//  - sets --mx / --my on the hovered card so its soft highlight follows the pointer
//  - lets the red and dark buttons lean a few pixels toward the pointer, springing back on leave.
// The hovered element's box is read once when the pointer enters it (and again after a scroll),
// never per frame.
export default function PointerFX() {
  useEffect(() => {
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    let card = null, cr = null, btn = null, br = null, raf = 0, ev = null;

    const dropBtn = () => {
      if (btn) { btn.style.removeProperty('--bx'); btn.style.removeProperty('--by'); }
      btn = null; br = null;
    };
    const frame = () => {
      raf = 0;
      const e = ev;
      if (!e) return;
      const t = e.target instanceof Element ? e.target : null;
      const c = t && t.closest(GLOW);
      if (c !== card) { card = c; cr = c ? c.getBoundingClientRect() : null; }
      if (card && cr) {
        card.style.setProperty('--mx', `${(e.clientX - cr.left).toFixed(0)}px`);
        card.style.setProperty('--my', `${(e.clientY - cr.top).toFixed(0)}px`);
      }
      const b = t && t.closest(MAG);
      if (b !== btn) { dropBtn(); if (b) { btn = b; br = b.getBoundingClientRect(); } }
      if (btn && br) {
        const k = (v, s) => Math.max(-PULL, Math.min(PULL, (v / s) * PULL * 2));
        btn.style.setProperty('--bx', `${k(e.clientX - (br.left + br.width / 2), br.width).toFixed(2)}px`);
        btn.style.setProperty('--by', `${k(e.clientY - (br.top + br.height / 2), br.height).toFixed(2)}px`);
      }
    };
    const move = (e) => { if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return; ev = e; if (!raf) raf = requestAnimationFrame(frame); };
    const stale = () => { cr = null; br = null; card = null; dropBtn(); };
    const out = () => { ev = null; stale(); };

    let on = false;
    const set = () => {
      const want = fine.matches && !calm.matches;
      if (want === on) return;
      on = want;
      if (on) {
        document.addEventListener('pointermove', move, { passive: true });
        document.documentElement.addEventListener('pointerleave', out);
        addEventListener('scroll', stale, { passive: true });
      } else {
        document.removeEventListener('pointermove', move);
        document.documentElement.removeEventListener('pointerleave', out);
        removeEventListener('scroll', stale);
        out();
      }
    };
    set();
    fine.addEventListener('change', set);
    calm.addEventListener('change', set);
    return () => {
      fine.removeEventListener('change', set);
      calm.removeEventListener('change', set);
      document.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', out);
      removeEventListener('scroll', stale);
      if (raf) cancelAnimationFrame(raf);
      dropBtn();
    };
  }, []);
  return null;
}
