'use client';
import { useState } from 'react';
import type { FormEvent } from 'react';

const types = ['New building', 'Modernization', 'Service call'];

export default function HeroCard() {
  const [t, setT] = useState(types[0]);
  const [email, setEmail] = useState('');
  const go = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const s = encodeURIComponent(`Consultation request: ${t}`);
    const b = encodeURIComponent(`Project type: ${t}\nReply to: ${email}`);
    window.location.href = `mailto:info@resoluteelevator.com?subject=${s}&body=${b}`;
  };
  return (
    <form className="hcard" onSubmit={go}>
      <div className="hc-top"><span><i className="dotc" /> Book a consultation</span></div>
      <p>Tell us what you&apos;re building. We&apos;ll recommend the right Resolute system.</p>
      <div className="seg">
        {types.map((x) => (
          <button type="button" key={x} className={x === t ? 'on' : ''} onClick={() => setT(x)}>{x}</button>
        ))}
      </div>
      <div className="pill">
        <input type="email" required placeholder="Your work email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="go" aria-label="Send">→</button>
      </div>
    </form>
  );
}
