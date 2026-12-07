import Image from 'next/image';
import { social } from './Icons';
import { LOGO_WHITE, PHONE, PHONE_HREF, EMAIL, ADDRESS, footer } from './data';

export default function Footer() {
  return (
    <footer className="foot" id="contact" data-bg="dark">
      <div className="f-bg"><Image src={footer.bg} alt="" fill sizes="100vw" quality={70} /></div>
      <div className="wrap">
        <div className="fg">
          <div className="f-brand">
            <a href="/" aria-label="Resolute Elevator"><img className="flogo" src={LOGO_WHITE} alt="Resolute Elevator" width="190" height="49" /></a>
            <p>{footer.text}</p>
          </div>
          <div>
            <h5>Our Services</h5>
            {footer.services.map(([l, h]) => <a className="fl" key={l} href={h}>{l}</a>)}
          </div>
          <div>
            <h5>Company</h5>
            {footer.company.map(([l, h]) => <a className="fl" key={l} href={h}>{l}</a>)}
          </div>
          <div>
            <h5>Contact Us</h5>
            <a className="fl" href={PHONE_HREF}>{PHONE}</a>
            <a className="fl" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span className="fl">{ADDRESS}</span>
          </div>
        </div>

        <div className="f-legal">
          <a href="/careers">{footer.jobs}</a><i>.</i>
          <a href="#" data-modal="client">Client List</a><i>.</i>
          <a href="#" data-modal="capabilities">Capabilities Statement</a>
        </div>

        <div className="fb">
          <span>{footer.copy}</span>
          <span className="soc">{footer.social.map(([l, h]) => <a key={l} href={h} aria-label={l} target="_blank" rel="noopener">{social[l]}</a>)}</span>
        </div>
      </div>
    </footer>
  );
}
