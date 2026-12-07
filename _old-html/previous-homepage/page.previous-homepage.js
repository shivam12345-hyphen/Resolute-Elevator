import Image from 'next/image';
import { preload } from 'react-dom';
import Reveal from '../components/Reveal';
import Nav from '../components/Nav';
import Carousel from '../components/Carousel';
import ScrollFX from '../components/ScrollFX';
import Modals from '../components/Modals';
import Footer from '../components/Footer';
import HeroVideo from '../components/HeroVideo';
import Personas from '../components/Personas';
import PointerFX from '../components/PointerFX';
import { Arrow, Up } from '../components/Icons';
import {
  HERO_VIDEO, HERO_POSTER, PHONE, PHONE_HREF, DESIGN_STUDIO, PROJECTS_URL, CONSULT_URL,
  marquee, about, services, why, projects, cta, blog, pros, footer, EMAIL,
} from '../components/data';
import { SITE_URL } from '../lib/site';


const n = (i) => String(i + 1).padStart(2, '0');

// Structured data for search engines: who the company is and where it is on the web.
const ORG = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Resolute Elevator',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  email: EMAIL,
  address: { '@type': 'PostalAddress', addressLocality: 'Burlington', addressRegion: 'NC', addressCountry: 'US' },
  sameAs: footer.social.map(([, href]) => href),
};

