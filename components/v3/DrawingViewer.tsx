'use client';
import { useEffect, useState } from 'react';
import DrawingSheet from './DrawingSheet';
import list from '../../content/drawings.json';
import { BASE } from '../data';
import './drawings.css';

// Shows Resolute's published drawings (page 1 of each PDF, converted by scripts/fetch-drawings.mjs)
// as a tabbed viewer. Until at least one image exists it shows the illustrative sheet instead.
const PDF = (p: string) => `${BASE}/wp-content/uploads/${p}`;

export default function DrawingViewer() {
  const [ok, setOk] = useState<string[] | null>(null);
  const [cur, setCur] = useState(0);

  useEffect(() => {
    let live = true;
    Promise.all(list.map((d) => new Promise<string | null>((res) => {
      const i = new Image();
      i.onload = () => res(d.id);
      i.onerror = () => res(null);
      i.src = `/drawings/${d.id}.png`;
    }))).then((r) => { if (live) setOk(r.filter(Boolean) as string[]); });
    return () => { live = false; };
  }, []);

  const shown = ok ? list.filter((d) => ok.includes(d.id)) : [];
  if (!shown.length) {
    return (
      <>
        <DrawingSheet />
        <p className="sheet-cap">Pit, hoistway and shaft drawings unlock once you answer the Design Studio questions.</p>
      </>
    );
  }
  const d = shown[Math.min(cur, shown.length - 1)];
  return (
    <div className="dv">
      <div className="dv-tabs" role="tablist" aria-label="Resolute drawings">
        {shown.map((x, i) => (
          <button key={x.id} role="tab" aria-selected={x.id === d.id} className={x.id === d.id ? 'on' : ''} onClick={() => setCur(i)}>{x.title}</button>
        ))}
      </div>
      <a className="dv-stage" href={PDF(d.pdf)} target="_blank" rel="noopener" aria-label={`Open the ${d.title} PDF`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={d.id} src={`/drawings/${d.id}.png`} alt={`Resolute Elevator ${d.title.toLowerCase()} drawing`} loading="lazy" />
      </a>
      <p className="sheet-cap"><b>{d.title}.</b> Resolute submittal drawing. <a href={PDF(d.pdf)} target="_blank" rel="noopener">Open the PDF</a></p>
    </div>
  );
}
