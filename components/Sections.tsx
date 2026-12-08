import Blocks, { H } from './Blocks';
import { sectionize, prep } from '../lib/layout';
import type { ContentBlock, Kind, Section } from '../lib/types';

const MEDIA = ['img', 'gallery', 'embed', 'video'];

function Cta({ s, title, wrap = false }: { s: Section; title?: string; wrap?: boolean }) {
  return (
    <section className={`ps ps-cta${wrap ? ' wide' : ''}`} id={s.id}>
      <div className="ps-cta-in">
        <div className="ps-cta-t">
          {s.title && <H as="h2" className="ps-h" html={s.title.h} />}
          <Blocks blocks={s.body.filter((b) => b.t === 'p')} title={title} />
        </div>
        <Blocks blocks={s.body.filter((b) => b.t === 'btn')} title={title} />
      </div>
    </section>
  );
}

// Page body.
//  - Articles, and pages with no real sub-headings (careers, projects, forms): one centred
//    reading column, wide items (galleries, cards, forms) centred in a wider frame.
//  - Everything else: a stack of sections, heading on the left, content on the right.
export default function Sections({ blocks, kind, title }: { blocks: ContentBlock[]; kind: Kind; title?: string }) {
  if (kind === 'post') {
    return (
      <article className="pg rd">
        <Blocks blocks={prep(blocks)} title={title} />
      </article>
    );
  }
  const secs = sectionize(blocks);
  if (!secs.some((s) => s.title && !s.cta)) {
    return (
      <article className="pg rd">
        {secs.map((s, i) => (s.cta ? <Cta s={s} title={title} wrap key={i} /> : <Blocks blocks={s.body} title={title} key={i} />))}
      </article>
    );
  }
  return (
    <article className="pg secs">
      {secs.map((s, i) => {
        if (s.cta) return <Cta s={s} title={title} key={i} />;
        const media = !s.title && s.body.length > 0 && s.body.every((b) => MEDIA.includes(b.t));
        const cls = s.title ? '' : media ? (i === 0 ? ' ps-open ps-banner' : ' ps-media') : ' ps-open';
        return (
          <section className={`ps${cls}`} id={s.id} key={i}>
            {s.title && (
              <header className="ps-a">
                {s.eyebrow && <span className="ps-k">{s.eyebrow}</span>}
                <H as="h2" className="ps-h" html={s.title.h} />
              </header>
            )}
            <div className="ps-m flow">
              <Blocks blocks={s.body} title={title} />
            </div>
          </section>
        );
      })}
    </article>
  );
}
