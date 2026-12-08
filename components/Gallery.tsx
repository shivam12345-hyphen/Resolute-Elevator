'use client';
import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import type { GalleryImg } from '../lib/types';

// Thumbnail grid that opens a full-screen viewer (arrow keys, Esc, swipe-friendly buttons).
export default function Gallery({ imgs }: { imgs: GalleryImg[] }) {
  const [at, setAt] = useState(-1);
  const n = imgs.length;
  // columns that leave no lone picture in the last row: 5 stay one row of five, 6 become 3 + 3
  const cols = n <= 4 ? n : n === 5 ? 5 : n === 6 ? 3 : 4;
  const go = useCallback((d: number) => setAt((i) => (i + d + n) % n), [n]);

  useEffect(() => {
    if (at < 0) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAt(-1);
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    addEventListener('keydown', key);
    return () => { removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, [at, go]);

  return (
    <>
      <div className={`gal g${cols}${imgs.some((i) => i.cap) ? ' capd' : ''}`}>
        {imgs.map((im, i) => {
          const btn = (
            <button className="gal-i" onClick={() => setAt(i)} aria-label={`Open image ${i + 1} of ${n}`}>
              <Image src={im.src} alt={im.alt || ''} fill quality={80} sizes="(max-width:700px) 50vw, (max-width:1100px) 33vw, 25vw" />
            </button>
          );
          return imgs.some((x) => x.cap)
            ? <figure className="gal-f" key={i}>{btn}{im.cap && <figcaption>{im.cap}</figcaption>}</figure>
            : <div className="gal-c" key={i}>{btn}</div>;
        })}
      </div>
      {at >= 0 && (
        <div className="lb" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={() => setAt(-1)}>
          <div className="lb-img" onClick={(e) => e.stopPropagation()}>
            <Image key={at} src={imgs[at].src} alt={imgs[at].alt || ''} fill quality={90} sizes="100vw" priority />
          </div>
          {(imgs[at].cap || imgs[at].alt) && <p className="lb-cap" onClick={(e) => e.stopPropagation()}>{imgs[at].cap || imgs[at].alt}</p>}
          <button className="lb-x" aria-label="Close" onClick={() => setAt(-1)}>×</button>
          {n > 1 && (
            <>
              <button className="lb-n prev" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
              <button className="lb-n next" aria-label="Next image" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
              <span className="lb-c">{at + 1} / {n}</span>
            </>
          )}
        </div>
      )}
    </>
  );
}
