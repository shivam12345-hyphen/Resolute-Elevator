'use client';
import { useState } from 'react';
import { PHONE, LOGO_COLOR } from './data';

const links = [
  ['Process', '#process'], ['Projects', '#projects'], ['About', '#about'],
  ['Journal', '#journal'], ['Contact', '#contact'],
];
const systems = [
  'Resolute Elevator System', 'Resolute ALTUS (Traction)', 'Resolute CATALYST (Hydraulic)',
  'Elevator Modernizations', 'Elevator Maintenance',
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>

      <header className={`site-nav ${open ? 'open' : ''}`}>
        <div className="sn-in">
          <a className="sn-brand" href="#top" aria-label="Resolute Elevator">
            <img src={LOGO_COLOR} alt="Resolute Elevator" width="160" height="40" />
          </a>

          <nav className="sn-links" aria-label="Main">
            <div className="sn-dd">
              <a href="#systems" className="sn-dd-t">Systems
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
              <div className="sn-dd-m">
                {systems.map((s) => <a key={s} href="#systems">{s}</a>)}
              </div>
            </div>
            {links.map(([l, h]) => <a key={l} href={h}>{l}</a>)}
          </nav>

          <div className="sn-right">
            <a className="sn-tel" href="tel:+19199030189" aria-label="Call"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg></a>
            <a className="sn-cta" href="#contact">Get a consult
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <button className="sn-menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /><span>Menu</span></button>
          </div>
        </div>

        <div className="sn-panel">
          <a href="#systems" onClick={close}>Systems</a>
          {links.map(([l, h]) => <a key={l} href={h} onClick={close}>{l}</a>)}
          <a className="sn-cta" href="#contact" onClick={close}>Get a consult</a>
        </div>
      </header>
    </>
  );
}
