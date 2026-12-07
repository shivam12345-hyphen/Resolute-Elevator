'use client';
import Image from 'next/image';
import { useState } from 'react';
import { picker } from './data';

export default function Picker() {
  const [a, setA] = useState(0);
  const p = picker[a];
  return (
    <div className="pick">
      <div className="pick-tiles">
        {picker.map((x, i) => (
          <button key={x.k} className={i === a ? 'on' : ''} onClick={() => setA(i)}>
            <span className="th"><Image src={x.img} alt="" fill sizes="64px" /></span>{x.t}
          </button>
        ))}
      </div>
      <div className="pick-card" key={a}>
        <div className="pick-img"><Image src={p.img} alt={p.t} fill quality={85} sizes="(max-width:900px) 100vw, 50vw" /></div>
        <div className="pick-body">
          <h3>{p.t}</h3>
          <p>{p.d}</p>
          <dl>{p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <a className="link-arrow" href="#contact">Talk to us about this system →</a>
        </div>
      </div>
    </div>
  );
}
