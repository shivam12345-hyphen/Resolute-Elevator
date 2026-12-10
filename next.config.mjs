import { readFileSync } from 'node:fs';

// Links that were broken on the original site, mapped to the page they obviously meant (also kept for old bookmarks).
const aliases = JSON.parse(readFileSync(new URL('./lib/aliases.json', import.meta.url), 'utf8'));

const security = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
];
const longCache = (v) => [{ key: 'Cache-Control', value: v }];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  productionBrowserSourceMaps: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      { protocol: 'https', hostname: 'darkturquoise-lion-454149.hostingersite.com' },
      { protocol: 'https', hostname: 'resoluteelevator.com' },
      { protocol: 'https', hostname: 'www.resoluteelevator.com' },
    ],
  },
  async redirects() {
    // Careers and the job application live on the existing employment site for now, so these go straight there.
    const employment = [
      { source: '/careers', destination: 'https://darkturquoise-lion-454149.hostingersite.com/careers/', permanent: false },
      { source: '/apply-at-resolute-elevator', destination: 'https://darkturquoise-lion-454149.hostingersite.com/apply-at-resolute-elevator/', permanent: false },
    ];
    return [...employment, ...Object.entries(aliases).map(([source, destination]) => ({ source, destination, permanent: true }))];
  },
  async headers() {
    return [
      { source: '/:path*', headers: security },
      { source: '/fonts/:path*', headers: longCache('public, max-age=31536000, immutable') },
      { source: '/media/:path*', headers: longCache('public, max-age=31536000, immutable') },
      { source: '/video/:path*', headers: longCache('public, max-age=604800') },
      { source: '/clients/:path*', headers: longCache('public, max-age=604800') },
      { source: '/:file(logo|logo-light|og)\\.png', headers: longCache('public, max-age=604800') },
    ];
  },
};
export default nextConfig;
