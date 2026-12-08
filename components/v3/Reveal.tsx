'use client';
import { useEffect, useRef } from 'react';
import type { ElementType, HTMLAttributes } from 'react';
import type { CSSVars } from '../../lib/types';

type RevealProps = Omit<HTMLAttributes<HTMLElement>, 'style'> & {
  as?: ElementType;
  delay?: number;
  style?: CSSVars;
  href?: string;
  target?: string;
  rel?: string;
};

// Fades its children in once, the first time they scroll into view.
export default function Reveal({ as: Tag = 'div', className = '', delay = 0, children, style, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (el.classList.add('in'), io.disconnect()),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ '--d': `${delay}ms`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
