import Pic from './Pic';
import Gallery from './Gallery';
import Form from './Form';
import { Arrow, Up } from './Icons';
import { fixHref, fixHtml, plain } from '../lib/content';
import { DESIGN_STUDIO } from './data';
import type { ElementType, HTMLAttributes } from 'react';
import type { Block, CardBlock, Group } from '../lib/types';
import SmartLink from './SmartLink';

type Item = Block | Group;

/** Renders a piece of scraped inline HTML (with its links fixed) inside any element. */
export const H = ({ html, as: Tag = 'span', ...rest }: Omit<HTMLAttributes<HTMLElement>, 'dangerouslySetInnerHTML'> & { html: string; as?: ElementType }) => (
  <Tag {...rest} dangerouslySetInnerHTML={{ __html: fixHtml(html) }} />
);

// Merge neighbouring cards / buttons / images / steps so they lay out as one row or grid.
/** an ALL-CAPS label ("RESOLUTE DESIGN STUDIO") is set in title case so every button reads the same */
const label = (t: string) => (t.length > 3 && /[A-Z]/.test(t) && t === t.toUpperCase() ? t.toLowerCase().replace(/(^|\s)(\S)/g, (_, a, b) => a + b.toUpperCase()) : t);

const GROUP_KEY: Record<string, Group['t'] | undefined> = { card: 'cards', btn: 'btns', img: 'imgs', step: 'steps' };
function group(blocks: Block[]): Item[] {
  const out: Item[] = [];
  for (const b of blocks) {
    const last = out[out.length - 1];
    const key = GROUP_KEY[b.t];
    if (key) {
      if (last && last.t === key) (last.items as Block[]).push(b);
      else out.push({ t: key, items: [b] } as Group);
    } else out.push(b);
  }
  return out;
}

const empty = (b: Block) => {
  if (b.t === 'h' || b.t === 'p') return !plain(b.h) && !/<img/i.test(b.h || '');
  if (b.t === 'ul' || b.t === 'ol') return !(b.items || []).some((i) => plain(i));
  return false;
};

// "<b>Title</b><br>text" -> real title + text
function parts(c: { title?: string; text?: string }) {
  let title = c.title, text = c.text || '';
  const m = text.match(/^\s*<(?:b|strong)>([\s\S]*?)<\/(?:b|strong)>\s*(?:<br\s*\/?>\s*)*/i);
  if (m) { title = title || m[1]; text = text.slice(m[0].length); }
  return { title, text };
}

function Card({ c }: { c: CardBlock }) {
  const { title, text } = parts(c);
  const link = c.href && !/<a\b/i.test(c.text || '') ? fixHref(c.href) : null;
  const body = (
    <>
      {c.img && <div className="cd-img"><Pic src={c.img} alt={c.alt && plain(c.alt) === plain(title || '') ? '' : c.alt} fill sizes="(max-width:700px) 100vw, (max-width:1100px) 50vw, 400px" /></div>}
      {(title || plain(text)) && (
        <div className={`cd-b${plain(text) ? '' : ' row'}`}>
          {title && <H as={c.hl === 2 ? 'h2' : 'h3'} html={title} />}
          {plain(text) && <H as="p" html={text} />}
          {link && (plain(text) ? <span className="link-arrow">View More <Arrow /></span> : <span className="link-arrow" aria-hidden="true"><Arrow /></span>)}
        </div>
      )}
    </>
  );
  return link
    ? <SmartLink className="cd" href={link.href} {...(link.ext ? { target: '_blank', rel: 'noopener' } : {})}>{body}</SmartLink>
    : <div className="cd">{body}</div>;
}

const ONE_LINK = /^\s*<a\b([^>]*)>([\s\S]*?)<\/a>\s*$/i;

