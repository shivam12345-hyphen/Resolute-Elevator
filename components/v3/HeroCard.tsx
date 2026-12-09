import SmartLink from '../SmartLink';
import { CONSULT_URL } from '../data';
import { Arr } from './Ui';

export default function HeroCard() {
  return (
    <div className="hcard">
      <div className="hc-top"><span><i className="dotc" /> Book a consultation</span></div>
      <p>Tell us what you&apos;re building. We&apos;ll recommend the right Resolute system.</p>
      <SmartLink className="btn red hc-cta" href={CONSULT_URL}>Schedule Consultation <Arr /></SmartLink>
    </div>
  );
}
