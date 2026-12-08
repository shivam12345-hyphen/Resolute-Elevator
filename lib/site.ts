// Site-wide constants. Safe to import from server and client code (no Node APIs).
export const SITE_NAME = 'Resolute Elevator';
// The public address of the site. Set NEXT_PUBLIC_SITE_URL when it is deployed somewhere else.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://resoluteelevator.com').replace(/\/+$/, '');
// NEXT_PUBLIC_NOINDEX=1 keeps search engines out (use it on staging / preview deployments).
export const NOINDEX = process.env.NEXT_PUBLIC_NOINDEX === '1';

export const STAGING_HOST = 'https://darkturquoise-lion-454149.hostingersite.com';
// Where the media library (the old wp-content/uploads folder) is served from.
// Default: the original WordPress host. After running `npm run media`, set
// NEXT_PUBLIC_MEDIA_BASE=/media (the script does this in .env.production) to serve every
// picture and PDF from this site instead.
export const MEDIA_BASE = (process.env.NEXT_PUBLIC_MEDIA_BASE || `${STAGING_HOST}/wp-content/uploads`).replace(/\/+$/, '');

const MEDIA_RE = /https?:\/\/(?:darkturquoise-lion-454149\.hostingersite\.com|(?:www\.)?resoluteelevator\.com)\/wp-content\/uploads\//g;
const DEFAULT_MEDIA = MEDIA_BASE === `${STAGING_HOST}/wp-content/uploads`;
// Points every media URL inside a piece of text at MEDIA_BASE (no-op with the default).
export const rewriteMedia = (text: string) => (DEFAULT_MEDIA ? text : text.replace(MEDIA_RE, `${MEDIA_BASE}/`));