function List({ items, ordered = false }: { items: string[]; ordered?: boolean }) {
  const list = items.filter((i) => plain(i));
  if (!ordered && list.every((i) => ONE_LINK.test(i) && plain(i).length <= 64)) {
    return (
      <ul className="pg-links">
        {list.map((it, i) => {
          const m = it.match(ONE_LINK) as RegExpMatchArray;
          const hm = m[1].match(/href\s*=\s*"([^"]*)"/i);
          const f = fixHref(hm ? hm[1] : '', plain(m[2]));
          return (
            <li key={i}>
              <SmartLink href={f.href} {...(f.ext ? { target: '_blank', rel: 'noopener' } : {})}>
                <span>{plain(m[2])}</span><Arrow />
              </SmartLink>
            </li>
          );
        })}
      </ul>
    );
  }
  if (!ordered && list.length >= 3 && list.length <= 5 && list.every((i) => !/<[a-z]/i.test(i) && plain(i).length <= 34)) {
    return (
      <ul className="pg-checks">
        {list.map((it, i) => (
          <li key={i}>
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="10" /><path d="m5.8 10.2 2.9 2.9 5.5-5.9" /></svg>
            {plain(it)}
          </li>
        ))}
      </ul>
    );
  }
  const Tag = ordered ? 'ol' : 'ul';
  return <Tag className={ordered ? 'pg-ol' : 'pg-ul'}>{list.map((it, i) => <H as="li" key={i} html={it} />)}</Tag>;
}

