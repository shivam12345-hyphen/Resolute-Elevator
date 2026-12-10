import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import PageHero from '@/components/PageHero';
import Sections from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { PostCard, ProjectCard } from '@/components/Cards';
import { byPath, index, plain, posts, projects, record, fmtDate, withThumb } from '@/lib/content';
import { ld, pageGraph, SEO_DESCRIPTIONS, SEO_TITLES } from '@/lib/seo';
import type { ContentBlock, IndexItem, PageRecord } from '@/lib/types';

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return index().filter((i) => i.path !== '/').map((i) => ({ slug: i.path.split('/').filter(Boolean) }));
}

const PROJECTS_INTRO = 'The Resolute Elevator System can be a part of any low or mid-rise project. We also have a great team ready to help with your modernization.';
const BLOG_INTRO = 'The Resolute Elevator System – Modernization – Maintenance: Experience Quality, Experience Innovation, Experience Simplicity';

// The site nav already covers these: a short heading right under the title followed by a list that is only links.
function dropLinkList(blocks: ContentBlock[]) {
  for (let i = 0; i < Math.min(blocks.length - 1, 3); i++) {
    const h = blocks[i];
    const u = blocks[i + 1];
    if (h.t === 'h' && (h.l || 2) <= 2 && u.t === 'ul' && u.items.length > 0
      && u.items.every((it) => /^\s*<a\b[^>]*href="(?!#)[^"]*"[^>]*>[\s\S]*<\/a>\s*$/i.test(it))
      && blocks.length - i - 2 >= 3) {
      blocks.splice(i, 2);
      return;
    }
  }
}

// The repeated "Get your drawings… / Start designing…" panel (text, button, Schedule Tour / Lunch & Learn / phone cards)
// that opens most pages: the closing call-to-action and the nav already cover it.
function dropTopCta(blocks: ContentBlock[]) {
  for (let i = 0; i < Math.min(blocks.length, 6); i++) {
    const h = blocks[i];
    if (h.t !== 'h' || !/schedule a consult|get your drawings|start designing/i.test(plain(h.h))) continue;
    let e = i + 1;
    const part = (b: ContentBlock) => ['p', 'btn', 'card'].includes(b.t) || (b.t === 'ul' && b.items.every((it) => /<a\b/i.test(it)));
    while (e < blocks.length && part(blocks[e])) e++;
    if (blocks.slice(i + 1, e).some((b) => b.t === 'btn' || b.t === 'card' || b.t === 'ul') && blocks.length - e >= 3) blocks.splice(i, e - i);
    return;
  }
}

// The live site shows a sidebar on most pages: a card of links (Our Products / We Believe / Learn More /
// Categories) and a call-to-action card (Start Designing... / Still Have Questions?). They arrive at the top of
// the page content; lift them out so they can be laid out as a sidebar.
const ASIDE_CTA = /schedule a consult|get your drawings|start designing|still have|you still have a quest/i;
function takeAside(blocks: ContentBlock[]): ContentBlock[] | null {
  const limit = Math.min(blocks.length - 3, 4);
  for (let m = 0; m < limit; m++) {
    const h = blocks[m], u = blocks[m + 1], c = blocks[m + 2];
    if (h.t !== 'h' || h.l !== 2 || u.t !== 'ul' || c.t !== 'h' || !ASIDE_CTA.test(plain(c.h))) continue;
    let e = m + 3;
    const part = (b: ContentBlock) => ['p', 'btn', 'card'].includes(b.t) || (b.t === 'ul' && b.items.every((it) => /<a\b/i.test(it)));
    while (e < blocks.length && part(blocks[e])) e++;
    if (!blocks.slice(m + 3, e).some((b) => b.t === 'btn' || b.t === 'card' || b.t === 'ul') || blocks.length - e < 3) return null;
    return blocks.splice(m, e - m);
  }
  return null;
}

