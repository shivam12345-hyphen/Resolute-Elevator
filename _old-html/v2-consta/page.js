import Image from 'next/image';
import Reveal from '../components/Reveal';
import Nav from '../components/Nav';
import HeroCard from '../components/HeroCard';
import Services from '../components/Services';
import ContactForm from '../components/ContactForm';
import { IMG, HERO, PHONE, EMAIL, audiences, compare, process, projects, faqs, posts, badges, LOGO_WHITE, certs } from '../components/data';

export default function Home() {
  return (
    <main id="top">
      <Nav />

      {/* HERO */}
      <section className="hero">
        <Image className="hero-img" src={HERO} alt="Crane lifting a factory-built Resolute Elevator hoistway into place at sunset" fill priority quality={95} sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-in">
          <div className="hero-l">
            <span className="badge"><i className="spark">✦</i> Welcome to Resolute Elevator</span>
            <h1>Innovative <em>Elevator</em> Solutions</h1>
            <p>The factory-built Resolute Elevator System installs in days, not months. We are an industry leader in new installations, modernizations, and elevator maintenance, with a focus on quality, innovation, and simplicity.</p>
            <div className="cta-row">
              <a className="btn light" href="#systems">Resolute Design Studio ↗</a>
              <a className="btn ghost-w" href="#projects">View Projects</a>
            </div>
          </div>
          <HeroCard />
        </div>
        <div className="trust">
          <span>Serving architects, developers, contractors &amp; consultants</span>
          <div>{badges.map((b) => <b key={b}>{b}</b>)}</div>
        </div>
      </section>

      {/* INTRO */}
      <section className="sec" id="about">
        <div className="wrap">
          <Reveal className="eyebrow">01 — About Resolute</Reveal>
          <Reveal as="h2" className="h-xl">Resolute Elevator – Experience Quality, Experience Innovation, <em>Experience Simplicity</em></Reveal>
          <div className="intro">
            <Reveal as="p" className="lead">We&apos;re redefining how elevators are designed, manufactured, and delivered. Our factory-built modular systems help architects, developers, contractors, and owners simplify construction, improve coordination, and gain confidence in their projects.</Reveal>
            <Reveal className="pillars" delay={120}>
              {[['Leading Innovation', 'We test and refine how elevators get built.'], ['High Quality', 'Factory precision, from the tower up.'], ['Fair and Friendly Service', 'Professional people who answer the phone.']].map(([t, d]) => (
                <div key={t}><b>{t}</b><span>{d}</span></div>
              ))}
            </Reveal>
          </div>
          <Reveal className="aud">{audiences.map((a) => <span key={a}>{a}</span>)}</Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="sec dark" id="systems">
        <div className="wrap">
          <Reveal className="eyebrow">02 — Systems &amp; services</Reveal>
          <Reveal as="h2" className="h-xl">Faster. Easier. Better. <em>Built Resolute</em></Reveal>
          <Reveal as="p" className="lead">Resolute Modular Elevator Systems are factory-built and engineered for faster, easier delivery, built “from the tower up.”</Reveal>
          <Reveal><Services /></Reveal>
        </div>
      </section>

      {/* COMPARE */}
      <section className="sec">
        <div className="wrap">
          <div className="split">
            <div>
              <Reveal className="eyebrow">03 — How we&apos;re different</Reveal>
              <Reveal as="h2" className="h-lg">How is Resolute Elevator <em>Different?</em></Reveal>
              <Reveal as="p" className="lead" delay={100}>Why we are your best choice for elevators: the industry needs change, so we innovate, test, refine our practices, and are recognized by leading industry groups.</Reveal>
              <Reveal delay={160}><a className="btn dark" href="#contact">Schedule an AIA Lunch &amp; Learn →</a></Reveal>
              <Reveal className="certs" delay={200}>{certs.map((c) => <span key={c.alt}><img src={c.src} alt={c.alt} loading="lazy" /></span>)}</Reveal>
            </div>
            <Reveal className="table" delay={120}>
              <div className="th"><span /><span>Traditional</span><span className="hl">Resolute modular</span></div>
              {compare.map(([k, a, b]) => (
                <div className="tr" key={k}><span className="k">{k}</span><span>{a}</span><span className="hl">{b}</span></div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="sec tint" id="projects">
        <div className="wrap">
          <div className="head">
            <div>
              <Reveal className="eyebrow">04 — Projects</Reveal>
              <Reveal as="h2" className="h-lg">Explore our diverse range of projects</Reveal>
            </div>
            <a className="lnk" href="#projects">View all projects →</a>
          </div>
          <div className="pgrid">
            {projects.map(([t, tag, d, img], i) => (
              <Reveal as="a" href="#contact" className={`pcard p${i} ${img ? 'ph' : ''}`} key={t} delay={i * 80}>
                {img && <Image src={img} alt={t} fill quality={90} sizes="(max-width:1000px) 100vw, 60vw" />}
                <span className="ptag">{tag}</span>
                <span className="pnum">0{i + 1}</span>
                <div><h3>{t}</h3><p>{d}</p><span className="lnk">Read case →</span></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="sec" id="process">
        <div className="wrap">
          <Reveal className="eyebrow">05 — Process</Reveal>
          <Reveal as="h2" className="h-lg">From first call to <em>first ride.</em></Reveal>
          <div className="steps">
            {process.map(([t, d], i) => (
              <Reveal className="step" key={t} delay={i * 70}>
                <span className="sn">0{i + 1}</span><h4>{t}</h4><p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec tint">
        <div className="wrap split">
          <div>
            <Reveal className="eyebrow">06 — FAQ</Reveal>
            <Reveal as="h2" className="h-lg">Questions, answered.</Reveal>
            <Reveal as="p" className="lead" delay={100}>Something else? Call <a href="tel:+19199030189" className="u">{PHONE}</a>.</Reveal>
          </div>
          <Reveal className="faq" delay={100}>
            {faqs.map(([q, a]) => (
              <details key={q}><summary>{q}<i /></summary><p>{a}</p></details>
            ))}
          </Reveal>
        </div>
      </section>

      {/* JOURNAL */}
      <section className="sec" id="journal">
        <div className="wrap">
          <div className="head"><div><Reveal className="eyebrow">07 — Journal</Reveal><Reveal as="h2" className="h-lg">Articles &amp; blog posts</Reveal></div><a className="lnk" href="#">All posts →</a></div>
          <div className="posts">
            {posts.map(([t, c], i) => (
              <Reveal as="a" href="#" className="post" key={t} delay={i * 70}>
                <span className="ptag">{c}</span><h4>{t}</h4><span className="lnk">Read more →</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="sec cta" id="contact">
        <div className="wrap cgrid">
          <div>
            <Reveal className="eyebrow">08 — Let&apos;s build together</Reveal>
            <Reveal as="h2" className="h-xl">Let&apos;s build <em>together!</em></Reveal>
            <Reveal as="p" className="lead" delay={100}>Great products and great customer service.</Reveal>
            <Reveal className="cinfo" delay={160}>
              <a href="tel:+19199030189"><small>Phone</small>{PHONE}</a>
              <a href={`mailto:${EMAIL}`}><small>Email</small>{EMAIL}</a>
              <span><small>Factory &amp; office</small>2309 Airpark Dr, Burlington, NC 27215</span>
            </Reveal>
            <Image className="team" src={`${IMG}/Team-Cut-Out-Fixed.png`} alt="The Resolute Elevator team" width={640} height={480} sizes="(max-width:900px) 90vw, 40vw" />
          </div>
          <Reveal className="fcard" delay={120}><h3>Schedule Consult</h3><ContactForm /></Reveal>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap">
          <div className="fg">
            <div><a className="brand" href="#top" aria-label="Resolute Elevator"><img className="flogo" src={LOGO_WHITE} alt="Resolute Elevator" width="150" height="98" /></a><p>Our team stands behind every installation with ongoing support, maintenance, and service.</p></div>
            <div><h5>Services</h5><a href="#systems">Elevator Modernization</a><a href="#systems">Maintenance</a><a href="#systems">The Pros</a></div>
            <div><h5>Company</h5><a href="#systems">Products</a><a href="#journal">Resolute Elevator Blog</a><a href="#">FAQs</a><a href="#">Employment Opportunities</a></div>
            <div><h5>Connect</h5><a href="#">Instagram</a><a href="#">Facebook</a><a href="#">X</a><a href="#">LinkedIn</a></div>
          </div>
          <div className="fb"><span>© 2026 Resolute Elevator. All Rights Reserved.</span><span>2309 Airpark Dr, Burlington, NC 27215</span></div>
        </div>
      </footer>
    </main>
  );
}
