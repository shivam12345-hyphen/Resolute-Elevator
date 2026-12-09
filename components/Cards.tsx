import Pic from './Pic';
import Reveal from './Reveal';
import SmartLink from './SmartLink';
import { Arrow } from './Icons';
import { fmtDate, plain } from '../lib/content';
import type { IndexItem } from '../lib/types';

const clean = (t = '') => plain(t).replace(/\s*\[…\]\s*$/, '…').replace(/\s*\[&hellip;\]\s*$/, '…');

export function PostCard({ p, i = 0, h: Hn = 'h3' }: { p: IndexItem; i?: number; h?: 'h2' | 'h3' }) {
  return (
    <Reveal as={SmartLink} href={p.path} className="pc" delay={(i % 3) * 100}>
      <div className="pc-img">{p.img ? <Pic src={p.img} alt="" fill sizes="(max-width:700px) 100vw, (max-width:1100px) 50vw, 33vw" /> : <span className="pc-ph" />}</div>
      {p.date && <time>{fmtDate(p.date)}</time>}
      <Hn>{plain(p.title)}</Hn>
      {p.excerpt && <p>{clean(p.excerpt)}</p>}
      <span className="link-arrow">Read more <Arrow /></span>
    </Reveal>
  );
}

export function ProjectCard({ p, i = 0, h: Hn = 'h3' }: { p: IndexItem; i?: number; h?: 'h2' | 'h3' }) {
  return (
    <Reveal as={SmartLink} href={p.path} className="pj" delay={(i % 2) * 100}>
      <div className="pj-im">{p.img ? <Pic src={p.img} alt={plain(p.title)} fill sizes="(max-width:900px) 100vw, 50vw" /> : null}</div>
      <div className="pj-b">
        <Hn>{plain(p.title)}</Hn>
        {p.excerpt && <p>{clean(p.excerpt)}</p>}
        <span className="more">View more <Arrow /></span>
      </div>
    </Reveal>
  );
}