// image + heading + blurb + "View More" repeated down a page becomes a row of cards, so the pictures stay a sensible size.
function cardify(blocks: ContentBlock[]) {
  for (let i = 0; i < blocks.length - 3; i++) {
    const [im, h, p, more] = [blocks[i], blocks[i + 1], blocks[i + 2], blocks[i + 3]];
    if (im.t === 'img' && im.href && h.t === 'h' && p.t === 'p' && more.t === 'p' && /view more/i.test(plain(more.h))) {
      blocks.splice(i, 4, { t: 'card', img: im.src, alt: im.alt || '', title: h.h, text: p.h, href: im.href });
    }
  }
}

// Headings keep their look (b.l) but their HTML level (b.sl) never skips one, so the outline stays valid: h1 title, then h2, h3, ...
function fixOutline(blocks: ContentBlock[]) {
  let prev = 1;
  for (const b of blocks) {
    if (b.t === 'card') { b.hl = Math.min(3, prev + 1); prev = Math.max(prev, b.hl); continue; }
    if (b.t !== 'h') continue;
    b.sl = Math.min(Math.max(b.l || 2, 2), prev + 1);
    prev = b.sl;
  }
}

// Title + the blocks left over once a leading H1 has been lifted into the hero.
function split(rec: PageRecord | null, meta: IndexItem) {
  const blocks: ContentBlock[] = rec ? [...rec.blocks] : [];
  if (meta.kind === 'page') cardify(blocks);
  const aside = meta.kind === 'page' ? takeAside(blocks) : null;
  if (meta.kind === 'page' && !aside) { dropLinkList(blocks); dropTopCta(blocks); }
  let title = plain(meta.title);
  const at = blocks.slice(0, 2).findIndex((b) => b.t === 'h' && b.l === 1);
  const lead = blocks[at];
  if (lead && lead.t === 'h' && plain(lead.h)) {
    title = plain(lead.h);
    blocks.splice(at, 1);
  }
  fixOutline(blocks);
  if (aside) fixOutline(aside);
  return { title, blocks, aside };
}

function crumbsFor(meta: IndexItem): [string, string][] {
  if (meta.kind === 'post') return [['Blog', '/blog']];
  const segs = meta.path.split('/').filter(Boolean);
  if (segs.length > 1) {
    const parent = byPath('/' + segs.slice(0, -1).join('/'));
    if (parent) return [[plain(parent.title), parent.path]];
    if (meta.kind === 'project') return [['Projects', '/projects']];
  }
  return [];
}

