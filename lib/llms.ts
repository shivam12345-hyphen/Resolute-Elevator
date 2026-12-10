// Plain-text summaries of the whole site for AI assistants and answer engines (https://llmstxt.org):
//   /llms.txt       a short guide with a link and one line for every page
//   /llms-full.txt  the readable text of every page in one file
// Both are generated from content/, so they stay in step with the site.
import { SITE_URL } from './site';
import { index, plain, record } from './content';
import { SEO_TITLES } from './seo';
import { ADDRESS, EMAIL, PHONE, DESIGN_STUDIO } from '../components/data';
import type { ContentBlock, IndexItem } from './types';

const abs = (p: string) => SITE_URL + p;
const EMPLOYMENT = 'https://darkturquoise-lion-454149.hostingersite.com/careers/';
const HIDDEN = new Set(['/careers', '/apply-at-resolute-elevator', '/drawings-2', '/drawings-traction', '/additional-drawings', '/design-your-cab']);

// Hand-written one-liners for the pages people ask about most; every other page uses its own summary.
const NOTES: Record<string, string> = {
  '/products': 'Overview of the three Resolute elevator systems.',
  '/products/resolute-elevator-system': 'The factory-built modular elevator: a welded steel hoistway with the complete elevator installed inside, delivered ready to set and started up in about a week.',
  '/products/res-traction-elevators': 'Resolute ALTUS: modular machine-room-less (MRL) traction system for higher travel, smoother and quieter operation and better energy efficiency.',
  '/products/res-hydraulic-elevators': 'Resolute CATALYST: modular machine-room-less (MRL) hydraulic system for low-rise projects, with no below-grade jack drilling.',
  '/products/elevator-modernization': 'Modernizing existing elevators: conveyance-only, cosmetic, or combined updates, with a brochure download.',
  '/products/elevator-service': 'Preventive maintenance, repairs and emergency service for hydraulic, traction and roped hydraulic elevators.',
  '/why-service': 'Why preventive elevator maintenance matters: safety, reliability, performance and code compliance.',
  '/about-us/service': 'Service calls: emergency service line and how to schedule service.',
  '/schedule-service': 'Request a routine or repair service visit.',
  '/faqs': 'Answers on codes, capacities, power, installation timing and getting a quote.',
  '/contact-us': 'Phone, email, address and a contact form.',
  '/schedule-a-factory-tour': 'Book a factory tour, an AIA Lunch & Learn or a consultation.',
  '/licenses-certificates': 'Elevator contractor licenses and industry certifications.',
  '/drawings-2/all-drawings': 'Project-specific drawings and specifications.',
  '/professionals': 'How Resolute works with architects, developers and owners, contractors, consultants and government.',
};

const GROUPS: [title: string, test: (i: IndexItem) => boolean][] = [
  ['Elevator systems', (i) => i.path.startsWith('/products/') && /system|traction|hydraulic/.test(i.path)],
  ['Modernization and service', (i) => ['/products/elevator-modernization', '/modernization', '/products/elevator-service', '/why-service', '/about-us/service', '/schedule-service', '/products'].includes(i.path)],
  ['Who we serve', (i) => i.path === '/professionals' || i.path.startsWith('/professionals/')],
  ['Company', (i) => ['/about-resolute-elevator', '/mission-and-purpose', '/our-values', '/leading-innovation', '/about-us/quality', '/about-us/safety', '/about-us/project-management', '/about-us/cost-savings', '/licenses-certificates'].includes(i.path)],
  ['Resources', (i) => i.kind === 'page' && ['/faqs', '/contact-us', '/schedule-a-factory-tour', '/industry-links', '/resolute-revit-family', '/drawings-2/all-drawings'].includes(i.path)],
  ['Projects', (i) => i.kind === 'project'],
  ['Articles', (i) => i.kind === 'post'],
];

const titleOf = (i: IndexItem) => SEO_TITLES[i.path] || clean(i.title) || i.path;
const clean = (t: string) => plain(t).replace(/\s*\[…\]\s*$/, '').replace(/\s+/g, ' ').trim();
const oneLine = (i: IndexItem) => {
  if (NOTES[i.path]) return NOTES[i.path];
  const e = clean(i.excerpt || '');
  return e && !/\bHome\b/.test(e) && e.length > 30 ? (e.length > 200 ? `${e.slice(0, 197).replace(/\s+\S*$/, '')}…` : e) : '';
};

const listed = () => index().filter((i) => !i.dupOf && !HIDDEN.has(i.path) && i.kind !== 'archive');

