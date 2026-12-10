// Structured data (schema.org JSON-LD) and shared SEO helpers.
// Everything here is built from facts already on the site: no invented hours, ratings or prices.
import { SITE_URL, SITE_NAME } from './site';
import { ADDRESS, EMAIL, footer } from '../components/data';
import { plain } from './content';
import type { ContentBlock, IndexItem } from './types';

// Page names that are too generic for a search result get a clearer title (the on-page heading is unchanged).
export const SEO_TITLES: Record<string, string> = {
  '/about-us/service': 'Elevator Service & Emergency Calls',
  '/about-us/quality': 'Quality in Modular Elevator Building',
  '/about-us/safety': 'Elevator Safety',
  '/about-us/cost-savings': 'Elevator Cost Savings',
  '/about-us/project-management': 'Elevator Project Management',
  '/faqs': 'Modular Elevator FAQs',
  '/contact-us': 'Contact Resolute Elevator',
  '/schedule-service': 'Schedule Elevator Service',
  '/modernization': 'Elevator Modernization Facts',
  '/projects/broughton-high-school-modernization': 'Broughton High School Elevator Modernization',
};

// Hand-written search descriptions for pages whose own text makes a poor one.
export const SEO_DESCRIPTIONS: Record<string, string> = {
  '/faqs': 'Answers about Resolute modular elevators: building codes, capacities from 2,100 to 5,000 lb, power needs, installation timing, and how to get project drawings and a quote.',
  '/projects': 'Elevator projects by Resolute Elevator: factory-built modular elevators and modernizations for hotels, schools, universities, government and commercial buildings across North Carolina.',
};

export const abs = (p: string) => (/^https?:\/\//i.test(p) ? p : SITE_URL + (p.startsWith('/') ? p : `/${p}`));

export const ORG_ID = `${SITE_URL}/#organization`;
export const SITE_ID = `${SITE_URL}/#website`;

const [street, cityLine] = ADDRESS.split(/,\s*(.+)/);
const [city, stateZip] = (cityLine || '').split(/,\s*/);
const [region, postalCode] = (stateZip || '').split(' ');

export const ORGANIZATION = {
  '@type': ['Organization', 'LocalBusiness'],
  '@id': ORG_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png`, width: 956, height: 246 },
  image: `${SITE_URL}/og.png`,
  description:
    'Elevator company in Burlington, North Carolina. Factory-built modular elevator systems (Resolute Elevator System, ALTUS traction and CATALYST hydraulic), elevator modernization, and maintenance and emergency service.',
  email: EMAIL,
  telephone: '+1-919-903-0189',
  address: { '@type': 'PostalAddress', streetAddress: street, addressLocality: city, addressRegion: region, postalCode, addressCountry: 'US' },
  areaServed: { '@type': 'State', name: 'North Carolina' },
  knowsAbout: [
    'Modular elevators', 'Factory-built elevator systems', 'Machine-room-less traction elevators', 'Machine-room-less hydraulic elevators',
    'Elevator modernization', 'Elevator maintenance and repair', 'Elevator drawings and specifications',
  ],
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: '+1-919-903-0189', email: EMAIL, areaServed: 'US', availableLanguage: 'English' }],
  sameAs: footer.social.map(([, href]) => href),
};

export const WEBSITE = {
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: 'en-US',
  publisher: { '@id': ORG_ID },
};

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

/** JSON string that is safe to place inside a <script type="application/ld+json"> element. */
export const ld = (o: object) => JSON.stringify(o).replace(/</g, '\\u003c');

export const breadcrumbs = (trail: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

export const faqPage = (qa: [q: string, a: string][], url: string) => ({
  '@type': 'FAQPage',
  '@id': `${abs(url)}#faq`,
  mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

/** Question and answer pairs from the accordion blocks of a content page. */
export function faqFromBlocks(blocks: ContentBlock[]): [string, string][] {
  const out: [string, string][] = [];
  for (const b of blocks) {
    if (b.t !== 'acc') continue;
    for (const it of b.items) {
      const a = it.a.map((x) => (x.t === 'p' ? plain(x.h) : x.t === 'ul' || x.t === 'ol' ? x.items.map(plain).join('; ') : '')).filter(Boolean).join(' ');
      if (plain(it.q) && a) out.push([plain(it.q), a]);
    }
  }
  return out;
}

const SERVICE_PAGES: Record<string, { name: string; type: string }> = {
  '/products/elevator-service': { name: 'Elevator maintenance and repair', type: 'Elevator maintenance' },
  '/products/elevator-modernization': { name: 'Elevator modernization', type: 'Elevator modernization' },
};

const CONTACT = ['/contact-us'];
const COLLECTIONS = ['/blog', '/projects'];

/** The graph for an inner page: breadcrumbs, the page itself and, where it fits, an article, FAQ or service. */
export function pageGraph(meta: IndexItem, opts: { title: string; description?: string; crumbs: [string, string][]; blocks: ContentBlock[] }) {
  const url = abs(meta.path);
  const { title, description, crumbs, blocks } = opts;
  const image = meta.img || `${SITE_URL}/og.png`;
  const isArticle = meta.kind === 'post' || meta.kind === 'project';
  const pageType = CONTACT.includes(meta.path) ? 'ContactPage' : COLLECTIONS.includes(meta.path) ? 'CollectionPage' : 'WebPage';
  const nodes: object[] = [
    breadcrumbs([['Home', '/'], ...crumbs, [title, meta.path]]),
    {
      '@type': pageType,
      '@id': `${url}#webpage`,
      url,
      name: title,
      ...(description ? { description } : {}),
      inLanguage: 'en-US',
      isPartOf: { '@id': SITE_ID },
      about: { '@id': ORG_ID },
      primaryImageOfPage: { '@type': 'ImageObject', url: image },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
  ];
  (nodes[0] as { '@id'?: string })['@id'] = `${url}#breadcrumb`;
  if (isArticle) {
    const when = meta.date ? new Date(meta.date) : null;
    nodes.push({
      '@type': meta.kind === 'post' ? 'BlogPosting' : 'Article',
      '@id': `${url}#article`,
      mainEntityOfPage: { '@id': `${url}#webpage` },
      headline: title.slice(0, 110),
      ...(description ? { description } : {}),
      image: [image],
      ...(when && !Number.isNaN(when.getTime()) ? { datePublished: when.toISOString(), dateModified: when.toISOString() } : {}),
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      inLanguage: 'en-US',
    });
  }
  const svc = SERVICE_PAGES[meta.path];
  if (svc) {
    nodes.push({
      '@type': 'Service', '@id': `${url}#service`, name: svc.name, serviceType: svc.type, url,
      ...(description ? { description } : {}), provider: { '@id': ORG_ID }, areaServed: { '@type': 'State', name: 'North Carolina' },
    });
  }
  const qa = faqFromBlocks(blocks);
  if (qa.length) nodes.push(faqPage(qa, meta.path));
  return graph(...nodes);
}
