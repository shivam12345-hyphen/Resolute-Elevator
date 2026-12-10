import Image from 'next/image';
import { preload } from 'react-dom';
import HeroVideo from '@/components/HeroVideo';
import './v3.css';
import Reveal from '@/components/v3/Reveal';
import WordReveal from '@/components/Reveal';
import Nav from '@/components/Nav';
import HeroCard from '@/components/v3/HeroCard';
import Picker from '@/components/v3/Picker';
import ContactForm from '@/components/v3/ContactForm';
import Footer from '@/components/Footer';
import Modals from '@/components/Modals';
import { DESIGN_STUDIO, PROJECTS_URL, CONSULT_URL, PHONE_HREF } from '@/components/data';
import { SITE_URL } from '@/lib/site';
import { graph, ld, faqPage, ORG_ID, SITE_ID } from '@/lib/seo';
import type { CSSVars } from '@/lib/types';
import {
  UP, PHONE, EMAIL, ADDRESS, clients, stats, steps, deliverables,
  projects, audiences, faqs, posts, blogLead, badges, certs, why,
} from '@/components/v3/data';
import SmartLink from '@/components/SmartLink';
import { about } from '@/components/data';
import SystemStack from '@/components/v3/SystemStack';
import SiteFX from '@/components/v3/SiteFX';
import DrawingViewer from '@/components/v3/DrawingViewer';
import { Arr, Up, Check, icons } from '@/components/v3/Ui';

/* certification marks: award, shield, badge, cap — one per credential in the trust strip */
const BADGE_PATHS = [
  <><circle cx="12" cy="9" r="6" /><path d="m8.6 14 -1.6 8 5 -3 5 3 -1.6 -8" /><path d="m9.6 9 1.7 1.7 3.1 -3.3" /></>,
  <><path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4 -1.3 7.5 -4.9 7.5 -9.5V6z" /><path d="m8.8 12 2.3 2.3 4.2 -4.6" /></>,
  <><path d="M12 2.8 14.3 4l2.6 -.2 1.2 2.3 2.3 1.2 -.2 2.6L21.4 12l-1.2 2.3.2 2.6 -2.3 1.2 -1.2 2.3 -2.6 -.2L12 21.4 9.7 20.2l-2.6 .2 -1.2 -2.3 -2.3 -1.2 .2 -2.6L2.6 12l1.2 -2.3 -.2 -2.6 2.3 -1.2 1.2 -2.3 2.6 .2z" /><path d="m8.8 12 2.3 2.3 4.2 -4.6" /></>,
  <><path d="m2.5 9 9.5 -4.5L21.5 9 12 13.5z" /><path d="M6.5 11.2V16c0 1.4 2.5 2.8 5.5 2.8s5.5 -1.4 5.5 -2.8v-4.8" /><path d="M21.5 9v5.5" /></>,
];
const BadgeIcon = ({ i }: { i: number }) => (
  <svg className="bdg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{BADGE_PATHS[i % BADGE_PATHS.length]}</svg>
);


const n = (i: number) => String(i + 1).padStart(2, '0');
const LANES = [
  { k: 'trad', t: 'Traditional elevator', d: 'Starts after the shaft is ready', end: 90, endLabel: 'Ready to use', bars: [
    ['Shaft built on site', 0, 32], ['Equipment delivered', 32, 40], ['Field assembly, piece by piece', 40, 72], ['Trade coordination and testing', 72, 90]] },
  { k: 'mod', t: 'Modular elevator', d: 'Built in the factory in parallel', end: 62, endLabel: 'Ready to use', bars: [
    ['Built and tested in the factory', 0, 40], ['Set in a day', 40, 44], ['Commissioning', 44, 54], ['Used for materials and trades', 54, 62]] },
] as { k: string; t: string; d: string; end: number; endLabel: string; bars: [string, number, number][] }[];

const RES = {
  'Resolute Design Studio': DESIGN_STUDIO,
  Drawings: '/drawings-2/all-drawings/',
  'Licenses & Certificates': '/licenses-certificates',
  'Industry Links': '/industry-links',
} as Record<string, string>;
const PRO = {
  Architects: '/professionals/architects/',
  'Developer / Owner': '/professionals/developer-owner/',
  'General Contractor': '/professionals/contractors/',
  'Elevator Consultant': '/professionals/elevator-consultant/',
} as Record<string, string>;
const MAP = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

