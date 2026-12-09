'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { docIcon, EMAIL } from './data';
import { sendRequest } from '../lib/send';

interface ModalForm { title: string; sub: string; emailLabel: string; emailPh: string; namePh: string; coPh: string; btn: string; icon?: boolean }
type ModalKey = 'client' | 'capabilities';

const forms: Record<ModalKey, ModalForm> = {
  client: { title: 'Client List', sub: 'Check our client list', emailLabel: 'Email', emailPh: 'Enter your email address', namePh: 'Name', coPh: 'Company', btn: 'Download', icon: true },
  capabilities: { title: 'Capabilities Statement Download', sub: 'Download Capabilities Statement', emailLabel: 'Email Address', emailPh: 'johnsmith@example.com', namePh: 'John', coPh: 'Acme', btn: 'Submit' },
};

export default function Modals() {
  const [m, setM] = useState<ModalKey | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const card = useRef<HTMLFormElement>(null);
  const back = useRef<HTMLElement | null>(null); // the button that opened the dialog, to give focus back on close
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const b = (e.target as Element | null)?.closest<HTMLElement>('[data-modal]');
      const k = b?.dataset.modal;
      if (b && (k === 'client' || k === 'capabilities')) { e.preventDefault(); back.current = document.activeElement as HTMLElement | null; setStatus('idle'); setM(k); }
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setM(null); return; }
      const c = card.current;
      if (e.key !== 'Tab' || !c) return;
      // keep Tab inside the open dialog
      const f = [...c.querySelectorAll<HTMLElement>('button, input:not([name="website"]), a[href]')].filter((el) => !(el as HTMLButtonElement).disabled);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1], at = document.activeElement;
      if (!c.contains(at) || (e.shiftKey && at === first)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
      else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('click', click);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('click', click); document.removeEventListener('keydown', key); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = m ? 'hidden' : '';
    if (m) card.current?.querySelector<HTMLElement>('input:not([name="website"])')?.focus();
    else { back.current?.focus?.(); back.current = null; }
  }, [m]);
  if (!m) return null;
  const f = forms[m];
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const d = new FormData(e.currentTarget);
    const lines = [`Name: ${d.get('name')}`, `Email: ${d.get('email')}`, `Company: ${d.get('company')}`];
    setStatus('sending');
    const r = await sendRequest({ subject: f.title, lines, website: String(d.get('website') || '') });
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
      <form className="m-card" ref={card} onSubmit={submit}>
        <button type="button" className="m-x" aria-label="Close" onClick={() => setM(null)}>×</button>
        {f.icon && <Image className="m-ic" src={docIcon} alt="" width={64} height={83} />}
        <h3>{status === 'sent' ? 'Thank you!' : f.title}</h3>
        {status === 'sent' ? (
          <>
            <p role="status">We received your request and will be in touch soon.</p>
            <button className="btn red" type="button" autoFocus onClick={() => setM(null)}>Close</button>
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
