'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { usePathname } from 'next/navigation';
import { nav, LOGO_COLOR, LOGO_WHITE, CONTACT_URL, PHONE, PHONE_HREF } from './data';
import SmartLink from './SmartLink';

// The one-page homepage keeps its older, shorter menu: anchor links, the phone number and a yellow button.
const HOME_LINKS = [['Systems', '#systems'], ['Projects', '#projects'], ['Process', '#process'], ['About', '#about'], ['Journal', '#journal']];

const Chev = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
// outline icons that flank the switch, as in the neumorphic reference
const Sun = ({ cls }: { cls: string }) => (
  <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.1" /><path d="M12 2.6v2.3M12 19.1v2.3M2.6 12h2.3M19.1 12h2.3M5.35 5.35l1.65 1.65M17 17l1.65 1.65M5.35 18.65 7 17M17 7l1.65-1.65" /></svg>
);
const Moon = ({ cls }: { cls: string }) => (
  <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19.6 14.2A8 8 0 0 1 9.8 4.4a8 8 0 1 0 9.8 9.8Z" /><path d="M17.4 3.2c.25 1.6.7 2.05 2.3 2.3-1.6.25-2.05.7-2.3 2.3-.25-1.6-.7-2.05-2.3-2.3 1.6-.25 2.05-.7 2.3-2.3Z" fill="currentColor" strokeWidth=".6" /><path d="M21 9.6c.12.8.35 1.03 1.15 1.15-.8.12-1.03.35-1.15 1.15-.12-.8-.35-1.03-1.15-1.15.8-.12 1.03-.35 1.15-1.15Z" fill="currentColor" strokeWidth=".4" /></svg>
);
// Which top-level item owns the current page: the longest matching link prefix wins,
// so /products/elevator-modernization lights Modernization, not Elevator Systems.
const EXTRA: Record<string, string[]> = {
  'Elevator Systems': ['/products'],
  Projects: ['/projects', '/project'],
  Resources: ['/drawings', '/traction-elevator-drawings', '/blog', '/licenses', '/industry-links', '/faqs'],
  About: ['/about', '/professionals', '/developer-owner', '/architects-portal', '/mission', '/our-values', '/contact', '/leading-innovation'],
};
const norm = (h: string) => h.replace(/\/+$/, '');
const local = (h?: string): h is string => !!h && h.startsWith('/') && !h.startsWith('//');
function activeIndex(path: string | null) {
  const p = norm(path || '/');
  let best = -1, len = 0;
  nav.forEach((it, i) => {
    const subs = (it.groups || []).flatMap((g) => g.items.map((x) => x[1]));
    [it.href, ...subs, ...(EXTRA[it.t] || [])].filter(local).map(norm).filter(Boolean).forEach((c) => {
      if (p.startsWith(c) && c.length > len) { best = i; len = c.length; }
    });
  });
  return best;
}
const here = (h: string | undefined, path: string | null) => local(h) && norm(h) === norm(path || '/');

const ext = (h?: string) => (h?.startsWith('https://resolute-elevator') ? { target: '_blank', rel: 'noopener' } : {});

