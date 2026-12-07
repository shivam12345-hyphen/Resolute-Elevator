import Image from 'next/image';
import { preload } from 'react-dom';
import Reveal from '../components/Reveal';
import Nav from '../components/Nav';
import ScrollFX from '../components/ScrollFX';
import Modals from '../components/Modals';
import Footer from '../components/Footer';
import HeroVideo from '../components/HeroVideo';
import StatementFill from '../components/StatementFill';
import ServicesPanel from '../components/ServicesPanel';
import ProsSteps from '../components/ProsSteps';
import ProjectsViewer from '../components/ProjectsViewer';
import PointerFX from '../components/PointerFX';
import { Arrow, Up } from '../components/Icons';
import {
  HERO_VIDEO, HERO_POSTER, PHONE, PHONE_HREF, DESIGN_STUDIO, PROJECTS_URL, CONSULT_URL,
  marquee, about, beliefs, services, why, projects, cta, blog, pros, footer, EMAIL,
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

      {/* ABOUT: the first paragraph as a statement that fills in while scrolling, photo left, the rest beside it */}
      <section className="sec hx-about" id="about">
        <div className="wrap">
          <div className="hx-top">
            <Reveal className="lab">(About Us)</Reveal>
            <StatementFill text={about.paras[0]} />
          </div>
          <div className="hx-grid">
            <Reveal className="hx-photo">
              <div className="hx-frame">
                <div className="par-i" data-par="0.08" style={{ '--par': 0.08 }}><Image src={about.img} alt={about.imgAlt} fill quality={90} sizes="(max-width:900px) 100vw, 40vw" /></div>
              </div>
              <div className="hx-cap"><span>Resolute Elevator</span><span>Experience Quality, Experience Innovation, Experience Simplicity</span></div>
            </Reveal>
            <div className="hx-side">
              <Reveal as="p" className="hx-lead">{about.paras[1]}</Reveal>
              <Reveal as="p" className="hx-lead soft" delay={80}>{about.paras[2]}</Reveal>
              <Reveal className="hx-btns" delay={140}>
                <a className="btn dark" href={CONSULT_URL}>Schedule Consultation <Arrow /></a>
                <a className="call" href={PHONE_HREF}><small>Call Us</small>{PHONE}</a>
              </Reveal>
              <div className="facts">
                {beliefs.map((f, i) => (
                  <Reveal className="fact" key={f.t} delay={i * 90}>
                    <span className="fact-n">{n(i)}</span>
                    <div><b>{f.t}</b><p>{f.d}</p></div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS AND SERVICES: picture + list */}
      <section className="hx-card light" id="systems">
        <div className="wrap">
          <div className="hx-head">
            <div>
              <Reveal className="lab">(Products and Services)</Reveal>
              <Reveal as="h2" split className="hx-h2">Faster. Easier. Better. <span className="soft">Built Resolute</span></Reveal>
            </div>
            <Reveal as="p" className="hx-sub">Resolute Modular Elevator Systems are factory-built modular elevator systems engineered to make elevator delivery faster, easier, and better – built Resolute from the tower up.</Reveal>
          </div>
          <Reveal><ServicesPanel items={services} /></Reveal>
        </div>
      </section>

      {/* WHO WE SERVE: numbered steps, dark card */}
      <section className="hx-card dark" id="pros" data-bg="dark">
        <div className="wrap">
          <div className="hx-head">
            <div>
              <Reveal className="lab y">({pros.label})</Reveal>
              <Reveal as="h2" split className="hx-h2">{pros.title}</Reveal>
            </div>
            <Reveal as="p" className="hx-sub">{pros.text}</Reveal>
          </div>
          <Reveal><ProsSteps items={pros.items} /></Reveal>
          <Reveal className="hx-btns">
            <a className="btn red up" href={DESIGN_STUDIO} target="_blank" rel="noopener">Resolute Design Studio <Up /></a>
            <a className="btn glass" href={CONSULT_URL}>Schedule Consult <Arrow /></a>
          </Reveal>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="sec hx-why" id="why">
        <div className="wrap">
          <div className="hx-head">
            <div>
              <Reveal className="lab">({why.label})</Reveal>
              <Reveal as="h2" split className="hx-h2">{why.title}</Reveal>
            </div>
          </div>
          <div className="hx-wcard">
            <Reveal className="hx-wimg">
              <div className="par-i" data-par="0.07" style={{ '--par': 0.07 }}><Image src={why.img} alt="Resolute Elevator crew at work" fill quality={85} sizes="(max-width:900px) 100vw, 45vw" /></div>
            </Reveal>
            <div className="hx-wtxt">
              <Reveal as="p" className="hx-lead">{why.text}</Reveal>
              <div className="logos">
                {why.logos.map((l, i) => (
                  <Reveal as="span" key={l.alt} delay={i * 80}><img src={l.src} alt={l.alt} loading="lazy" /></Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR PROJECTS: one at a time, dark card */}
      <section className="hx-card dark" id="projects" data-bg="dark">
        <div className="wrap">
          <div className="hx-head">
            <div>
              <Reveal className="lab y">(Our projects)</Reveal>
              <Reveal as="h2" split className="hx-h2">Explore our diverse range of projects</Reveal>
            </div>
            <div className="hx-side-p">
              <Reveal as="p" className="hx-sub">The Resolute Elevator System can be a part of any low or mid-rise project. We also have a great team ready to help with your modernization.</Reveal>
              <Reveal delay={80}><a className="btn glass" href={PROJECTS_URL}>View all projects <Arrow /></a></Reveal>
            </div>
          </div>
          <Reveal><ProjectsViewer items={projects} /></Reveal>
        </div>
      </section>

      {/* LET'S BUILD TOGETHER: full-bleed picture card */}
      <section className="hx-cta" id="contact-cta" data-bg="dark">
        <div className="hx-cta-bg"><Image src={cta.img} alt="A Resolute Elevator tower being set by crane at sunset" fill sizes="100vw" quality={80} /></div>
        <div className="wrap hx-cta-in">
          <Reveal className="lab y">(Get started)</Reveal>
          <Reveal as="h2" split className="hx-cta-h">{cta.title}</Reveal>
          <Reveal as="p" delay={120}>{cta.text}</Reveal>
          <Reveal className="hx-btns" delay={200}>
            <a className="btn y" href={CONSULT_URL}>Schedule Consult <Arrow /></a>
            <a className="btn glass" href={PHONE_HREF}>{PHONE}</a>
          </Reveal>
        </div>
      </section>

      {/* NEWS & BLOG */}
      <section className="sec hx-notes" id="journal">
        <div className="wrap">
          <div className="hx-head">
            <div>
              <Reveal className="lab">(News &amp; blog)</Reveal>
              <Reveal as="h2" split className="hx-h2">Articles &amp; blog posts</Reveal>
            </div>
            <Reveal as="p" className="hx-sub">{blog.text}</Reveal>
          </div>
          <div className="hx-posts">
            {blog.posts.map((p, i) => (
              <Reveal as="a" href={p.href} className="hx-post" key={p.t} delay={i * 80}>
                <div className="hx-pimg"><Image src={p.img} alt={p.t} fill quality={80} sizes="(max-width:700px) 100vw,(max-width:1100px) 50vw, 25vw" /></div>
                <h4>{p.t}</h4>
                <span className="ul-link">Read more <Arrow /></span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