// A search-result description: the page's own summary when it is clean, otherwise its first real paragraph,
// cut at a word or sentence end so it fits in about 155 characters.
const clipText = (t: string, max = 155) => {
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  return stop > 80 ? cut.slice(0, stop + 1) : `${cut.replace(/\s+\S*$/, '')}…`;
};
const FILLER = /^(our professional crew|are you ready|we look forward|click |contact us|schedule |download )/i;
function describe(meta: IndexItem, blocks: ContentBlock[]) {
  if (SEO_DESCRIPTIONS[meta.path]) return SEO_DESCRIPTIONS[meta.path];
  const ex = plain(meta.excerpt || '').replace(/\s*\[…\]\s*$/, '');
  const messy = !ex || /…$|\bHome\b/.test(ex) || ex.length < 50;
  let text = messy ? '' : ex;
  // too short for a search result: carry on with the following paragraphs until it is a useful length
  for (const b of blocks) {
    if (text.length >= 110) break;
    if (b.t !== 'p') continue;
    const t = plain(b.h);
    if (t.length < 40 || FILLER.test(t) || text.includes(t.slice(0, 40))) continue;
    text = text ? `${text} ${t}` : t;
  }
  return text ? clipText(text) : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = byPath('/' + slug.join('/'));
  if (!meta) return {};
  const rec = record(meta.path);
  const { title, blocks } = split(rec, meta);
  const description = describe(meta, blocks);
  const seoTitle = SEO_TITLES[meta.path] || (meta.kind === 'post' && plain(meta.title) ? plain(meta.title) : title);
  // brand suffix only when it is not already in the title and the whole thing fits in about 60 characters
  const BRAND = 'Resolute Elevator';
  const clip = (t: string) => (t.length <= 60 ? t : `${t.slice(0, 59).replace(/\s+\S*$/, '')}…`);
  const full = /resolute elevator/i.test(seoTitle) || `${seoTitle} | ${BRAND}`.length > 60 ? clip(seoTitle) : `${seoTitle} | ${BRAND}`;
  const image = meta.img ? { url: meta.img } : { url: '/og.png', width: 1200, height: 630 };
  const post = meta.kind === 'post';
  const when = post && meta.date ? new Date(meta.date) : null;
  return {
    title: full,
    description,
    alternates: { canonical: meta.dupOf ?? meta.path },
    openGraph: {
      type: post ? 'article' : 'website',
      siteName: 'Resolute Elevator',
      locale: 'en_US',
      url: meta.path,
      title: full,
      description,
      images: [image],
      ...(when && !Number.isNaN(when.getTime()) ? { publishedTime: when.toISOString() } : {}),
    },
    twitter: { card: 'summary_large_image', title: full, description, images: [image.url] },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const path = '/' + slug.join('/');
  const meta = byPath(path);
  if (!meta) notFound();

  const isBlog = path === '/blog';
  const isProjects = path === '/projects';
  const rec = record(path);
  const { title, blocks, aside } = split(rec, meta);
  const crumbs = crumbsFor(meta);

  const list = isBlog ? withThumb(posts()) : isProjects ? withThumb(projects()) : null;

  // a few more of the same kind at the bottom of a post / project
  let more: IndexItem[] | null = null;
  if (meta.kind === 'post' || meta.kind === 'project') {
    const all = withThumb(meta.kind === 'post' ? posts() : projects());
    const at = all.findIndex((x) => x.path === path);
    const n = meta.kind === 'post' ? 3 : 2;
    more = Array.from({ length: n }, (_, k) => all[(at + 1 + k) % all.length]).filter((x) => x.path !== path);
  }

  const jsonLd = pageGraph(meta, { title, description: describe(meta, blocks), crumbs, blocks });

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(jsonLd) }} />
      <PageHero
        title={isProjects ? 'Our Projects' : title}
        kicker={meta.kind === 'post' ? 'Blog' : meta.kind === 'project' ? 'Project' : undefined}
        meta={meta.kind === 'post' ? fmtDate(meta.date) : undefined}
        img={list ? undefined : meta.img}
        crumbs={isBlog || isProjects ? [] : crumbs}
      />

      {list ? (
        <section className="sec list-sec">
          <div className="wrap">
            <Reveal as="p" className="sub lead-sub">{isBlog ? BLOG_INTRO : PROJECTS_INTRO}</Reveal>
            {isBlog ? (
              <div className="pcs">{list.map((p, i) => <PostCard p={p} i={i} h="h2" key={p.path} />)}</div>
            ) : (
              <div className="pj-grid all">{list.map((p, i) => <ProjectCard p={p} i={i} h="h2" key={p.path} />)}</div>
            )}
          </div>
        </section>
      ) : (
        <section className={`sec pg-sec kind-${meta.kind}`}>
          <div className="wrap">
            <Sections blocks={blocks} kind={meta.kind} title={title} aside={aside} serviceCta={path === '/about-us/service'} />
          </div>
        </section>
      )}

      {more && more.length > 0 && (
        <section className="sec more-sec">
          <div className="wrap">
            <div className="head">
              <div>
                <Reveal className="label">{meta.kind === 'post' ? 'Keep reading' : 'More projects'}</Reveal>
                <Reveal as="h2" split className="h2 sm hr" delay={100}>{meta.kind === 'post' ? 'More from the Resolute blog' : 'Explore more of our projects'}</Reveal>
              </div>
              <Reveal><a className="btn ghost" href={meta.kind === 'post' ? '/blog' : '/projects'}>{meta.kind === 'post' ? 'All articles' : 'All projects'}</a></Reveal>
            </div>
            {meta.kind === 'post'
              ? <div className="pcs">{more.map((p, i) => <PostCard p={p} i={i} key={p.path} />)}</div>
              : <div className="pj-grid all">{more.map((p, i) => <ProjectCard p={p} i={i} key={p.path} />)}</div>}
          </div>
        </section>
      )}
    </PageShell>
  );
}
