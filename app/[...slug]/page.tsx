import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import PageHero from '@/components/PageHero';
import Sections from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { PostCard, ProjectCard } from '@/components/Cards';
import { byPath, index, plain, posts, projects, record, fmtDate, withThumb } from '@/lib/content';
import type { ContentBlock, IndexItem, PageRecord } from '@/lib/types';

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return index().filter((i) => i.path !== '/').map((i) => ({ slug: i.path.split('/').filter(Boolean) }));
}

const PROJECTS_INTRO = 'The Resolute Elevator System can be a part of any low or mid-rise project. We also have a great team ready to help with your modernization.';
const BLOG_INTRO = 'The Resolute Elevator System – Modernization – Maintenance: Experience Quality, Experience Innovation, Experience Simplicity';

// Title + the blocks left over once a leading H1 has been lifted into the hero.
function split(rec: PageRecord | null, meta: IndexItem) {
  const blocks: ContentBlock[] = rec ? [...rec.blocks] : [];
  let title = plain(meta.title);
  const at = blocks.slice(0, 2).findIndex((b) => b.t === 'h' && b.l === 1);
  const lead = blocks[at];
  if (lead && lead.t === 'h' && plain(lead.h)) {
    title = plain(lead.h);
    blocks.splice(at, 1);
  }
  return { title, blocks };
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = byPath('/' + slug.join('/'));
  if (!meta) return {};
  const rec = record(meta.path);
  const { title, blocks } = split(rec, meta);
  const firstP = blocks.find((b) => b.t === 'p' && plain(b.h).length > 40);
  const description = (meta.excerpt && plain(meta.excerpt).replace(/\s*\[…\]\s*$/, '…')) || (firstP && firstP.t === 'p' && plain(firstP.h).slice(0, 180)) || undefined;
  const full = `${title} | Resolute Elevator`;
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
  const { title, blocks } = split(rec, meta);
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

  return (
    <PageShell>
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
              <div className="pcs">{list.map((p, i) => <PostCard p={p} i={i} key={p.path} />)}</div>
            ) : (
              <div className="pj-grid all">{list.map((p, i) => <ProjectCard p={p} i={i} key={p.path} />)}</div>
            )}
          </div>
        </section>
      ) : (
        <section className={`sec pg-sec kind-${meta.kind}`}>
          <div className="wrap">
            <Sections blocks={blocks} kind={meta.kind} title={title} />
          </div>
        </section>
      )}

      {more && more.length > 0 && (
        <section className="sec more-sec">
          <div className="wrap">
            <div className="head">
              <div>
                <Reveal className="label">{meta.kind === 'post' ? 'Keep reading' : 'More projects'}</Reveal>
                <Reveal as="h2" split className="h2 sm">{meta.kind === 'post' ? 'More from the Resolute blog' : 'Explore more of our projects'}</Reveal>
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
