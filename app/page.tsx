import Image from 'next/image';
import { preload } from 'react-dom';
import HeroVideo from '@/components/HeroVideo';
import './v3.css';
import Reveal from '@/components/v3/Reveal';
import WordReveal from '@/components/Reveal';
import Nav from '@/components/Nav';
import HeroCard from '@/components/v3/HeroCard';
import Carousel from '@/components/v3/Carousel';
import Picker from '@/components/v3/Picker';
import ContactForm from '@/components/v3/ContactForm';
import Footer from '@/components/Footer';
import Modals from '@/components/Modals';
import { footer as siteFooter, DESIGN_STUDIO, PROJECTS_URL, CONSULT_URL } from '@/components/data';
import { SITE_URL } from '@/lib/site';
import type { CSSVars } from '@/lib/types';
import {
  UP, PHONE, EMAIL, ADDRESS, LOGO_WHITE, ticker, services, stats, steps, deliverables,
  projects, audiences, faqs, posts, badges, certs,
} from '@/components/v3/data';
import SmartLink from '@/components/SmartLink';

const n = (i: number) => String(i + 1).padStart(2, '0');

// the drone film behind the hero; its first frame is the poster, so the hand-off is invisible
const HERO_VIDEO = '/video/resolute-website.mp4';
const HERO_POSTER = '/video/resolute-website-poster.jpg';

// Structured data for search engines: who the company is and where it is on the web.
const ORG = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Resolute Elevator',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  email: EMAIL,
  address: { '@type': 'PostalAddress', addressLocality: 'Burlington', addressRegion: 'NC', addressCountry: 'US' },
  sameAs: siteFooter.social.map(([, href]) => href),
};

