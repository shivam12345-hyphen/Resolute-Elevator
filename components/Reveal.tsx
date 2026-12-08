'use client';
import { cloneElement, isValidElement, useEffect, useRef } from 'react';
import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import type { CSSVars } from '../lib/types';

type Cursor = { k: number; i: number };

// Splits text into masked words so headings can rise in one by one.
function words(node: ReactNode, c: Cursor): ReactNode {
  if (typeof node === 'string') {
    return node.split(/(\s+)/).map((w) =>
      w === '' || /^\s+$/.test(w) ? w : (
        <span className="wd" key={c.k++}><span style={{ '--i': c.i++ } as CSSVars}>{w}</span></span>
      )
    );
  }
  if (Array.isArray(node)) return node.map((n) => words(n, c));
  if (isValidElement<{ children?: ReactNode }>(node)) return cloneElement(node, { key: c.k++ }, words(node.props.children, c));
  return node;
}

// One IntersectionObserver shared by every Reveal on the page (created lazily, client only).
// Each element is revealed once: it gets `.in`, then it is unobserved.
// Elements already on screen at mount get their first callback straight away.
let io: IntersectionObserver | null = null;
const cbs = new WeakMap<Element, () => void>();
function watch(el: Element, cb: () => void): () => void {
  if (typeof IntersectionObserver === 'undefined') { cb(); return () => {}; }
  if (!io) {
    io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const f = cbs.get(e.target);
        io?.unobserve(e.target);
        cbs.delete(e.target);
        if (f) f();
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  }
  cbs.set(el, cb);
  io.observe(el);
  return () => { io?.unobserve(el); cbs.delete(el); };
}

type RevealProps = Omit<HTMLAttributes<HTMLElement>, 'style'> & {
  as?: ElementType;
  delay?: number;
  split?: boolean;
  style?: CSSVars;
  href?: string;
  target?: string;
  rel?: string;
};

export default function Reveal({ as: Tag = 'div', className = '', delay = 0, split = false, children, style, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return watch(el, () => el.classList.add('in'));
  }, []);
  return (
    <Tag ref={ref} className={`${split ? 'split' : 'reveal'} ${className}`} style={{ '--d': `${delay}ms`, ...style }} {...rest}>
      {split ? words(children, { k: 0, i: 0 }) : children}
    </Tag>
  );
}
