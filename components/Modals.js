'use client';
import { useEffect, useState } from 'react';
import { docIcon, EMAIL } from './data';
import { sendRequest } from '../lib/send';

const forms = {
  client: { title: 'Client List', sub: 'Check our client list', emailLabel: 'Email', emailPh: 'Enter your email address', namePh: 'Name', coPh: 'Company', btn: 'Download', icon: true },
  capabilities: { title: 'Capabilities Statement Download', sub: 'Download Capabilities Statement', emailLabel: 'Email Address', emailPh: 'johnsmith@example.com', namePh: 'John', coPh: 'Acme', btn: 'Submit' },
};

export default function Modals() {
  const [m, setM] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  useEffect(() => {
    const click = (e) => {
      const b = e.target.closest('[data-modal]');
      if (b) { e.preventDefault(); setStatus('idle'); setM(b.dataset.modal); }
    };
    const key = (e) => e.key === 'Escape' && setM(null);
    document.addEventListener('click', click);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('click', click); document.removeEventListener('keydown', key); };
  }, []);
  useEffect(() => { document.body.style.overflow = m ? 'hidden' : ''; }, [m]);
  if (!m) return null;
  const f = forms[m];
  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const d = new FormData(e.target);
    const lines = [`Name: ${d.get('name')}`, `Email: ${d.get('email')}`, `Company: ${d.get('company')}`];
    setStatus('sending');
    const r = await sendRequest({ subject: f.title, lines, website: d.get('website') || '' });
    if (r === 'sent') { setStatus('sent'); return; }
    if (r === 'fallback') {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(f.title)}&body=${encodeURIComponent(lines.join('\n'))}`;
      setM(null);
      return;
    }
    setStatus('error');
  };
  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && setM(null)} role="dialog" aria-modal="true" aria-label={f.title}>
      <form className="m-card" onSubmit={submit}>
        <button type="button" className="m-x" aria-label="Close this module" onClick={() => setM(null)}>×</button>
        {f.icon && <img className="m-ic" src={docIcon} alt="" width="64" height="83" />}
        <h3>{status === 'sent' ? 'Thank you!' : f.title}</h3>
        {status === 'sent' ? (
          <>
            <p role="status">We received your request and will be in touch soon.</p>
            <button className="btn red" type="button" onClick={() => setM(null)}>Close</button>
          </>
        ) : (
          <>
            <p>{status === 'error' ? <>Sorry, that did not go through. Please try again or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</> : f.sub}</p>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
            <label>Name<input name="name" type="text" placeholder={f.namePh} required /></label>
            <label>{f.emailLabel}<input name="email" type="email" placeholder={f.emailPh} required /></label>
            <label>Company<input name="company" type="text" placeholder={f.coPh} /></label>
            <button className="btn red" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : f.btn}</button>
          </>
        )}
      </form>
    </div>
  );
}
