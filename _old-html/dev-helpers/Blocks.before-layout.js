import Pic from './Pic';
import Gallery from './Gallery';
import Form from './Form';
import { Arrow, Up } from './Icons';
import { fixHref, fixHtml, plain } from '../lib/content';
import { DESIGN_STUDIO } from './data';

const H = ({ html, as: Tag = 'span', ...rest }) => <Tag {...rest} dangerouslySetInnerHTML={{ __html: fixHtml(html) }} />;

// Merge neighbouring cards / buttons / images so they lay out as one row or grid.
function group(blocks) {
  const out = [];
  for (const b of blocks) {
    const last = out[out.length - 1];
    const key = { card: 'cards', btn: 'btns', img: 'imgs' }[b.t];
    if (key) {
      if (last && last.t === key) last.items.push(b);
      else out.push({ t: key, items: [b] });
    } else out.push(b);
  }
  return out;
}

const empty = (b) => {
  if (b.t === 'h' || b.t === 'p') return !plain(b.h) && !/<img/i.test(b.h || '');
  if (b.t === 'ul' || b.t === 'ol') return !(b.items || []).some((i) => plain(i));
  return false;
};

function Card({ c }) {
  // "<b>Title</b><br>text" -> real heading + text
  let title = c.title, text = c.text || '';
  const m = text.match(/^\s*<(?:b|strong)>([\s\S]*?)<\/(?:b|strong)>\s*(?:<br\s*\/?>\s*)*/i);
  if (m) { title = title || m[1]; text = text.slice(m[0].length); }
  const link = c.href && !/<a\b/i.test(c.text || '') ? fixHref(c.href) : null;
  const body = (
    <>
      {c.img && <div className="cd-img"><Pic src={c.img} alt={c.alt} fill sizes="(max-width:700px) 100vw, (max-width:1100px) 50vw, 400px" /></div>}
      {(title || plain(text)) && (
        <div className={`cd-b${plain(text) ? '' : ' row'}`}>
          {title && <H as="h3" html={title} />}
          {plain(text) && <H as="p" html={text} />}
          {link && (plain(text) ? <span className="link-arrow">View More <Arrow /></span> : <span className="link-arrow" aria-hidden="true"><Arrow /></span>)}
        </div>
      )}
    </>
  );
  return link
    ? <a className="cd" href={link.href} {...(link.ext ? { target: '_blank', rel: 'noopener' } : {})}>{body}</a>
    : <div className="cd">{body}</div>;
}

function Block({ b }) {
  switch (b.t) {
    case 'h': {
      const l = Math.min(6, Math.max(2, b.l || 2));
      const Tag = `h${l}`;
      return <H as={Tag} className={`pg-h pg-h${b.l || 2}`} html={b.h} />;
    }
    case 'p':
      return <H as="p" html={b.h} />;
    case 'ul':
      return <ul className="pg-ul">{b.items.filter((i) => plain(i)).map((it, i) => <H as="li" key={i} html={it} />)}</ul>;
    case 'ol':
      return <ol className="pg-ol">{b.items.filter((i) => plain(i)).map((it, i) => <H as="li" key={i} html={it} />)}</ol>;
    case 'q':
      return <blockquote className="pg-q"><H as="p" html={b.h} /></blockquote>;
    case 'hr':
      return <hr className="pg-hr" />;
    case 'cards':
      return <div className={`cds wide n${Math.min(b.items.length, 4)}`}>{b.items.map((c, i) => <Card c={c} key={i} />)}</div>;
    case 'btns':
      return (
        <div className="btn-row">
          {b.items.map((x, i) => {
            const f = fixHref(x.href);
            const studio = x.href && x.href.startsWith(DESIGN_STUDIO.slice(0, 28));
            const cls = studio ? 'btn red up' : i === 0 ? 'btn dark' : 'btn ghost';
            return (
              <a className={cls} key={i} href={f.href} {...(f.ext || studio ? { target: '_blank', rel: 'noopener' } : {})}>
                {plain(x.text)} {studio ? <Up /> : <Arrow />}
              </a>
            );
          })}
        </div>
      );
    case 'imgs': {
      const many = b.items.length > 1;
      return (
        <div className={many ? 'fig-row wide' : 'fig-one'}>
          {b.items.map((im, i) => {
            const f = im.href ? fixHref(im.href) : null;
            const pic = many
              ? <div className="fig-box"><Pic src={im.src} alt={im.alt} fill sizes="(max-width:700px) 100vw, 33vw" /></div>
              : <Pic src={im.src} alt={im.alt} width={im.w || 1000} height={im.h || 700} sizes="(max-width:880px) 100vw, 820px" style={{ maxWidth: Math.min(im.w || 820, 820) }} />;
            return f
              ? <a key={i} className="fig" href={f.href} {...(f.ext ? { target: '_blank', rel: 'noopener' } : {})}>{pic}</a>
              : <figure key={i} className="fig">{pic}</figure>;
          })}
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
        <div className="tbl wide">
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

export default function Blocks({ blocks, title }) {
  return group(blocks.filter((b) => !empty(b))).map((b, i) => <Block b={b.t === 'form' ? { ...b, title } : b} key={i} />);
}
