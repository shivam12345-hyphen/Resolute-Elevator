'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { services } from './data';
import SmartLink from '../SmartLink';
import './stack.css';

// Each system is a card that sticks near the top of the screen; the next one slides up over it.
// The card underneath eases back (smaller, dimmer) as it is covered, so the stack reads as depth.
// Above the stack, the lead sentence lights up word by word as you scroll through it.
// The sentence, with its key phrases in the brand colours. Each word keeps the colour of its phrase.
const PARTS: [string, 'y' | 'r' | ''][] = [
  ['Resolute Modular Elevator Systems are ', ''],
  ['factory-built modular elevator systems', 'y'],
  [' engineered to make elevator delivery ', ''],
  ['faster, easier, and better', 'y'],
  ['. ', ''],
  ['Built Resolute from the tower up.', 'r'],
];
const LEAD = PARTS.map(([t]) => t).join('');
// split the whole sentence into words, so punctuation stays attached to its word,
// then colour each word by the phrase its first letter belongs to
const colourAt = (pos: number) => { let n = 0; for (const [t, c] of PARTS) { n += t.length; if (pos < n) return c; } return ''; };
const WORDS = (() => {
  const out: { w: string; c: string }[] = [];
  let pos = 0;
  for (const w of LEAD.split(' ')) { if (w) out.push({ w, c: colourAt(pos) }); pos += w.length + 1; }
  return out;
})();

export default function SystemStack() {
  const root = useRef<HTMLDivElement>(null);
  const lead = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = [...(root.current?.querySelectorAll<HTMLElement>('.stk-c') ?? [])];
    const words = [...(lead.current?.querySelectorAll<HTMLElement>('span') ?? [])];
    if (calm) { words.forEach((w) => w.classList.add('on')); return; }
    let raf = 0;
    const frame = () => {
      raf = 0;
      const vh = innerHeight;
      // lead sentence: fully lit by the time it reaches the upper third of the screen
      if (lead.current && words.length) {
        const r = lead.current.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.5)));
        const lit = Math.round(p * words.length);
        words.forEach((w, i) => w.classList.toggle('on', i < lit));
      }
      // cards: how far the next card has covered this one
      cards.forEach((c, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const stuck = parseFloat(getComputedStyle(c).top) || 0;
        const h = c.offsetHeight || 1;
        const cover = Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - stuck) / h));
        c.style.setProperty('--cv', cover.toFixed(3));
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(frame); };
    frame();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <p className="stk-lead" ref={lead}>
        <span className="sr-only">{LEAD}</span>
        {WORDS.map(({ w, c }, i) => (<span key={i} className={c ? `hl-${c}` : undefined} aria-hidden="true">{w} </span>))}
      </p>
      <div className="stk" ref={root}>
        {services.map((s, i) => (
          <article className="stk-c" key={s.t} style={{ ['--i' as string]: i }}>
            <div className="stk-img"><Image src={s.img} alt={s.t} fill quality={85} sizes="(max-width:900px) 100vw, 46vw" /></div>
            <div className="stk-b">
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <SmartLink className="btn white" href={s.href}>View More</SmartLink>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
