import Image from 'next/image';
import { picker } from './data';
import SmartLink from '../SmartLink';
import type { CSSVars } from '../../lib/types';

// Three systems side by side, all open at once: photo, short description, specs and a link.
// Each card takes one colour from the site palette (yellow, paper, ink).
// On arrival the cards rise one after another, each photo wipes open from the top, then the spec rows fade in.
const TONES = ['y', 'p', 'k'] as const;

export default function Picker() {
  return (
    <div className="pk">
      <div className="pk-row">
        {picker.map((x, i) => (
          <article key={x.k} className={`pk-c ${TONES[i % TONES.length]}`} style={{ '--i': i } as CSSVars}>
            <div className="pk-ph">
              <Image src={x.img} alt={x.t} fill quality={80} sizes="(max-width:900px) 92vw, 400px" />
            </div>
            <div className="pk-b">
              <h3>{x.t}</h3>
              <p>{x.d}</p>
              <dl>{x.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <SmartLink className="btn red" href="#contact">{i === 0 ? "Talk to us about this system" : "Talk to us about this solution"}</SmartLink>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
