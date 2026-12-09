# Resolute Elevator

The Resolute Elevator website, built with Next.js 15 (App Router), React 19 and TypeScript. No database, no CMS:
all pages are generated from the files in `content/`.

```
npm install
npm run dev            # http://localhost:3000, reloads as you edit
npm run build          # production build (checks types and compiles every page)
npm start              # serve the production build on http://localhost:3000
npm run typecheck      # TypeScript, strict mode
npm run lint           # ESLint (Next.js core-web-vitals + TypeScript rules)
npm run check          # typecheck + lint + build, run this before every deploy
npm run smoke          # smoke test of a running site (see below)
```

Needs Node 20.9 or newer (`.nvmrc` pins 22).

## How the site is put together

| Folder | What is in it |
| --- | --- |
| `app/page.tsx` | The homepage (every section, in order). |
| `app/[...slug]/page.tsx` | Every other page: it looks the URL up in `content/` and renders its blocks. |
| `content/index.json`, `content/pages/*.json` | The text, images and links of all 80 inner pages (copied from the original site). |
| `components/` | Nav, footer, forms, scroll effects, and the block renderers. |
| `components/data.ts` | Homepage copy, navigation menu, phone number and e-mail address. |
| `lib/types.ts` | The shapes of the content (blocks, pages, sections) that the whole site is typed against. |
| `lib/aliases.json` | Old or broken links from the WordPress site and the page each one now goes to (permanent redirects). |
| `lib/site.ts` | Site address, no-index switch and media location (read from the environment). |
| `app/globals.css` | All styling, light and dark. |
| `public/` | Logos, hero video and poster, fonts (DM Sans and Red Hat Display, self-hosted), social preview image. |
| `app/api/contact/route.ts` | Receives the contact and request forms and e-mails them. |

Design Studio is a separate site (https://resolute-elevator-three.vercel.app/); the menu links to it.

## Going live

1. **Hosting.** Any host that runs Node works (Vercel is the simplest: import the project, it detects Next.js).
   A plain static host will not do, because the contact form and image optimisation need a server.
2. **Environment.** Copy `.env.example` and set the values on the host (all optional, see the file).
   Most important: `NEXT_PUBLIC_SITE_URL` (the real address) and, for forms, `RESEND_API_KEY` + `CONTACT_FROM`.
   On any staging or preview deployment also set `NEXT_PUBLIC_NOINDEX=1` so Google stays away.
3. **Pictures and PDFs.** The 341 files used on the site still load from the old WordPress staging host.
   Before that host is switched off run once, on a computer with internet access:

   ```
   npm run media            # copies them into public/media and writes .env.production
   npm run build
   ```

   (`npm run media -- --from https://resoluteelevator.com` takes them from the live site instead,
   and `--dry` only lists them.) Commit `public/media` or upload it with the build. Until the script has run
   successfully, nothing changes and the site keeps loading from the old host.
4. **Contact forms.** Create a free account at resend.com, verify the sending domain, create an API key and set
   `RESEND_API_KEY`, `CONTACT_FROM` and optionally `CONTACT_TO`. Without them the forms fall back to opening
   the visitor's e-mail app with the answers filled in (forms with a file upload always do this).
5. **Check it.** With the site running, `npm run smoke` (or `npm run smoke -- https://your-address`) tests the
   homepage, SEO tags, security headers, robots.txt, sitemap, every page in the sitemap, icons, fonts, the 404 page,
   old-link redirects and the contact API, and exits with an error if anything is wrong.

## What is already taken care of

- Search: page titles and descriptions, canonical links, Open Graph and Twitter cards (`/og.png`), a sitemap
  (`/sitemap.xml`), `robots.txt`, structured data for the company, redirects for the old WordPress links.
- Security headers on every response (no MIME sniffing, no framing, HSTS, referrer and permissions policies),
  no `X-Powered-By`. There is no Content-Security-Policy yet.
- Speed: fonts are self-hosted and preloaded, images are resized and served as AVIF/WebP, static assets are cached
  for a year, the hero poster is preloaded.
- Accessibility: reduced-motion setting turns the animations off, the dark-mode switch remembers the visitor's choice.
- Errors: branded 404 page and an error page that offers "Try again".

## Good to know

- The favicon, app icon and social preview image (`app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`,
  `public/og.png`) are simple placeholders (elevator doors). Replace the files with the final artwork, same names.
- The hero video is 480p. Replace `public/video/resolute-install.mp4` (and its poster) with a sharper file when available.
- The phone number on the site is set in `components/data.ts` (`PHONE`, `PHONE_HREF`); check it is the right one.
- The five About Us pages (Quality, Safety, Service, Project Management, Cost Savings) live at `/about-us/…`; their old WordPress `…__trashed` addresses redirect there (`lib/aliases.json`).
- Throwaway helper pages (photo picker, previews) live in `_old-html/dev-helpers/`, outside `public/`, so they are not deployed.
- Internal links go through `components/SmartLink.tsx` (Next's `<Link>` for site pages, a plain link for outside addresses, `mailto:` and `#anchors`).
- `_old-html/` holds earlier drafts, the pre-TypeScript `.js` files and helper files. It is not part of the site and can be deleted.
