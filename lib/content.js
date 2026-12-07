import fs from 'node:fs';
import path from 'node:path';
import aliases from './aliases.json';
import { rewriteMedia } from './site';

const ROOT = path.join(process.cwd(), 'content');
const BASE = 'https://darkturquoise-lion-454149.hostingersite.com';
const LIVE = 'https://resoluteelevator.com';
const read = (f) => JSON.parse(rewriteMedia(fs.readFileSync(f, 'utf8')));

export const index = () => read(path.join(ROOT, 'index.json'));
export const keyOf = (p) => p.replace(/^\//, '').replace(/\//g, '__');
export const byPath = (p) => index().find((i) => i.path === p) || null;
export const record = (p) => {
  try { return read(path.join(ROOT, 'pages', `${keyOf(p)}.json`)); } catch (e) { return null; }
};
export const ofKind = (k) => index().filter((i) => i.kind === k);
export const posts = () => ofKind('post').sort((a, b) => (b.date || '').localeCompare(a.date || ''));
export const projects = () => ofKind('project');

// Links that were broken on the original site, mapped to the page they obviously meant.
export const ALIASES = aliases;

const HOSTS = /^https?:\/\/(?:darkturquoise-lion-454149\.hostingersite\.com|(?:www\.)?resoluteelevator\.com)(?=[/?#]|$)/i;
let known;
const isKnown = (p) => (known ||= new Set(index().map((i) => i.path))).has(p);

// Leftover template links on the original /products page point at a demo theme.
const DEMO = {
  'services/building-construction': '/products/resolute-elevator-system',
  'services/architecture-design': '/products/elevator-modernization',
  'services/building-renovation': '/products/elevator-service',
  'contact-us': '/contact-us',
};

export function fixHref(h, text = '') {
  let s = (h || '').trim();
  if (!s) return { href: '', ext: false };
  if (/^(mailto:|tel:|#)/i.test(s)) return { href: s, ext: false };
  const demo = s.match(/^https?:\/\/demo\.awaikenthemes\.com\/builtup\/(.*?)\/?$/i);
  if (demo) {
    s = /culture/i.test(text) ? '/about-resolute-elevator' : DEMO[demo[1]] || '/';
  }
  if (HOSTS.test(s)) s = s.replace(HOSTS, '') || '/';
  if (s.startsWith('/')) {
    if (s.startsWith('/wp-content')) return { href: rewriteMedia(BASE + s), ext: true };
    const m = s.match(/^([^?#]*)(.*)$/);
    let p = m[1].replace(/\/+$/, '') || '/';
    p = ALIASES[p] || p;
    if (p !== '/' && !isKnown(p)) return { href: LIVE + p, ext: true };
    return { href: p + m[2], ext: false };
  }
  return { href: s, ext: true };
}

// Rewrites every link inside a piece of scraped inline HTML.
export function fixHtml(html = '') {
  return html
    .replace(/<i>\s*<\/i>/gi, '')
    .replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (m, attrs, inner) => {
      const hm = attrs.match(/href\s*=\s*"([^"]*)"/i);
      if (!hm) return m;
      if (/chatgpt\.com/i.test(hm[1])) return inner;
      const text = inner.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
      const f = fixHref(hm[1], text);
      const rest = attrs.replace(/\s*(href|target|rel)\s*=\s*"[^"]*"/gi, '');
      return `<a${rest} href="${f.href}"${f.ext ? ' target="_blank" rel="noopener"' : ''}>${inner.trim()}</a>`;
    });
}

const ENT = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#039;': "'", '&#8217;': '’', '&#8211;': '–', '&#8212;': '—', '&nbsp;': ' ', '&#8220;': '“', '&#8221;': '”', '&#8482;': '™' };
export const plain = (h = '') =>
  h.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '').replace(/&#?\w+;/g, (e) => ENT[e] || e).replace(/\s+/g, ' ').trim();

export const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : '';

// next/image can optimise these: the media library on the WordPress host, or its copy under /media.
export const isHost = (src) => {
  if (typeof src === 'string' && src.startsWith('/media/')) return true;
  try { return new URL(src).hostname === 'darkturquoise-lion-454149.hostingersite.com'; } catch (e) { return false; }
};

// Listing thumbnail: the featured image, else the first picture inside the page itself.
export function withThumb(list) {
  return list.map((m) => {
    if (m.img) return m;
    const r = record(m.path);
    const b = r && r.blocks.find((x) => x.t === 'img' || (x.t === 'card' && x.img) || (x.t === 'gallery' && x.imgs && x.imgs.length));
    const img = b ? (b.t === 'img' ? b.src : b.t === 'card' ? b.img : b.imgs[0].src) : '';
    return { ...m, img };
  });
}