export default function Home() {
  // the poster is the largest image on first paint: fetch it first
  preload(HERO_POSTER, { as: 'image', fetchPriority: 'high' });
  return (
    <main id="top" className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG) }} />
      <Modals />
      <Nav />

      {/* HERO (kept) */}
      <section className="hero">
        <HeroVideo src={HERO_VIDEO} poster={HERO_POSTER} />
        <div className="hero-shade" />
        <div className="hero-in">
          <div className="hero-l">
            <span className="badge"><i className="dot" /> Welcome to Resolute Elevator</span>
            <h1 aria-label="Innovative Elevator Solutions">{['Innovative', 'Elevator', 'Solutions'].map((w, i) => (<span className="w" key={w} aria-hidden="true"><span className={w === 'Elevator' ? 'y' : ''} style={{ '--i': i } as CSSVars}>{w}</span></span>))}</h1>
            <p>The factory-built Resolute Elevator System installs in days, not months. We are an industry leader in new installations, modernizations, and elevator maintenance, with a focus on quality, innovation, and simplicity.</p>
            <div className="cta-row">
              <SmartLink className="btn y" href={DESIGN_STUDIO} target="_blank" rel="noopener">Resolute Design Studio ↗</SmartLink>
              <SmartLink className="btn glass" href={PROJECTS_URL}>View Projects →</SmartLink>
            </div>
          </div>
          <HeroCard />
        </div>
        <div className="trust">
          <div>{badges.map((b) => <span key={b}>{b}</span>)}</div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker"><div>{[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => <span key={i}>{t}</span>)}</div></div>

      {/* ABOUT */}
      <section className="sec" id="about">
        <div className="wrap">
          <Reveal className="label">About Resolute</Reveal>
          <WordReveal as="h2" className="stmt" split>
            We are a factory-built elevator company in Burlington, NC, <span className="soft">redefining how elevators are designed, manufactured, and delivered.</span>
          </WordReveal>
          <div className="about-grid">
            <Reveal className="about-img">
              <Image src={`${UP}/2025/12/Hitt-Fixed-8-scaled.jpg`} alt="A Resolute Elevator System rising beside a crane at sunset" fill quality={85} sizes="(max-width:900px) 100vw, 45vw" />
              <span className="cap">Resolute Elevator System, crane day</span>
            </Reveal>
            <Reveal className="about-txt" delay={100}>
              <p>Our factory-built modular systems help architects, developers, contractors, and owners simplify construction, improve coordination, and gain confidence in their projects. Experience quality, experience innovation, experience simplicity.</p>
              <p>Our team is a field leader, ready to provide high-quality solutions, with fair and friendly service from the first call to the last inspection.</p>
              <SmartLink className="btn dark" href={CONSULT_URL}>Schedule Consultation →</SmartLink>
            </Reveal>
          </div>
          <div className="stats">
            {stats.map(([big, unit, t, d], i) => (
              <Reveal className="stat" key={t} delay={i * 80}>
                <b>{big}{unit && <small>{unit}</small>}</b><h4>{t}</h4><p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES CAROUSEL */}
      <section className="sec nopt" id="systems">
        <div className="wrap">
          <Reveal className="label">Systems &amp; services</Reveal>
          <Reveal as="h2" className="h2">Faster. Easier. Better. <span>Built Resolute.</span></Reveal>
          <Reveal as="p" className="sub">Resolute Modular Elevator Systems are factory-built and engineered for faster, easier delivery, built “from the tower up.”</Reveal>
        </div>
        <Carousel pin count={services.length}>
          {services.map((s, i) => (
            <SmartLink className="cc" href="#contact" key={s.t}>
              <div className="cc-img"><Image src={s.img} alt={s.t} fill quality={85} sizes="400px" /><span className="cc-n">{n(i)}</span></div>
              <div className="cc-b"><h3>{s.t}</h3><span className="tag">{s.tag}</span><p>{s.d}</p><span className="link-arrow">View more →</span></div>
            </SmartLink>
          ))}
        </Carousel>
      </section>

      {/* PROCESS */}
      <section className="sec dark-sec" id="process">
        <div className="wrap proc">
          <div>
            <Reveal className="label">How it works</Reveal>
            <Reveal as="h2" className="h2">You see the drawings before you see the crane</Reveal>
            <ol className="steps">
              {steps.map(([t, d], i) => (
                <Reveal as="li" key={t} delay={i * 70}><span>{n(i)}</span><div><h4>{t}</h4><p>{d}</p></div></Reveal>
              ))}
            </ol>
          </div>
          <Reveal className="report" delay={120}>
            <div className="rp-h"><b>Resolute Design Studio</b><span>Resources</span></div>
            {deliverables.map(([t, d]) => (
              <div className="rp-r" key={t}><div><b>{t}</b><span>{d}</span></div><i>↗</i></div>
            ))}
            <SmartLink className="btn y" href="#contact">Start with a consult →</SmartLink>
          </Reveal>
        </div>
      </section>

      {/* SYSTEMS PICKER */}
      <section className="sec">
        <div className="wrap">
          <Reveal className="label">Systems library</Reveal>
          <Reveal as="h2" className="h2">Three systems, <span>compared honestly</span></Reveal>
          <Reveal as="p" className="sub">Every system has a best use. Here is how they stack up, before anyone tries to sell you one.</Reveal>
          <Reveal delay={100}><Picker /></Reveal>
        </div>
      </section>

      {/* PROJECTS CAROUSEL */}
      <section className="sec nopt" id="projects">
        <div className="wrap head">
          <div>
            <Reveal className="label">Recent work</Reveal>
            <Reveal as="h2" className="h2">Explore our diverse range of projects</Reveal>
            <Reveal as="p" className="sub">The system suits low- or mid-rise projects, and the team also handles modernizations.</Reveal>
          </div>
          <SmartLink className="btn dark" href={PROJECTS_URL}>View all projects →</SmartLink>
        </div>
        <Carousel pin count={projects.length}>
          {projects.map((p) => (
            <SmartLink className="cc wide" href="#contact" key={p.t}>
              <div className={`cc-img ${p.img ? '' : 'plain'}`}>
                {p.img ? <Image src={p.img} alt={p.t} fill quality={85} sizes="560px" /> : <Image className="plogo" src={LOGO_WHITE} alt="Resolute Elevator" width={220} height={144} />}
              </div>
              <div className="cc-b"><span className="tag">{p.tag} · {p.meta}</span><h3>{p.t}</h3><p>{p.d}</p><span className="link-arrow">Read the project notes →</span></div>
            </SmartLink>
          ))}
        </Carousel>
      </section>

      {/* WHO WE SERVE */}
      <section className="sec nopt">
        <div className="wrap">
          <Reveal className="label">Who we serve</Reveal>
          <Reveal as="h2" className="h2">How is Resolute Elevator different? <span>Why we are your best choice for elevators.</span></Reveal>
          <div className="aud">
            {audiences.map(([t, d, img], i) => (
              <Reveal className="aud-c" key={t} delay={i * 70}>
                <div className="aud-img"><Image src={img} alt={t} fill quality={85} sizes="(max-width:900px) 100vw, 25vw" /><span>{n(i)}</span></div>
                <h4>{t}</h4><p>{d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="certs">{certs.map((c) => <span key={c.alt}><Image src={c.src} alt={c.alt} width={240} height={160} sizes="240px" /></span>)}</Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec nopt">
        <div className="wrap faq-wrap">
          <div>
            <Reveal className="label">Questions</Reveal>
            <Reveal as="h2" className="h2">Frequently <span>asked questions</span></Reveal>
            <Reveal as="p" className="sub">Something else? Call <SmartLink className="u" href="tel:+19199030189">{PHONE}</SmartLink>.</Reveal>
          </div>
          <Reveal className="faq" delay={100}>
            {faqs.map(([q, a]) => <details key={q}><summary>{q}<i /></summary><p>{a}</p></details>)}
          </Reveal>
        </div>
      </section>

      {/* JOURNAL */}
      <section className="sec nopt" id="journal">
        <div className="wrap">
          <div className="head">
            <div><Reveal className="label">Resources</Reveal><Reveal as="h2" className="h2">Articles &amp; blog posts</Reveal></div>
            <SmartLink className="btn ghost" href="/blog/">All posts →</SmartLink>
          </div>
          <div className="posts">
            {posts.map(([t, c, img, href], i) => (
              <Reveal as="a" href={href} className="post" key={t} delay={i * 70}>
                <div className="post-img"><Image src={img} alt={t} fill sizes="(max-width:900px) 100vw, 25vw" /></div>
                <span className="tag">{c}</span><h4>{t}</h4><span className="link-arrow">Read more →</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="sec nopt" id="contact">
        <div className="wrap contact">
          <Reveal>
            <div className="label">Let&apos;s build together</div>
            <h2 className="h2">Let&apos;s build together! <span>Great products and great customer service.</span></h2>
            <div className="cinfo">
              <SmartLink href="tel:+19199030189"><small>Call</small>{PHONE}</SmartLink>
              <SmartLink href={`mailto:${EMAIL}`}><small>Email</small>{EMAIL}</SmartLink>
              <span><small>Factory &amp; office</small>{ADDRESS}</span>
            </div>
          </Reveal>
          <Reveal className="fcard" delay={100}><h3>Schedule Consult</h3><ContactForm /></Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
