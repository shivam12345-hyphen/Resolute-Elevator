'use client';
import Link from 'next/link';
import type { AnchorHTMLAttributes } from 'react';

// Site-relative addresses go through next/link (instant client-side navigation, prefetching);
// external sites, mailto:, tel: and #anchors stay plain links.
const internal = (href?: string): href is string => !!href && href.startsWith('/') && !href.startsWith('//');

export default function SmartLink({ href, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (internal(href) && !rest.target) return <Link href={href} {...rest}>{children}</Link>;
  return <a href={href} {...rest}>{children}</a>;
}
