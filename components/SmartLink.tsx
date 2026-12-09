'use client';
import Link from 'next/link';
import { Children } from 'react';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

// Site-relative addresses go through next/link (instant client-side navigation, prefetching);
// external sites, mailto:, tel: and #anchors stay plain links.
const internal = (href?: string): href is string => !!href && href.startsWith('/') && !href.startsWith('//');

// On buttons the text label becomes a two-line slot: on hover the label slides up and a copy slides in.
const label = (children: ReactNode): ReactNode =>
  Children.map(children, (c) => {
    if (typeof c !== 'string' || !c.trim()) return c;
    const t = c.trim();
    return <span className="bt" data-t={t}><span>{t}</span></span>;
  });

export default function SmartLink({ href, children: kids, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const children = /(^|\s)btn(\s|$)/.test(rest.className || '') ? label(kids) : kids;
  if (internal(href) && !rest.target) return <Link href={href} {...rest}>{children}</Link>;
  return <a href={href} {...rest}>{children}</a>;
}
