# Launch checklist

Verified in the build environment: type check, lint, build (90 pages), `npm run smoke` (36/36), axe (0 violations), no horizontal overflow at 390/820/1440 px, `npm audit` (0 vulnerabilities).

Four steps need things only the site owner has:

1. **Media.** On a computer with internet access: `npm install && npm run media && npm run build`. This copies the 341 uploads into `public/media` and sets `NEXT_PUBLIC_MEDIA_BASE=/media`. Until then the site loads them from the old WordPress host, so do not switch that host off before this is done.
2. **Environment variables** (host dashboard, see `.env.example`): `NEXT_PUBLIC_SITE_URL`; for forms `RESEND_API_KEY`, `CONTACT_FROM` (a sender verified in Resend) and `CONTACT_TO`. Without the form variables, forms open the visitor's mail app. Set `NEXT_PUBLIC_NOINDEX=1` on staging only.
3. **Client logos** in `public/clients` (`unc.svg`, `wcpss.svg`, `pinehurst.png`, `selfhelp.png`, `dncr.png`) were checked by eye and are the correct marks for the named organizations (UNC Chapel Hill seal, Wake County Public School System, Pinehurst, Self-Help Credit Union, NC DNCR). They came from Wikipedia/Wikimedia, so confirm the clients are happy to be shown, or swap in official files under the same names.
4. **Homepage copy not on the old site** (FAQ answers, schedule-comparison chart, system descriptions, "Built in Burlington") was approved by the owner to stay as it is on the new site.

After deploying, run `npm run smoke -- https://<your-domain>`.
