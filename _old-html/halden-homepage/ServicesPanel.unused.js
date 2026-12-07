'use client';
import { useState } from 'react';
import Image from 'next/image';

const n = (i) => String(i + 1).padStart(2, '0');
const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

// One picture on the left, a list on the right: opening a row swaps the picture.
export default function ServicesPanel({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="sv">
      <div className="sv-media">
        {items.map((s, i) => (
          <div className={`sv-img${i === open ? ' on' : ''}`} key={s.t} aria-hidden={i !== open}>
            <Image src={s.img} alt={i === open ? s.t : ''} fill quality={85} sizes="(max-width:900px) 100vw, 45vw" />
          </div>
        ))}
        <div className="sv-cap" aria-hidden="true">
          <span key={open}>{items[open].t}</span>
          <span>{n(open)} / {n(items.length - 1)}</span>
        </div>
      </div>
      <ul className="sv-list">
        {items.map((s, i) => {
          const on = i === open;
          return (
            <li className={on ? 'on' : ''} key={s.t}>
              <button type="button" className="sv-h" aria-expanded={on} aria-controls={`sv-b${i}`} id={`sv-t${i}`} onClick={() => setOpen(i)}>
                <small>{n(i)}</small>
                <span>{s.t}</span>
                <i aria-hidden="true" />
              </button>
              <div className="sv-b" id={`sv-b${i}`} role="region" aria-labelledby={`sv-t${i}`}>
                <div>
                  <p>{s.d}</p>
                  <a className="ul-link" href={s.href}>View More <Arrow /></a>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
