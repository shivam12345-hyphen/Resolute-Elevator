'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Inner pages: the text blocks of the page body arrive from the left (see TEXT ARRIVAL in
// globals.css) as they scroll into view. Home-page text uses Reveal; this covers the rest.
// Keep SEL in step with the hidden-state selector in globals.css.
const SEL = '.pg .ps-k,.pg .ps-h,:is(.pg.rd,.pg .flow,.pg .rd)>:is(p,h2,h3,h4,h5,blockquote,ul:not(.pg-links),ol:not(.steps))';

export default function TextArrival() {
  const path = usePathname();
  useEffect(() => {
    const els = [...document.querySelectorAll(SEL)];
    if (!els.length) return;
    els.forEach((e) => e.classList.remove('in'));
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      els.forEach((e) => e.classList.add('in'));
      return;
    }
    const show = (e) => {
      const doIt = () => e.classList.add('in');
      // wait for the page doors (PageDoors) to start opening
      if (document.documentElement.classList.contains('doors-hold')) window.addEventListener('doors-go', doIt, { once: true });
      else doIt();
    };
    const io = new IntersectionObserver((es) => {
      let k = 0;
      es.forEach((x) => {
        if (!x.isIntersecting) return;
        io.unobserve(x.target);
        x.target.style.setProperty('--d', `${Math.min(k++, 5) * 70}ms`);
        show(x.target);
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [path]);
  return null;
}
