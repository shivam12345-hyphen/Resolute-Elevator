'use client';
import Image from 'next/image';
import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { services } from './data';
import SmartLink from '../SmartLink';
import { Arr } from './Ui';

const n = (i: number) => String(i + 1).padStart(2, '0');

// The six systems and services as one list you open a row at a time: the whole row turns yellow
// and shows the photo and the detail. One row is open to begin with, so the panel is never a
// surprise, and the list collapses to a readable stack of titles on a phone.
export default function Systems() {
  const [open, setOpen] = useState(0);
  const keys = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + services.length) % services.length;
    document.getElementById(`sys-b-${next}`)?.focus();
  };
  return (
    <div className="syl">
      {services.map((s, i) => (
        <div className={`syl-i${i === open ? ' on' : ''}`} key={s.t}>
          <h3>
            <button
              id={`sys-b-${i}`}
              className="syl-h"
              type="button"
              aria-expanded={i === open}
              aria-controls={`sys-p-${i}`}
              onClick={() => setOpen(i === open ? -1 : i)}
              onKeyDown={(e) => keys(e, i)}
            >
              <span className="syl-n">{n(i)}</span>
              <span className="syl-t">{s.t}</span>
              <span className="syl-x" aria-hidden="true" />
            </button>
          </h3>
          <div className="syl-p" id={`sys-p-${i}`} role="region" aria-labelledby={`sys-b-${i}`}>
            <div className="syl-in">
              <div className="syl-img"><Image src={s.img} alt={s.t} fill quality={85} sizes="(max-width:900px) 100vw, 320px" /></div>
              <div className="syl-b">
                <p>{s.d}</p>
                <SmartLink className="syl-cta" href={s.href} tabIndex={i === open ? undefined : -1}>View More <Arr /></SmartLink>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