// the drone film behind the hero; its first frame is the poster, so the hand-off is invisible
const HERO_VIDEO = '/video/resolute-website.mp4';
const HERO_POSTER = '/video/resolute-website-poster.jpg';

// Structured data: the organization and website are in the root layout; the home page adds its FAQ so answer engines can quote it.
const HOME_LD = graph(
  { '@type': 'WebPage', '@id': `${SITE_URL}/#webpage`, url: SITE_URL, name: 'Resolute Elevator | Innovative Elevator Solutions in Burlington, NC', isPartOf: { '@id': SITE_ID }, about: { '@id': ORG_ID }, inLanguage: 'en-US' },
  faqPage(faqs.map(([q, a]) => [q, a] as [string, string]), '/'),
);

export default function Home() {
  // the poster is the largest image on first paint: fetch it first
  preload(HERO_POSTER, { as: 'image', fetchPriority: 'high' });
  return (
    <main id="top" className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(HOME_LD) }} />
      <Modals />
      <Nav />
      <SiteFX />

      {/* HERO */}
      <section className="hero">
        <HeroVideo src={HERO_VIDEO} poster={HERO_POSTER} />
        <div className="hero-shade" />
        <div className="hero-in">
          <div className="hero-l">
            <span className="badge"><i className="dot" /> Welcome to Resolute Elevator</span>
            <h1 aria-label="Innovative Elevator Solutions">{['Innovative', 'Elevator', 'Solutions'].map((w, i) => (<span className="w" key={w} aria-hidden="true"><span className={w === 'Elevator' ? 'y' : ''} style={{ '--i': i } as CSSVars}>{w}</span></span>))}</h1>
            <p>The Factory-Built Resolute Elevator System installs in days not months.<br />We are industry leaders in new installations, modernizations, and elevator maintenance. Experience Quality, Innovation, and Simplicity</p>
            <p>For a new elevator project click RESOLUTE DESIGN STUDIO below to create project specific, downloadable drawings or view some of our projects.</p>
            <div className="cta-row">
              <SmartLink className="btn y up" href={DESIGN_STUDIO} target="_blank" rel="noopener">Resolute Design Studio <Up /></SmartLink>
              <SmartLink className="btn glass" href={PROJECTS_URL}>View Projects <Arr /></SmartLink>
            </div>
          </div>
          <HeroCard />
        </div>
        <div className="trust">
          <div>{badges.map((b, i) => <span key={b}><BadgeIcon i={i} />{b}</span>)}</div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="sec" id="about">
        <div className="wrap about-grid">
          <Reveal className="about-media">
            <div className="ab-1" data-par="0.05"><Image src={`${UP}/2025/12/Hitt-Fixed-8-scaled.jpg`} alt="A Resolute Elevator System rising beside a crane at sunset" fill quality={85} sizes="(max-width:900px) 100vw, 42vw" /></div>
            <div className="ab-2" data-par="0.09"><Image src={`${UP}/2026/02/Hitt-Fixed-11-scaled.jpg`} alt="" fill quality={80} sizes="(max-width:900px) 45vw, 20vw" /></div>
          </Reveal>
          <div className="about-txt">
            <Reveal className="label">About Us</Reveal>
            <WordReveal as="h2" className="stmt" split data-scrub="">
              <span className="r">Resolute</span>{about.title.replace(/^Resolute/, '')}
            </WordReveal>
            <Reveal delay={200}>
              {about.paras.map((t) => <p key={t}>{t}</p>)}
              <ul className="ticks">
                {about.values.map((t) => <li key={t}><i><Check /></i>{t}</li>)}
              </ul>
              <div className="about-foot">
                <SmartLink className="btn dark" href={CONSULT_URL}>Schedule Consultation</SmartLink>
                <SmartLink className="call" href={PHONE_HREF}><i>{icons.phone}</i><span><small>Call Us</small>{PHONE}</span></SmartLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SYSTEMS & SERVICES */}
      <section className="sec dark-sec sys-sec" id="systems">
        <div className="wrap">
          <div className="head">
            <div>
              <Reveal className="label">Products and Services</Reveal>
              <WordReveal as="h2" className="h2 hr" split delay={100}>Faster. Easier. Better. Built Resolute</WordReveal>
            </div>
          </div>
          <SystemStack />
          <div className="stats" aria-label="Resolute at a glance">
            {stats.map(([t, d], i) => (
              <Reveal className="stat" key={t} delay={i * 100}>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="sec proc-sec" id="process">
        <div className="wrap">
          <div className="proc">
            <div>
              <Reveal className="label">How it works</Reveal>
              <WordReveal as="h2" className="h2 hr" split delay={100}>You see the drawings before you see the crane</WordReveal>
              <ol className="steps">
                {steps.map(([t, d], i) => (
                  <Reveal as="li" key={t} delay={i * 100}><span>{n(i)}</span><div><h3>{t}</h3><p>{d}</p></div></Reveal>
                ))}
              </ol>
              <Reveal delay={200}><SmartLink className="btn y" href="#contact">Start with a consult</SmartLink></Reveal>
            </div>
            <Reveal className="sheet" delay={200}>
              <DrawingViewer />
            </Reveal>
          </div>
          <div className="proc-links">
            {deliverables.map(([t, d], i) => (
              <Reveal as="a" key={t} className="pl" href={RES[t]} delay={i * 100} {...(RES[t].startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>
                <b>{t}</b><span>{d}</span><i><Up size={14} /></i>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SCHEDULE: traditional vs modular */}
      <section className="sec sch-sec" id="schedule">
        <div className="wrap">
          <div className="sch-head">
            <WordReveal as="h2" className="h2 hr" split delay={100}>The elevator should not be the last thing on the schedule</WordReveal>
            <Reveal as="p" className="sub" delay={200}>A conventional elevator waits for the shaft, then gets built piece by piece in the field. A modular one is built in the factory while the building goes up, then set in a day.</Reveal>
          </div>
          <Reveal className="gnt" delay={200} data-play="">
            {LANES.map((l) => (
              <div className={`gnt-l ${l.k}`} key={l.k}>
                <div className="gnt-t"><b>{l.t}</b><span>{l.d}</span></div>
                <div className="gnt-track">
                  {l.bars.map(([name, a, b], i) => (
                    <span className={`gnt-bar${b > 50 ? " lf" : ""}`} key={name} style={{ '--a': a, '--b': b, '--i': i } as CSSVars}><s /><em>{name}</em></span>
                  ))}
                  <i className="gnt-done" style={{ '--a': l.end } as CSSVars}><u>{l.endLabel}</u></i>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* SYSTEMS PICKER */}
      <section className="sec bg-w pk-sec">
        <div className="wrap">
          <Reveal className="label">Systems library</Reveal>
          <WordReveal as="h2" className="h2 hr" split delay={100}>One System, Two Solutions</WordReveal>
          <Reveal as="p" className="sub wide" delay={200}>Every system has a best use. Here is how they stack up, before anyone tries to sell you one.</Reveal>
          <Reveal className="pk-in"><Picker /></Reveal>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="sec" id="projects">
        <div className="wrap">
          <div className="head">
            <div>
              <Reveal className="label">Our projects</Reveal>
              <WordReveal as="h2" className="h2 hr" split delay={100}>Explore our diverse range of projects</WordReveal>
              <Reveal as="p" className="sub" delay={200}>The Resolute Elevator System can be a part of any low or mid-rise project. We also have a great team ready to help with your modernization.</Reveal>
            </div>
            <Reveal delay={200}><SmartLink className="btn ghost" href={PROJECTS_URL}>View all projects</SmartLink></Reveal>
          </div>
          <div className="pgrid" data-ghost="Our work" data-drift="360">
            {projects.map((p, i) => (
              <Reveal as="a" href={p.href} className="wk" key={p.t} delay={(i % 2) * 100} data-lift={i % 2 ? '-0.14' : '0.06'}>
                <div className="wk-img" data-par="0.06">
                  <Image src={p.img} alt={p.alt} fill quality={85} sizes="(max-width:900px) 100vw, 46vw" />
                  <span className="wk-go" aria-hidden="true"><Up size={18} /></span>
                </div>
                <div className="wk-b">
                  <div>
                    <h3>{p.t}</h3>
                    <span className="wk-m">{p.d}</span>
                  </div>
                  <span className="wk-chip">View more</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="sec bg-w aud-sec">
        <div className="wrap">
          <div className="head">
            <div>
              <Reveal className="label">{why.label}</Reveal>
              <WordReveal as="h2" className="h2 hr" split delay={100}>{why.title}</WordReveal>
              <Reveal as="p" className="sub" delay={200}>{why.text}</Reveal>
            </div>
            <Reveal delay={200}><SmartLink className="btn ghost" href="/professionals">Meet the pros</SmartLink></Reveal>
          </div>
          <div className="aud">
            {audiences.map(([t, d, img], i) => (
              <Reveal as="a" href={PRO[t] || '/professionals'} className="aud-c" key={t} style={{ '--i': i }}>
                <div className="aud-img">
                  <Image src={img} alt={t} fill quality={85} sizes="(max-width:900px) 100vw, 25vw" />
                  <h3>{t}</h3>
                  <span className="aud-go" aria-hidden="true"><Arr /></span>
                </div>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="certs">{certs.map((c) => <span key={c.alt}><Image src={c.src} alt={c.alt} width={240} height={160} sizes="240px" /></span>)}</Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec">
        <div className="wrap faq-wrap">
          <div className="faq-l">
            <WordReveal as="h2" className="h2 hr" split delay={100}>Frequently asked questions</WordReveal>
            <Reveal as="p" className="sub" delay={200}>Something else? Call <SmartLink className="u" href={PHONE_HREF}>{PHONE}</SmartLink>.</Reveal>
          </div>
          <Reveal className="faq" delay={200}>
            {faqs.map(([q, a]) => <details key={q}><summary>{q}<i /></summary><p>{a}</p></details>)}
          </Reveal>
        </div>
      </section>

      {/* JOURNAL */}
      <section className="sec bg-w" id="journal">
        <div className="wrap">
          <div className="head">
            <div>
              <Reveal className="label">News &amp; blog</Reveal>
              <WordReveal as="h2" className="h2 hr" split delay={100}>Articles &amp; blog posts</WordReveal>
              <Reveal as="p" className="sub" delay={200}>{blogLead}</Reveal>
            </div>
            <Reveal delay={200}><SmartLink className="btn ghost" href="/blog/">All posts</SmartLink></Reveal>
          </div>
          <div className="posts">
            {posts.map(({ t, img, href }, i) => (
              <Reveal as="a" href={href} className="post" key={t} style={{ '--i': i }}>
                <div className="post-img"><Image src={img} alt={t} fill sizes="(max-width:900px) 100vw, 25vw" /></div>
                <h3>{t}</h3>
                <span className="rm">Read more <Arr /></span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="sec" id="contact">
        <div className="wrap contact">
          <div>
            <WordReveal as="h2" className="h2 hr" split delay={100}>Let&apos;s build together!</WordReveal>
            <Reveal as="p" className="sub" delay={200}>We provide great products and customer service every time.</Reveal>
            <Reveal delay={300}>
              <div className="cinfo">
                <SmartLink href={PHONE_HREF}><i>{icons.phone}</i><span><small>Call</small>{PHONE}</span></SmartLink>
                <SmartLink href={`mailto:${EMAIL}`}><i>{icons.mail}</i><span><small>Email</small>{EMAIL}</span></SmartLink>
                <SmartLink href={MAP_LINK} target="_blank" rel="noopener"><i>{icons.pin}</i><span><small>Factory &amp; office</small>{ADDRESS}</span></SmartLink>
              </div>
              <div className="mapc">
                <iframe src={MAP} title="Map showing the Resolute Elevator factory and office in Burlington, NC" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </Reveal>
          </div>
          <Reveal className="fcard" delay={200}><h3>Schedule a consult</h3><ContactForm /></Reveal>
        </div>
      </section>

      {/* RIBBON */}
      <div className="ticker" role="region" aria-label="Clients we have built for">
        <div>
          {[...clients, ...clients, ...clients, ...clients].map((c, i) => (
            <span key={i} aria-hidden={i >= clients.length || undefined}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.src} alt={i < clients.length ? c.n : ''} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
            </span>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
