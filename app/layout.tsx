import './globals.css';
import './theme.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SITE_NAME, SITE_URL, NOINDEX } from '@/lib/site';
import { graph, ld, ORGANIZATION, WEBSITE } from '@/lib/seo';

const TITLE = 'Resolute Elevator | Modular Elevators in Burlington, NC';
const DESCRIPTION =
  'Burlington, NC elevator company: factory-built modular elevator systems that install in days, plus elevator modernization, maintenance and emergency service.';
const OG_IMAGE = { url: '/og.png', width: 1200, height: 630, alt: 'Resolute Elevator: Innovative Elevator Solutions' };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_US', url: '/', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
  robots: NOINDEX ? { index: false, follow: false } : { index: true, follow: true },
  formatDetection: { telephone: false },
  alternates: { canonical: '/', types: { 'text/plain': [{ url: '/llms.txt', title: 'LLM-readable summary' }] } },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F3F1EC' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');try{var t=localStorage.getItem('re-theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}" }} />
        <link rel="preload" href="/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/red-hat-display-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(graph(ORGANIZATION, WEBSITE)) }} />
        {children}
      </body>
    </html>
  );
}
