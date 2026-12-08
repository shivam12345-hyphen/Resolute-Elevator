import { index } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return index().filter((i) => !i.dupOf).map((i) => {
    const d = i.date ? new Date(i.date) : null;
    return {
      url: SITE_URL + (i.path === '/' ? '/' : i.path),
      lastModified: d && !Number.isNaN(d.getTime()) ? d : undefined,
      changeFrequency: i.path === '/' ? 'weekly' : 'monthly',
      priority: i.path === '/' ? 1 : i.kind === 'post' ? 0.5 : 0.7,
    };
  });
}
