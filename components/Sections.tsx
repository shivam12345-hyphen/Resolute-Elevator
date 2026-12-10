import Blocks, { H } from './Blocks';
import SmartLink from './SmartLink';
import { PHONE, PHONE_HREF } from './data';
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

function Body({ list, titled, title }: { list: Section[]; titled: boolean; title?: string }) {
  if (!titled) {
    return <>{list.map((s, i) => (s.cta ? <Cta s={s} title={title} wrap key={i} /> : <Blocks blocks={s.body} title={title} key={i} />))}</>;
  }
  return (
    <>
      {list.map((s, i) => {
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
    </>
  );
}

// Page body.
//  - Articles: one reading column.
//  - Pages with a sidebar (as on the original site): links card + call-to-action card on the left, the page on
//    the right, and the "how it works" steps and closing call-to-action full width underneath.
//  - Everything else: a stack of sections, everything on one left edge.
// Service Calls page: the sidebar call-to-action is two buttons, a direct line for emergencies and the service request form.
function ServiceCta() {
  return (
    <div className="pa-cta pa-svc">
      <a className="btn red svc-em" href={PHONE_HREF}>
        <span>Emergency Service</span>
        <small>{PHONE}</small>
      </a>
      <SmartLink className="btn svc-sch" href="/schedule-service/">Schedule Service</SmartLink>
    </div>
  );
}

export default function Sections({ blocks, kind, title, aside, serviceCta = false }: { blocks: ContentBlock[]; kind: Kind; title?: string; aside?: ContentBlock[] | null; serviceCta?: boolean }) {
  if (kind === 'post') {
    return (
      <article className="pg rd">
        <Blocks blocks={prep(blocks)} title={title} />
      </article>
    );
  }
  const secs = sectionize(blocks);
  const titled = secs.some((s) => s.title && !s.cta);
  const mode = titled ? 'secs' : 'rd';

  if (aside && aside.length > 2) {
    const at = secs.findIndex((s, i) => i > 0 && (s.cta || s.body.some((b) => b.t === 'step')));
    const head = at < 0 ? secs : secs.slice(0, at);
    const tail = at < 0 ? [] : secs.slice(at);
    return (
      <div className="pg-page">
        <div className="pg-wrap">
          <aside className="pg-aside" aria-label="Related links">
            {serviceCta && <ServiceCta />}
            <div className="pa-menu"><Blocks blocks={aside.slice(0, 2)} title={title} /></div>
            {!serviceCta && <div className="pa-cta"><Blocks blocks={aside.slice(2)} title={title} /></div>}
          </aside>
          <article className={`pg ${mode} pg-main`}>
            <Body list={head} titled={titled} title={title} />
          </article>
        </div>
        {tail.length > 0 && (
          <div className={`pg ${mode} pg-tail`}>
            <Body list={tail} titled={titled} title={title} />
          </div>
        )}
      </div>
    );
  }

  return (
    <article className={`pg ${mode}`}>
      <Body list={secs} titled={titled} title={title} />
    </article>
  );
}
