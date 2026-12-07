import Image from 'next/image';
import Reveal from '../components/Reveal';
import Ticker from '../components/Ticker';
import { IMG, products, values, badges, projects, posts } from '../components/data';

const num = (i) => String(i + 1).padStart(2, '0');

export default function Home() {
  return (
    <>
      <div className="util">
        <div className="wrap">
          <span><i className="dot" /><b>Elevator service calls</b> · +1 919 903 0189</span>
          <span>Burlington, North Carolina</span>
        </div>
      </div>

      <nav>
        <div className="wrap">
          <a className="logo" href="#"><i>R</i>Resolute Elevator</a>
          <div className="links">
            <a href="#systems">Elevator Systems</a>
            <a href="#projects">Projects</a>
            <a href="#systems">Modernization</a>
            <a href="#systems">Maintenance</a>
            <a href="#blog">Resources</a>
            <a href="#about">About</a>
          </div>
          <a className="btn" href="#contact">Contact Us →</a>
        </div>
      </nav>

      <header className="hero">
        <Image src={`${IMG}/20210512_120244-csrmhero.jpg`} alt="Crane lifting a Resolute Elevator hoistway" fill priority sizes="100vw" />
        <div className="mark">Resolute</div>
        <div className="hero-in">
          <div>
            <div className="eyebrow">(Welcome to Resolute Elevator)</div>
            <h1>Innovative Elevator Solutions</h1>
          </div>
          <div>
            <p>The factory-built Resolute Elevator System installs in days, not months. An industry leader in new installations, modernizations, and elevator maintenance — built on quality, innovation, and simplicity.</p>
            <div className="cta">
              <a className="btn" href="#">Resolute Design Studio ↗</a>
              <a className="btn ghost" style={{ color: '#fff', borderColor: '#fff' }} href="#projects">View Projects</a>
            </div>
          </div>
        </div>
        <div className="chips">
          <span>Factory-built modular systems</span>
          <span>Installs in days, not months</span>
          <span>New installs &amp; modernization</span>
          <span>Maintenance &amp; emergency service</span>
        </div>
      </header>

      <Ticker />

      <section id="about">
        <div className="wrap">
          <Reveal className="label">(About Resolute)</Reveal>
          <Reveal as="h2" className="big">
            Resolute Elevator — experience quality, experience innovation, <em>experience simplicity.</em>
          </Reveal>
          <Reveal className="abt-row">
            <p>We&apos;re redefining how elevators are designed, manufactured, and delivered. Our factory-built modular systems help architects, developers, contractors, and owners simplify construction, improve coordination, and gain confidence in their projects. Our team is a field leader, ready to provide high-quality solutions.</p>
            <div className="cta">
              <a className="btn dark" href="#contact">Schedule Consultation →</a>
              <a className="btn ghost" href="tel:+19199030189">+1 919 903 0189</a>
            </div>
          </Reveal>
          <div className="about">
            {values.map(([t, d], i) => (
              <Reveal className="val" key={t}>
                <b>{num(i)}</b>
                <p><strong>{t}</strong><br />{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-sec" id="systems">
        <div className="wrap">
          <div className="label">(Products &amp; Services)</div>
          <h2 className="big">Faster. Easier. Better. <em>Built Resolute.</em></h2>
          <p style={{ color: '#B9BBC0', maxWidth: 560, marginTop: 20, fontSize: 17 }}>
            Resolute Modular Elevator Systems are factory-built and engineered for faster, easier delivery, built “from the tower up.”
          </p>
          <div className="grid">
            {products.map((p, i) => (
              <Reveal as="a" className="card" href="#" key={p.t}>
                <span className="n">{num(i)}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
                <span className="more">View more →</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="diff">
            <div>
              <div className="label">(Why Resolute)</div>
              <h2 className="big">How is Resolute Elevator different?</h2>
            </div>
            <p style={{ maxWidth: 440, color: 'var(--mut)', fontSize: 17 }}>
              The industry needs change. So we innovate, test, refine our practices, and are recognized by leading industry groups — the reason we&apos;re your best choice for elevators.
            </p>
          </div>
          <div className="badges">{badges.map((b) => <span key={b}>{b}</span>)}</div>
        </div>
      </section>

      <section id="projects" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head">
            <div>
              <div className="label">(Projects)</div>
              <h2 className="big">Explore our diverse range of projects</h2>
            </div>
            <a className="btn dark" href="#">View all projects →</a>
          </div>
          <p style={{ color: 'var(--mut)', marginTop: 20, maxWidth: 520, fontSize: 17 }}>
            Our system suits low- or mid-rise projects, and our team also handles modernizations.
          </p>
          <div className="projects">
            {projects.map(([tag, t, d], i) => (
              <Reveal as="a" className="proj" href="#" key={t}>
                <span className="n" style={{ color: 'var(--mut)' }}>{num(i)} · {tag}</span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-sec" id="contact">
        <div className="wrap">
          <div className="txt">
            <h2>Let&apos;s build together!</h2>
            <p>Great products and great customer service, every time.</p>
            <div className="cta">
              <a className="btn dark" href="mailto:info@resoluteelevator.com">Schedule Consult →</a>
              <a className="btn ghost" href="tel:+19199030189">+1 919 903 0189</a>
            </div>
          </div>
          <Image src={`${IMG}/Team-Cut-Out-Fixed.png`} alt="The Resolute Elevator team" width={700} height={520} sizes="(max-width:900px) 100vw, 40vw" />
        </div>
      </section>

      <section id="blog">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="label">(Resources)</div>
              <h2 className="big">Articles &amp; blog posts</h2>
            </div>
            <a className="btn ghost" href="#">All posts →</a>
          </div>
          <div className="posts">
            {posts.map((p) => (
              <Reveal as="a" className="post" href="#" key={p}>
                <h4>{p}</h4>
                <span className="more">Read more →</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <footer>
        <div className="fgrid">
          <div>
            <a className="logo" href="#" style={{ color: '#fff' }}><i style={{ borderColor: '#fff' }}>R</i>Resolute Elevator</a>
            <p style={{ color: '#B9BBC0', marginTop: 18, maxWidth: 340 }}>Our team stands behind every installation with ongoing support, maintenance, and service.</p>
          </div>
          <div>
            <h5>Services</h5>
            <ul><li><a href="#">Elevator Modernization</a></li><li><a href="#">The Pros</a></li></ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul>
              <li><a href="#">Products</a></li>
              <li><a href="#blog">Resolute Elevator Blog</a></li>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Employment Opportunities</a></li>
            </ul>
          </div>
          <div>
            <h5>Contact</h5>
            <ul>
              <li><a href="tel:+19199030189">+1 919 903 0189</a></li>
              <li><a href="mailto:info@resoluteelevator.com">info@resoluteelevator.com</a></li>
              <li>2309 Airpark Dr<br />Burlington, NC 27215</li>
            </ul>
            <ul style={{ display: 'flex', gap: 16, marginTop: 16 }}>
              <li><a href="#">Instagram</a></li><li><a href="#">Facebook</a></li><li><a href="#">X</a></li><li><a href="#">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="fbig">Resolute</div>
        <div className="fb"><span>© 2026 Resolute Elevator. All Rights Reserved.</span><span>Burlington, NC</span></div>
      </footer>
    </>
  );
}
