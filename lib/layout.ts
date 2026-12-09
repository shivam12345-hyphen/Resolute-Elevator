// Turns the flat list of scraped blocks into tidy page sections.
// Nothing here changes any wording: it only decides how the same content is arranged.
import { plain } from './content';
import type { Block, ContentBlock, Section } from './types';

const NUM = /^\s*\d{1,2}\s*[.)]?\s*$/;
const MEDIA = new Set(['img', 'gallery', 'embed', 'video']);
type Heading = Extract<Block, { t: 'h' }>;
const lvl = (b: Heading) => b.l || 2;

// A paragraph that is really a short list written with <br> line breaks.
function brList(html: string): string[] | null {
  if (!/<br\s*\/?>/i.test(html || '')) return null;
  const parts = html.split(/<br\s*\/?>/i).map((s) => s.trim()).filter((s) => plain(s));
  if (parts.length < 3) return null;
  for (const s of parts) {
    const t = plain(s);
    if (t.length > 64 || /[.:!?]$/.test(t)) return null;
    if (/@|\b\d{3}[-. )]+\d{3}[-. ]+\d{4}\b|\b[A-Z]{2}\s+\d{5}\b|\d{3,}\s+\w+\s+(st|ave|dr|rd|blvd|ln)\b/i.test(t)) return null;
  }
  return parts;
}

// Pre-pass: "01." + card pairs become steps, <br> pseudo lists become real lists.
export function prep(blocks: ContentBlock[]): Block[] {
  const out: Block[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const nx = blocks[i + 1];
    if (b.t === 'h' && NUM.test(plain(b.h)) && nx && nx.t === 'card') {
      out.push({ t: 'step', n: plain(b.h).replace(/\D/g, '').padStart(2, '0'), card: nx });
      i++;
      continue;
    }
    if (b.t === 'p') {
      const items = brList(b.h);
      if (items) { out.push({ t: 'ul', items }); continue; }
    }
    out.push(b);
  }
  return out;
}

function isCta(body: Block[]) {
  const ts = body.map((b) => b.t);
  const p = ts.filter((t) => t === 'p').length;
  const btn = ts.filter((t) => t === 'btn').length;
  return btn >= 1 && p <= 2 && ts.every((t) => t === 'p' || t === 'btn');
}

const slug = (s: string) => plain(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Every heading of level 1-2 opens a section; a leading h3 does too.
// A short h3/h4 sitting right above an h2 becomes that section's small label.
export function sectionize(input: ContentBlock[]): Section[] {
  const blocks = prep(input);
  const secs: Section[] = [];
  let cur: Section = { title: null, eyebrow: null, body: [] };
  let pend: Heading | null = null;
  const flush = () => { if (cur.title || cur.body.length) secs.push(cur); };

  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const nx = blocks[i + 1];
    if (b.t === 'hr') continue;
    if (b.t === 'h') {
      if (lvl(b) >= 3 && nx && nx.t === 'h' && lvl(nx) <= 2 && plain(b.h).length <= 32) { pend = b; continue; }
      if (lvl(b) <= 2) {
        flush();
        cur = { title: b, eyebrow: pend ? plain(pend.h) : null, body: [] };
        pend = null;
        continue;
      }
      if (!cur.title && !cur.body.length) { cur.title = b; continue; }
      // a heading right after a row of pictures / cards opens its own section
      if (!cur.title && cur.body.every((x) => MEDIA.has(x.t) || x.t === 'card')) {
        flush();
        cur = { title: b, eyebrow: null, body: [] };
        continue;
      }
    }
    if (pend) { cur.body.push(pend); pend = null; }
    cur.body.push(b);
  }
  if (pend) cur.body.push(pend);
  flush();

  // split trailing pictures off a call-to-action so the CTA stands on its own
  const out: Section[] = [];
  for (const s of secs) {
    if (s.title) {
      const isShow = (b: Block) => MEDIA.has(b.t) || b.t === 'card';
      const j = s.body.findIndex(isShow);
      if (j > 0 && isCta(s.body.slice(0, j))) {
        let e = j;
        while (e < s.body.length && isShow(s.body[e])) e++;
        out.push({ ...s, body: s.body.slice(0, j), cta: true });
        out.push({ title: null, eyebrow: null, body: s.body.slice(j, e) });
        const rest = s.body.slice(e);
        const h0 = rest[0];
        if (h0 && h0.t === 'h' && lvl(h0) >= 3) out.push({ title: h0, eyebrow: null, body: rest.slice(1) });
        else if (rest.length) out.push({ title: null, eyebrow: null, body: rest });
        continue;
      }
      const k = s.body.findIndex((b) => MEDIA.has(b.t));
      if (k > 0 && s.body.slice(k).every((b) => MEDIA.has(b.t)) && isCta(s.body.slice(0, k))) {
        out.push({ ...s, body: s.body.slice(0, k), cta: true });
        out.push({ title: null, eyebrow: null, body: s.body.slice(k) });
        continue;
      }
      if (isCta(s.body)) { out.push({ ...s, cta: true }); continue; }
    }
    out.push(s);
  }

  // in-page anchors (#faq-1 …) point at the section whose title they name
  const ids = new Map<number, string>();
  for (const b of input) {
    if (b.t !== 'ul') continue;
    for (const it of b.items) {
      const m = it.match(/<a\b[^>]*href\s*=\s*"#([^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
      if (!m) continue;
      const want = plain(m[2]).toLowerCase();
      const at = out.findIndex((s) => s.title && plain(s.title.h).toLowerCase() === want);
      if (at >= 0) ids.set(at, m[1]);
    }
  }
  const seen = new Set<string>();
  out.forEach((s, i) => {
    if (!s.title) return;
    let id = ids.get(i) || slug(s.title.h) || `s${i}`;
    while (seen.has(id)) id += '-2';
    seen.add(id);
    s.id = id;
  });
  return out;
}
