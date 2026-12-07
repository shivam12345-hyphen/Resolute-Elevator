import Pic from './Pic';
import { footer } from './data';

// Short hero for inner pages: featured photo (or a hoistway-line pattern) + breadcrumbs + title.
export default function PageHero({ title, kicker, meta, img, crumbs = [] }) {
  // split on spaces, and after a slash so long compounds like "Licenses/Certificates" can wrap
  const words = title.split(/\s+/).filter(Boolean).flatMap((w) => w.split(/(?<=\/)(?=.)/));
  const size = title.length > 70 ? 'xl' : title.length > 36 ? 'lg' : '';
  const step = words.length > 8 ? 0.35 : words.length > 4 ? 0.7 : 1;
  return (
    <section className={`ph ${img ? 'has-img' : 'no-img'}`} data-bg="dark">
      {img ? (
        <div className="ph-bg" data-hero-bg><Pic src={img} alt="" fill priority quality={85} sizes="100vw" /></div>
      ) : (
        <div className="ph-art" aria-hidden="true">
          <div className="ph-photo"><Pic src={footer.bg} alt="" fill sizes="100vw" quality={60} /></div>
        </div>
      )}
      <div className="ph-shade" />
      <div className="ph-in" data-hero>
        <nav className="crumbs fu" aria-label="Breadcrumb">
          <a href="/">Home</a>
          {crumbs.map(([l, h]) => <span key={l}><i>/</i><a href={h}>{l}</a></span>)}
        </nav>
        {(kicker || meta) && (
          <div className="ph-k fu" style={{ '--d': '.05s' }}>
            {kicker && <span className="badge"><i className="dot" />{kicker}</span>}
            {meta && <time className="ph-meta">{meta}</time>}
          </div>
        )}
        <h1 className={size} aria-label={title}>
          {words.map((w, i) => (
            <span className="w" key={i} aria-hidden="true" style={w.endsWith('/') ? { marginRight: 0 } : undefined}><span style={{ '--i': +(i * step).toFixed(2) }}>{w}</span></span>
          ))}
        </h1>
      </div>
    </section>
  );
}
