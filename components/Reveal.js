'use client';
import { cloneElement, isValidElement, useEffect, useRef } from 'react';

// Splits text into masked words so headings can rise in one by one.
function words(node, c) {
  if (typeof node === 'string') {
    return node.split(/(\s+)/).map((w) =>
      w === '' || /^\s+$/.test(w) ? w : (
        <span className="wd" key={c.k++}><span style={{ '--i': c.i++ }}>{w}</span></span>
      )
    );
  }
  if (Array.isArray(node)) return node.map((n) => words(n, c));
  if (isValidElement(node)) return cloneElement(node, { key: c.k++ }, words(node.props.children, c));
  return node;
}

// One IntersectionObserver shared by every Reveal on the page (created lazily, client only).
// Each element is revealed once: it gets `.in`, then it is unobserved.
// Elements already on screen at mount get their first callback straight away.
let io = null;
const cbs = new WeakMap();
function watch(el, cb) {
  if (typeof IntersectionObserver === 'undefined') { cb(); return () => {}; }
  if (!io) {
    io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const f = cbs.get(e.target);
        io.unobserve(e.target);
        cbs.delete(e.target);
        if (f) f();
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  }
  cbs.set(el, cb);
  io.observe(el);
  return () => { if (io) io.unobserve(el); cbs.delete(el); };
}

export default function Reveal({ as: Tag = 'div', className = '', delay = 0, split = false, children, style, ...rest }) {
  const ref = useRef(null);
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