export default function Nav({ variant }: { variant?: string }) {
  const lite = variant === 'v3';
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const [dark, setDark] = useState(false);
  const path = usePathname();
  const home = path === '/' ? '#top' : '/';
  const act = activeIndex(path);
  const close = () => { setOpen(false); setSub(null); };
  useEffect(() => { setDark(document.documentElement.getAttribute('data-theme') === 'dark'); }, []);

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const n = !dark, r = document.documentElement;
    const apply = () => {
      flushSync(() => setDark(n));
      r.setAttribute('data-theme', n ? 'dark' : 'light');
    };
    try { localStorage.setItem('re-theme', n ? 'dark' : 'light'); } catch { /* storage unavailable */ }
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || calm) {
      // no View Transitions: soft cross-fade of every colour instead
      r.classList.add('tx');
      apply();
      setTimeout(() => r.classList.remove('tx'), 800);
      return;
    }
    // the new theme grows out of the toggle button as a circle
    const b = (e.currentTarget.querySelector('.sw-knob') || e.currentTarget).getBoundingClientRect();
    const x = b.left + b.width / 2, y = b.top + b.height / 2;
    const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    r.classList.add('vt');
    const t = document.startViewTransition(apply);
    t.ready.then(() => {
      r.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
        { duration: 950, easing: 'cubic-bezier(.65,.02,.15,1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(() => {});
    t.finished.finally(() => r.classList.remove('vt'));
  };
  return (
    <header className={`site-nav ${open ? 'open' : ''}`}>
      <div className="sn-box">
      <div className="sn-in">
        <SmartLink className="sn-brand" href={home} onClick={close} aria-label="Resolute Elevator">
          <Image className="lg-l" src={LOGO_COLOR} alt="Resolute Elevator" width={132} height={34} priority />
          <Image className="lg-d" src={LOGO_WHITE} alt="" width={132} height={34} aria-hidden="true" priority />
        </SmartLink>

        <nav className="sn-links" aria-label="Main">
          {lite ? HOME_LINKS.map(([l, h]) => <SmartLink key={l} href={h}>{l}</SmartLink>) : nav.map((it, i) => {
            const multi = it.groups && it.groups.length > 1;
            const cur = i === act;
            return it.groups ? (
              <div className={`sn-dd${cur ? ' cur' : ''}`} key={it.t}>
                {it.href
                  ? <SmartLink className="sn-dd-t" href={it.href} aria-current={cur && here(it.href, path) ? 'page' : undefined}>{it.t}<Chev /></SmartLink>
                  : <span className="sn-dd-t" tabIndex={0} role="button" aria-haspopup="true">{it.t}<Chev /></span>}
                <div className={`sn-dd-m ${multi ? 'cols' : ''}`}>
                  {it.groups.map((g, gi) => (
                    <div className="sn-g" key={gi}>
                      {g.h ? <span className="sn-gh">{g.h}</span> : multi && <span className="sn-gh" aria-hidden="true">&nbsp;</span>}
                      {g.items.map(([l, h]) => <SmartLink key={l} href={h} aria-current={here(h, path) ? 'page' : undefined} {...ext(h)}>{l}</SmartLink>)}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <SmartLink key={it.t} className={cur ? 'cur' : undefined} href={it.href} aria-current={cur ? 'page' : undefined} {...ext(it.href)}>{it.t}</SmartLink>
            );
          })}
        </nav>

        <div className="sn-right">
          <button className="sn-theme" onClick={toggle} role="switch" aria-checked={dark} aria-label="Dark mode" title={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
            <Sun cls="sw-o" />
            <span className="sw-track" aria-hidden="true"><span className="sw-knob"><Sun cls="sw-i s" /><Moon cls="sw-i m" /></span></span>
            <Moon cls="sw-o" />
          </button>
          {lite
            ? <><SmartLink className="sn-tel-t" href={PHONE_HREF}>{PHONE}</SmartLink><SmartLink className="sn-cta y" href="#contact">Get a consult</SmartLink></>
            : <SmartLink className="sn-cta" href={CONTACT_URL}>Contact Us <Arrow /></SmartLink>}
          <button className="sn-menu" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}><span>Menu</span></button>
        </div>
      </div>

      <div className="sn-panel">
        {lite && HOME_LINKS.map(([l, h]) => <div className="sp-i" key={l}><SmartLink className="sp-t" href={h} onClick={close}>{l}</SmartLink></div>)}
        {!lite && nav.map((it, i) => (
          <div className={`sp-i${i === act ? ' cur' : ''}`} key={it.t}>
            {it.groups ? (
              <>
                <button className={`sp-t ${sub === it.t ? 'on' : ''}`} onClick={() => setSub(sub === it.t ? null : it.t)} aria-expanded={sub === it.t}>{it.t}<Chev /></button>
                <div className={`sp-s ${sub === it.t ? 'on' : ''}`}>
                  <div>
                    {it.href && <SmartLink href={it.href} onClick={close}>{it.t}</SmartLink>}
                    {it.groups.map((g, gi) => (
                      <div key={gi}>
                        {g.h && <span className="sn-gh">{g.h}</span>}
                        {g.items.map(([l, h]) => <SmartLink key={l} href={h} onClick={close} aria-current={here(h, path) ? 'page' : undefined} {...ext(h)}>{l}</SmartLink>)}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <SmartLink className="sp-t" href={it.href} onClick={close} {...ext(it.href)}>{it.t}</SmartLink>
            )}
          </div>
        ))}
        {lite
          ? <SmartLink className="sn-cta y" href="#contact" onClick={close}>Get a consult</SmartLink>
          : <SmartLink className="sn-cta" href={CONTACT_URL} onClick={close}>Contact Us <Arrow /></SmartLink>}
      </div>
      </div>
    </header>
  );
}
