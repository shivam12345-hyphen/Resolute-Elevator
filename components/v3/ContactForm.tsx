'use client';
import { useState } from 'react';
import type { FormEvent } from 'react';

const types = ['New building', 'Modernization', 'Maintenance', 'Lunch & Learn'];
const slots = ['Morning', 'Afternoon', 'Any time'];

export default function ContactForm() {
  const [type, setType] = useState(types[0]);
  const [slot, setSlot] = useState(slots[2]);
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const body = `Name: ${d.name}\nCompany: ${d.company}\nPhone: ${d.phone}\nEmail: ${d.email}\nProject: ${type}\nBest time to call: ${slot}\n\n${d.msg || ''}`;
    window.location.href = `mailto:info@resoluteelevator.com?subject=${encodeURIComponent('Consultation request: ' + type)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <form className="form" onSubmit={submit}>
      <div className="two"><label>Name<input name="name" required placeholder="Jane Smith" /></label><label>Company<input name="company" placeholder="Optional" /></label></div>
      <div className="two"><label>Phone<input name="phone" type="tel" required placeholder="+1" /></label><label>Email<input name="email" type="email" required placeholder="you@company.com" /></label></div>
      <fieldset><legend>What do you need?</legend><div className="chips2">{types.map((t) => <button type="button" key={t} className={t === type ? 'on' : ''} onClick={() => setType(t)}>{t}</button>)}</div></fieldset>
      <fieldset><legend>Best time to call</legend><div className="chips2">{slots.map((t) => <button type="button" key={t} className={t === slot ? 'on' : ''} onClick={() => setSlot(t)}>{t}</button>)}</div></fieldset>
      <label>Project details<textarea name="msg" rows={3} placeholder="Floors, location, timeline…" /></label>
      <button className="btn y" type="submit"><span className="bt" data-t="Request consultation"><span>Request consultation</span></span></button>
      <p className="note">{sent ? 'Opening your email app to send this to the team.' : 'Our team will get back to you by phone or email.'}</p>
    </form>
  );
}
