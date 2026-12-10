import { index } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

import type { MetadataRoute } from 'next';

// Addresses that redirect elsewhere (the careers pages live on the employment site) must not be listed.
const REDIRECTED = new Set(['/careers', '/apply-at-resolute-elevator']);

const priority = (path: string, kind: string) =>
  path === '/' ? 1
  : ['/products', '/products/resolute-elevator-system', '/products/res-traction-elevators', '/products/res-hydraulic-elevators', '/products/elevator-modernization', '/products/elevator-service', '/contact-us', '/projects'].includes(path) ? 0.9
  : kind === 'post' ? 0.5
  : kind === 'project' ? 0.6
  : 0.7;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = index()
    .filter((i) => !i.dupOf && !REDIRECTED.has(i.path) && i.path !== '/')
    .map((i) => {
      const d = i.date ? new Date(i.date) : null;
      return {
        url: SITE_URL + i.path,
        lastModified: d && !Number.isNaN(d.getTime()) ? d : undefined,
        changeFrequency: i.kind === 'post' ? ('yearly' as const) : ('monthly' as const),
        priority: priority(i.path, i.kind),
      };
    });
  return [{ url: SITE_URL + '/', changeFrequency: 'weekly', priority: 1 }, ...pages];
}