function Block({ b }: { b: Item }) {
  switch (b.t) {
    case 'h': {
      const l = Math.min(6, Math.max(2, b.sl ?? (b.l || 2)));
      const Tag = `h${l}` as ElementType;
      return <H as={Tag} className={`pg-h pg-h${b.l || 2}`} html={b.h} />;
    }
    case 'p':
      return <H as="p" html={b.h} className={b.ctr ? 'ctr' : undefined} />;
    case 'ul':
      return <List items={b.items} />;
    case 'ol':
      return <List items={b.items} ordered />;
    case 'q':
      return <blockquote className="pg-q"><H as="p" html={b.h} /></blockquote>;
    case 'hr':
      return <hr className="pg-hr" />;
    case 'steps':
      return (
        <ol className={`steps n${Math.min(b.items.length, 4)} wide`}>
          {b.items.map((s, i) => {
            const { title, text } = parts(s.card);
            return (
              <li className="stp" key={i}>
                <span className="stp-n">{s.n}</span>
                {title && <H as="h3" html={title} />}
                {plain(text) && <H as="p" html={text} />}
              </li>
            );
          })}
        </ol>
      );
    case 'cards': {
      const it = b.items;
      const chips = it.every((c) => !c.img && c.title && !plain(c.text));
      const facts = it.length >= 2 && it.length <= 6 && it.every((c) => {
        const { title, text } = parts(c);
        return !c.img && !c.href && title && plain(text) && !/<(a|br)\b/i.test(text) && plain(text).length <= 30 && plain(title).length <= 26;
      });
      if (facts) {
        return (
          <dl className="facts wide">
            {it.map((c, i) => {
              const { title, text } = parts(c);
              return <div key={i}><dt><H html={title ?? ''} /></dt><dd><H html={text} /></dd></div>;
            })}
          </dl>
        );
      }
      const n = Math.min(it.length, 6);
      return <div className={`cds wide n${n}${chips ? ' chips' : ''}`}>{it.map((c, i) => <Card c={c} key={i} />)}</div>;
    }
    case 'btns':
      return (
        <div className={`btn-row${b.items.length > 1 ? ' eq' : ''}`}>
          {b.items.map((x, i) => {
            const f = fixHref(x.href);
            const studio = x.href && x.href.startsWith(DESIGN_STUDIO.slice(0, 28));
            const cls = studio ? 'btn red up' : i === 0 ? 'btn dark' : 'btn ghost';
            return (
              <SmartLink className={cls} key={i} href={f.href} {...(f.ext || studio ? { target: '_blank', rel: 'noopener' } : {})}>
                {label(plain(x.text))} {studio ? <Up /> : <Arrow />}
              </SmartLink>
            );
          })}
        </div>
      );
    case 'imgs': {
      if (b.items.length > 1) {
        return (
          <div className={`fig-row wide n${Math.min(b.items.length, 3)}`}>
            {b.items.map((im, i) => {
              const f = im.href ? fixHref(im.href) : null;
              const pic = <div className="fig-box"><Pic src={im.src} alt={im.alt} fill sizes="(max-width:700px) 100vw, 33vw" /></div>;
              return f
                ? <SmartLink key={i} className="fig" href={f.href} {...(f.ext ? { target: '_blank', rel: 'noopener' } : {})}>{pic}</SmartLink>
                : <figure key={i} className="fig">{pic}</figure>;
            })}
          </div>
        );
      }
      const im = b.items[0];
      const f = im.href ? fixHref(im.href) : null;
      const portrait = (im.h || 0) > (im.w || 1) * 1.12;
      const w = im.w || 900;
      const pic = <Pic src={im.src} alt={im.alt} width={w} height={im.h || 600} sizes={portrait ? '420px' : '(max-width:880px) 100vw, 860px'} />;
      const style = { maxWidth: portrait ? Math.min(w, 420) : Math.min(w, 1000) };
      return (
        <div className={`fig-one${portrait ? ' portrait' : ''}`}>
          {f
            ? <SmartLink className="fig" style={style} href={f.href} {...(f.ext ? { target: '_blank', rel: 'noopener' } : {})}>{pic}</SmartLink>
            : <figure className="fig" style={style}>{pic}</figure>}
        </div>
      );
    }
    case 'gallery':
      return <div className="wide"><Gallery imgs={b.imgs} /></div>;
    case 'acc':
      return (
        <div className="accs">
          {b.items.map((it, i) => (
            <details className="acc" key={i}>
              <summary><H html={it.q} /><i aria-hidden="true" /></summary>
              <div className="acc-b"><Blocks blocks={it.a} /></div>
            </details>
          ))}
        </div>
      );
    case 'table':
      return (
        <div className={`tbl wide${Math.max(...b.rows.map((r) => r.length)) <= 2 ? ' c2' : ''}`}>
          <table>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>{r.map((c, j) => (c.th ? <th key={j} dangerouslySetInnerHTML={{ __html: fixHtml(c.h) }} /> : <td key={j} dangerouslySetInnerHTML={{ __html: fixHtml(c.h) }} />))}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'embed':
      return (
        <div className={`embed wide ${/youtube|vimeo/.test(b.src) ? 'vid16' : 'map'}`}>
          <iframe src={b.src} title={b.title || 'Embedded content'} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
        </div>
      );
    case 'video':
      return <div className="vid wide"><video src={b.src} controls playsInline preload="metadata" /></div>;
    case 'form':
      return <div className="wide"><Form fields={b.fields} submit={b.submit} title={b.title} /></div>;
    default:
      return null;
  }
}

// A short paragraph that introduces a card row / button row is centred under its heading.
const LEADS = ['cards', 'steps', 'btns', 'imgs', 'gallery', 'table', 'embed', 'video'];
export default function Blocks({ blocks, title }: { blocks: Block[]; title?: string }) {
  const g = group(blocks.filter((b) => !empty(b)));
  // Only a paragraph that sits straight under a heading (or under another centred lead) is centred;
  // one that follows ordinary left-aligned text stays left-aligned with it.
  let lead = false;
  return g.map((b, i) => {
    const prev = g[i - 1];
    const centred = b.t === 'p' && plain(b.h).length <= 240 && !!g[i + 1] && LEADS.includes(g[i + 1].t) && (!prev || prev.t === 'h' || lead);
    lead = centred;
    if (b.t === 'p' && centred) b = { ...b, ctr: true };
    return <Block b={b.t === 'form' ? { ...b, title } : b} key={i} />;
  });
}
