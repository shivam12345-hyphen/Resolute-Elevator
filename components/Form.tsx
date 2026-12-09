'use client';
import { useId, useState } from 'react';
import { EMAIL } from './data';
import { sendRequest } from '../lib/send';
import type { FormEvent, ReactNode } from 'react';
import type { FormField } from '../lib/types';

// The original forms posted to a WordPress plugin. Answers are sent through /api/contact; where no mail
// service is configured (or a file has to be attached) this opens the visitor's email app instead,
// addressed to Resolute, with every answer already filled in.
type Status = 'idle' | 'sending' | 'sent' | 'mail' | 'error';

export default function Form({ fields, submit, title }: { fields: FormField[]; submit?: string; title?: string }) {
  const id = useId();
  const [status, setStatus] = useState<Status>('idle');
  const hasFile = fields.some((f) => f.type === 'file-upload');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const lines: string[] = [];
    fields.forEach((f, i) => {
      if (f.type === 'file-upload' || f.type === 'divider') return;
      if (f.type === 'name' || f.type === 'address') {
        const v = (f.parts ?? []).map((p, j) => fd.get(`f${i}_${j}`) || '').filter(Boolean).join(' ');
        lines.push(`${f.label}: ${v}`);
      } else if (f.type === 'checkbox') {
        lines.push(`${f.label}: ${fd.getAll(`f${i}`).join(', ') || '-'}`);
      } else {
        lines.push(`${f.label}: ${fd.get(`f${i}`) || ''}`);
      }
    });
    const mail = () => {
      const subject = encodeURIComponent(title || 'Website request');
      const body = encodeURIComponent(lines.join('\n'));
      setStatus('mail');
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    };
    if (hasFile) { lines.push('', '(Please attach your resume to this email.)'); mail(); return; }
    setStatus('sending');
    const r = await sendRequest({ subject: title || 'Website request', lines, website: String(fd.get('website') || '') });
    if (r === 'sent') { setStatus('sent'); form.reset(); }
    else if (r === 'fallback') mail();
    else setStatus('error');
  };

  return (
    <form className="frm" onSubmit={onSubmit}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
      <div className="frm-g">
        {fields.map((f, i) => {
          const name = `f${i}`;
          const fid = `${id}-${i}`;
          const req = f.required;
          const full = ['textarea', 'checkbox', 'radio', 'file-upload', 'name', 'address'].includes(f.type) || f.label.length > 34;
          if (f.type === 'divider') return <h2 className="frm-h" key={i}>{f.label}</h2>;
          let ctl: ReactNode;
          if (f.type === 'address') {
            ctl = (
              <div className="frm-row addr">
                {(f.parts ?? []).map((p, j) => (
                  <label className="frm-s" key={p}>
                    <input name={`${name}_${j}`} type="text" autoComplete={['address-line1', 'address-line2', 'address-level2', 'address-level1', 'postal-code', 'country-name'][j] || 'off'} />
                    <small>{p}</small>
                  </label>
                ))}
              </div>
            );
          } else if (f.type === 'name') {
            ctl = (
              <div className="frm-row">
                {(f.parts ?? []).map((p, j) => (
                  <label className="frm-s" key={p}>
                    <input name={`${name}_${j}`} type="text" required={req && j !== 1 && p !== 'Middle'} autoComplete={p === 'First' ? 'given-name' : p === 'Last' ? 'family-name' : 'off'} />
                    <small>{p}</small>
                  </label>
                ))}
              </div>
            );
          } else if (f.type === 'textarea') {
            ctl = <textarea id={fid} name={name} rows={f.label.length > 60 ? 4 : 5} required={req} />;
          } else if (f.type === 'select') {
            ctl = (
              <div className="frm-sel">
                <select id={fid} name={name} required={req} defaultValue="">
                  <option value="" disabled hidden>Select…</option>
                  {(f.options ?? []).map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
            );
          } else if (f.type === 'checkbox' || f.type === 'radio') {
            ctl = (
              <div className="frm-ck">
                {(f.options ?? []).map((o) => (
                  <label key={o}><input type={f.type} name={name} value={o} required={req && f.type === 'radio'} /><span>{o}</span></label>
                ))}
              </div>
            );
          } else if (f.type === 'file-upload') {
            ctl = (
              <>
                <input id={fid} name={name} type="file" accept=".pdf,.doc,.docx,.txt" />
                <small className="frm-n">Attach the file to the email that opens when you submit.</small>
              </>
            );
          } else {
            const t = ({ email: 'email', tel: 'tel', url: 'url', date: 'date' } as Record<string, string>)[f.type] || 'text';
            const ac = ({ email: 'email', tel: 'tel' } as Record<string, string>)[f.type] || (/^Name$/i.test(f.label) ? 'name' : 'off');
            ctl = <input id={fid} name={name} type={t} required={req} autoComplete={ac} />;
          }
          const Tag = ['name', 'address', 'checkbox', 'radio'].includes(f.type) ? 'fieldset' : 'div';
          return (
            <Tag className={`frm-f${full ? ' full' : ''}`} key={i}>
              {Tag === 'fieldset'
                ? <legend>{f.label}{req && <b aria-hidden="true">*</b>}</legend>
                : <label htmlFor={fid}>{f.label}{req && <b aria-hidden="true">*</b>}</label>}
              {ctl}
            </Tag>
          );
        })}
      </div>
      <div className="frm-b">
        <button className="btn red" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : submit || 'Submit'}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <p className="frm-n" role="status">
          {status === 'sent' ? 'Thank you! Your message was sent and we will be in touch soon.'
            : status === 'mail' ? <>Opening your email app… if nothing opens, write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>
            : status === 'error' ? <>Sorry, that did not go through. Please try again or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>
            : <>We reply by email. You can also write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
        </p>
      </div>
    </form>
  );
}
