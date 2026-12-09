import Image from 'next/image';
import { social } from './Icons';
import { LOGO_WHITE, PHONE, PHONE_HREF, EMAIL, ADDRESS, footer } from './data';
import SmartLink from './SmartLink';

export default function Footer() {
  return (
    <footer className="foot" id="site-footer" data-bg="dark">
      <div className="f-bg"><Image src={footer.bg} alt="" fill sizes="100vw" quality={70} /></div>
      <div className="wrap">
        <div className="fg">
          <div className="f-brand">
            <SmartLink href="/" aria-label="Resolute Elevator"><Image className="flogo" src={LOGO_WHITE} alt="Resolute Elevator" width={190} height={49} /></SmartLink>
            <p>{footer.text}</p>
          </div>
          <div>
            <h2>Our Services</h2>
            {footer.services.map(([l, h]) => <SmartLink className="fl" key={l} href={h}>{l}</SmartLink>)}
          </div>
          <div>
            <h2>Company</h2>
            {footer.company.map(([l, h]) => <SmartLink className="fl" key={l} href={h}>{l}</SmartLink>)}
          </div>
          <div>
            <h2>Contact Us</h2>
            <SmartLink className="fl" href={PHONE_HREF}>{PHONE}</SmartLink>
            <SmartLink className="fl" href={`mailto:${EMAIL}`}>{EMAIL}</SmartLink>
            <span className="fl">{ADDRESS}</span>
          </div>
        </div>

        <div className="f-legal">
          <SmartLink href="/careers">{footer.jobs}</SmartLink><i>.</i>
          <SmartLink href="#" data-modal="client">Client List</SmartLink><i>.</i>
          <SmartLink href="#" data-modal="capabilities">Capabilities Statement</SmartLink>
        </div>

        <div className="fb">
          <span>{footer.copy}</span>
          <span className="soc">{footer.social.map(([l, h]) => <SmartLink key={l} href={h} aria-label={l} target="_blank" rel="noopener">{social[l]}</SmartLink>)}</span>
        </div>
      </div>
    </footer>
  );
}
