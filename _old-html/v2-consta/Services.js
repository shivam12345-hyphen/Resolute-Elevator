'use client';
import Image from 'next/image';
import { useState } from 'react';
import { services } from './data';

export default function Services() {
  const [a, setA] = useState(0);
  return (
    <div className="svc">
      {services.map((s, i) => (
        <div key={s.t} className={`row ${a === i ? 'open' : ''}`} onMouseEnter={() => setA(i)} onClick={() => setA(i)}>
          <div className="row-h">
            <span className="no">0{i + 1}</span>
            <h3>{s.t}</h3>
            <span className="tg">{s.tag}</span>
            <span className="plus">{a === i ? '−' : '+'}</span>
          </div>
          <div className="row-b"><div className="rb-in"><div className="rb-t">
            <p>{s.d}</p>
            <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>
            <a className="lnk" href="#contact">Explore this system →</a>
          </div><div className="thumb"><Image src={s.img} alt={s.t} fill quality={85} sizes="400px" /></div></div></div>
        </div>
      ))}
    </div>
  );
}