export function llmsTxt(): string {
  const all = listed();
  const out: string[] = [
    '# Resolute Elevator',
    '',
    '> Resolute Elevator is an elevator company in Burlington, North Carolina. It designs and builds factory-built modular elevator systems (the Resolute Elevator System, ALTUS traction and CATALYST hydraulic), and also provides elevator modernization, maintenance, repair and emergency service. The Resolute Design Studio creates project-specific drawings and specifications for architects and builders.',
    '',
    '## Key facts',
    '',
    `- Website: ${SITE_URL}`,
    `- Address: ${ADDRESS}`,
    `- Phone: ${PHONE} (also the emergency service line)`,
    `- Email: ${EMAIL}`,
    `- Design Studio (drawings and specs): ${DESIGN_STUDIO}`,
    '- Systems: Resolute Elevator System (complete elevator in a welded steel hoistway, installed in days), Resolute ALTUS (modular MRL traction), Resolute CATALYST (modular MRL hydraulic, low-rise)',
    '- Services: new installations, modernizations, preventive maintenance, repairs, emergency service',
    '',
  ];
  const used = new Set<string>();
  for (const [title, test] of GROUPS) {
    const items = all.filter((i) => !used.has(i.path) && test(i));
    if (!items.length) continue;
    out.push(`## ${title}`, '');
    for (const i of items) {
      used.add(i.path);
      const note = oneLine(i);
      out.push(`- [${titleOf(i)}](${abs(i.path)})${note ? `: ${note}` : ''}`);
    }
    out.push('');
  }
  out.push('## Careers', '', `- [Careers and job applications](${EMPLOYMENT}): open positions and the application form`, '');
  out.push('## Optional', '', `- [Full text of this site](${abs('/llms-full.txt')}): every page in one file`, `- [Sitemap](${abs('/sitemap.xml')})`, '');
  return out.join('\n');
}

const CTA = /schedule a consult|start designing|get your drawings|still have (questions|a quest)/i;
const PROCESS = /^(our process|we make working with us easy|0\d\.?)$/i;

function toText(blocks: ContentBlock[]): string {
  const out: string[] = [];
  let skip: 'cta' | 'process' | null = null;
  for (const b of blocks) {
    if (b.t === 'h') {
      const t = plain(b.h);
      if (/^(learn more|categories)$/i.test(t)) { skip = null; continue; }
      if (CTA.test(t)) { skip = 'cta'; continue; }
      if (PROCESS.test(t)) { skip = 'process'; continue; }
      if (skip === 'process' && PROCESS.test(t)) continue;
      skip = null;
      if (t) out.push(`${'#'.repeat(Math.min(6, (b.l || 2) + 1))} ${t}`);
      continue;
    }
    if (skip) continue;
    if (b.t === 'p') { const t = plain(b.h); if (t) out.push(t); }
    else if (b.t === 'q') out.push(`> ${plain(b.h)}`);
    else if (b.t === 'ul' || b.t === 'ol') {
      const items = b.items.map(plain).filter(Boolean);
      const linkMenu = b.items.length <= 6 && b.items.every((h) => /<a\b/i.test(h));
      if (items.length && !linkMenu) out.push(items.map((x) => `- ${x}`).join('\n'));
    } else if (b.t === 'card') { const t = [plain(b.title), plain(b.text)].filter(Boolean).join(': '); if (t && !/^(\+?\d|schedule tour|lunch)/i.test(t)) out.push(`- ${t}`); }
    else if (b.t === 'acc') for (const it of b.items) {
      out.push(`**${plain(it.q)}**`);
      out.push(it.a.map((x) => (x.t === 'p' ? plain(x.h) : x.t === 'ul' || x.t === 'ol' ? x.items.map((y) => `- ${plain(y)}`).join('\n') : '')).filter(Boolean).join('\n'));
    } else if (b.t === 'table') out.push(b.rows.map((r) => r.map((c) => plain(c.h)).join(' | ')).join('\n'));
  }
  return out.join('\n\n');
}

export function llmsFull(): string {
  const parts: string[] = ['# Resolute Elevator: full site text', '', `Source: ${SITE_URL}. Contact: ${PHONE}, ${EMAIL}, ${ADDRESS}.`, ''];
  for (const i of listed()) {
    const r = record(i.path);
    if (!r) continue;
    const body = toText(r.blocks.filter((b) => !(b.t === 'h' && b.l === 1 && plain(b.h) === plain(i.title))));
    if (!body.trim()) continue;
    parts.push('---', '', `## ${titleOf(i)}`, `URL: ${abs(i.path)}`, '', body, '');
  }
  return parts.join('\n');
}