export default function Home() {
  // the hero poster is the LCP image: fetch it first
  preload(HERO_POSTER, { as: 'image', fetchPriority: 'high' });
  return (
    <main id="top" className="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG) }} />
      <ScrollFX />
      <PointerFX />
      <Modals />
      <Nav />

      {/* HERO */}
      <section className="hero" data-bg="dark">
        <div className="hero-bg" data-hero-bg>
          <HeroVideo src={HERO_VIDEO} poster={HERO_POSTER} />
        </div>
        <div className="hero-shade" />
        <div className="hero-in" data-hero>
          <div className="hero-top">
            <span className="badge fu"><i className="dot" />Welcome to Resolute Elevator</span>
          </div>
          <h1 aria-label="Innovative Elevator Solutions">
            <span className="ln" aria-hidden="true"><span className="w"><span style={{ '--i': 0 }}>Innovative</span></span></span>
            <span className="ln" aria-hidden="true">
              <span className="w"><span className="y" style={{ '--i': 1 }}>Elevator</span></span>
              <span className="w"><span style={{ '--i': 2 }}>Solutions</span></span>
            </span>
          </h1>
          <div className="hero-row">
            <p className="fu" style={{ '--d': '.1s' }}>
              The Factory-Built Resolute Elevator System installs in days not months.<br />
              We are industry leaders in new installations, modernizations, and elevator maintenance. Experience Quality, Innovation, and Simplicity
            </p>
            <div className="fu fu-t" style={{ '--d': '.2s' }}>
              <div className="cta-row">
                <a className="btn red up" href={DESIGN_STUDIO} target="_blank" rel="noopener">Resolute Design Studio <Up /></a>
                <a className="btn glass" href={PROJECTS_URL}>View Projects <Arrow /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marq" aria-hidden="true">
        <div className="marq-t">
          {[0, 1].map((k) => (
            <div className="marq-s" key={k}>{[...marquee, ...marquee].map((t, i) => <span key={i}>{t}</span>)}</div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section className="sec" id="about">
        <div className="wrap about">
          <Reveal className="about-img">
            <div className="par-i" data-par="0.08" style={{ '--par': 0.08 }}><Image src={about.img} alt={about.imgAlt} fill quality={90} sizes="(max-width:900px) 100vw, 40vw" /></div>
          </Reveal>
          <div className="about-txt">
            <Reveal className="label">About Us</Reveal>
            <Reveal as="h2" split className="h2 sm">{about.title}</Reveal>
            {about.paras.map((p, i) => <Reveal as="p" key={i} delay={i * 90}>{p}</Reveal>)}
            <div className="vals">
              {about.values.map((v, i) => (
                <Reveal className="val" key={v} delay={i * 90}><small>{n(i)}</small>{v}</Reveal>
              ))}
            </div>
            <Reveal className="about-cta">
              <a className="btn dark" href={CONSULT_URL}>Schedule Consultation <Arrow /></a>
              <a className="call" href={PHONE_HREF}><small>Call Us</small>{PHONE}</a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE — the four professions, wording from the nav and the site's own pages */}
      <section className="sec nopt pros-sec" id="pros">
        <div className="wrap">
          <div className="pros-head">
            <div>
              <Reveal className="label">{pros.label}</Reveal>
              <Reveal as="h2" split className="h2 sm">{pros.title}</Reveal>
            </div>
            <Reveal as="p" className="sub">{pros.text}</Reveal>
          </div>
          <Personas items={pros.items} />
          <Reveal className="pros-cta">
            <a className="btn red up" href={DESIGN_STUDIO} target="_blank" rel="noopener">Resolute Design Studio <Up /></a>
            <a className="btn dark" href={CONSULT_URL}>Schedule Consult <Arrow /></a>
          </Reveal>
        </div>
      </section>

      {/* PRODUCTS AND SERVICES — pins while scrolling and slides through every card */}
      <section className="hs" id="systems">
        <div className="hs-stick">
          <div className="wrap hs-head">
            <div>
              <Reveal className="label">Products and Services</Reveal>
              <Reveal as="h2" split className="h2">Faster. Easier. Better. <span className="soft">Built Resolute</span></Reveal>
            </div>
            <Reveal as="p" className="sub">Resolute Modular Elevator Systems are factory-built modular elevator systems engineered to make elevator delivery faster, easier, and better – built Resolute from the tower up.</Reveal>
          </div>
          <Carousel pin count={services.length}>
            {services.map((s, i) => (
              <a className="cc" href={s.href} key={s.t}>
                <div className="cc-img"><Image src={s.img} alt={s.t} fill quality={85} sizes="420px" /><span className="cc-n">{n(i)}</span></div>
                <div className="cc-b"><h3>{s.t}</h3><p>{s.d}</p><span className="link-arrow">View More <Arrow /></span></div>
              </a>
            ))}
          </Carousel>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="sec dark-sec" id="why" data-bg="dark">
        <div className="wrap why">
          <Reveal className="why-img">
            <div className="par-i" data-par="0.07" style={{ '--par': 0.07 }}><Image src={why.img} alt="Resolute Elevator crew at work" fill quality={85} sizes="(max-width:900px) 100vw, 45vw" /></div>
          </Reveal>
          <div>
            <Reveal className="label">{why.label}</Reveal>
            <Reveal as="h2" split className="h2">{why.title}</Reveal>
            <Reveal as="p" className="sub">{why.text}</Reveal>
            <div className="logos">
              {why.logos.map((l, i) => (
                <Reveal as="span" key={l.alt} delay={i * 80}><img src={l.src} alt={l.alt} loading="lazy" /></Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR PROJECTS */}
      <section className="sec" id="projects">
        <div className="wrap">
          <div className="head">
            <div>
              <Reveal className="label">Our projects</Reveal>
              <Reveal as="h2" split className="h2">Explore our diverse range of projects</Reveal>
              <Reveal as="p" className="sub">The Resolute Elevator System can be a part of any low or mid-rise project. We also have a great team ready to help with your modernization.</Reveal>
            </div>
            <Reveal><a className="btn ghost" href={PROJECTS_URL}>View all projects <Arrow /></a></Reveal>
          </div>
          <div className="pj-grid">
            {projects.map((p, i) => (
              <Reveal as="a" href={p.href} className="pj" key={p.t} delay={(i % 2) * 90}>
                <div className="par-i" data-par="0.05" style={{ '--par': 0.05 }}><Image src={p.img} alt={p.alt} fill quality={85} sizes="(max-width:900px) 100vw, 50vw" /></div>
                <div className="pj-b">
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                  <span className="more">View more <Arrow /></span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LET'S BUILD TOGETHER */}
      <section className="cta">
        <div className="wrap cta-in">
          <div className="cta-copy">
            <Reveal as="h2" split className="cta-h">{cta.title}</Reveal>
            <Reveal as="p" delay={120}>{cta.text}</Reveal>
            <Reveal delay={200}><a className="btn dark" href={CONSULT_URL}>Schedule Consult <Arrow /></a></Reveal>
          </div>
        </div>
        <Reveal className="cta-photo" delay={120}>
          <Image src={cta.img} alt="A Resolute Elevator tower being set by crane at sunset" fill sizes="(max-width:1000px) 100vw, 46vw" />
        </Reveal>
      </section>

      {/* NEWS & BLOG */}
      <section className="sec" id="journal">
        <div className="wrap">
          <Reveal className="label">News &amp; blog</Reveal>
          <Reveal as="h2" split className="h2">Articles &amp; blog posts</Reveal>
          <Reveal as="p" className="sub">{blog.text}</Reveal>
          <div className="posts">
            {blog.posts.map((p, i) => (
              <Reveal as="a" href={p.href} className="post" key={p.t} delay={i * 80}>
                <div className="post-img"><Image src={p.img} alt={p.t} fill quality={80} sizes="(max-width:900px) 100vw, 25vw" /></div>
                <h4>{p.t}</h4>
                <span className="link-arrow">Read more <Arrow /></span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
