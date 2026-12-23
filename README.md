# Chadakoin Digital Website

Source for [chadakoindigital.com](https://chadakoindigital.com), the site for Chadakoin Digital: a one-person software studio in Jamestown, NY building websites, apps, booking and ordering, dashboards, automation and custom tools for local businesses.

Content and editing notes live in [NOTES.md](NOTES.md). Change history is in [CHANGELOG.md](CHANGELOG.md). Draft client policies are in [docs/CLIENT-POLICIES.md](docs/CLIENT-POLICIES.md).

## Stack

- **Next.js 16** (App Router) with **React 19** and **TypeScript**
- **Tailwind CSS 3** with a small set of shared classes in `app/globals.css` (`glass`, `section-title`, `section-copy`, `accent-line`)
- **Outfit** font, self-hosted at build time through `next/font`
- `output: 'standalone'` in `next.config.mjs`
- No database, CMS, analytics or tracking

## Pages

| Route | Source | Notes |
|---|---|---|
| `/` | `app/page.tsx` | Homepage, built from the section components below |
| `/services` | `app/services/page.tsx` | Hub page listing the four services |
| `/services/[slug]` | `app/services/[slug]/page.tsx` | `websites`, `booking-and-ordering`, `dashboards`, `automation`. Any other slug is a 404 |
| `/privacy` | `app/privacy/page.tsx` | Privacy page |
| `/api/phone` | `app/api/phone/route.ts` | Returns the phone number for the "Text me" button. Reads `CONTACT_PHONE` per request |
| `/sitemap.xml`, `/robots.txt` | `app/sitemap.ts`, `app/robots.ts` | The sitemap lists every page above. Don't change robots without Rob's approval |

Homepage sections, in order (`components/`): `Navigation`, `Hero`, `Offers`, `CarePlan`, `ChadakoinNow`, `Portfolio`, `HowIWork`, `FlexiblePayment`, `Partners`, `About`, `Contact`, `Footer`. `BookingButton` is the shared "Book a free 30-min chat" button.

## Data and structure

```
lib/
├── services.ts   # Single source for every service: names, prices, timelines, card text,
│                 # service-page sections, FAQs. Used by the homepage cards, /services and /services/[slug]
├── schema.ts     # JSON-LD: ProfessionalService (site-wide), Service and FAQPage (service pages)
└── contact.ts    # Booking URL and labels, and the email stored in pieces for click-to-reveal
```

- **Prices** live only in `lib/services.ts` (the service cards and pages) and `components/CarePlan.tsx` (care plan). A few prices also appear in prose: the `Offers` footnote, the `/services` hub, `HowIWork` and the service FAQs. Search for `$` before changing one.
- **FAQ structured data** is generated from the same strings the page renders, so the visible FAQ and the JSON-LD can't drift apart.
- **Business structured data** (`businessJsonLd`) gives town and state only. No street address, phone or email.

## Contact privacy

The phone number and email must never appear in the served HTML as plain text, in `mailto:` or `tel:` links, or in JSON-LD.

- **Email:** stored as `[name, domain]` in `lib/contact.ts` and assembled in the browser only after someone clicks "Email me".
- **Phone:** set as `CONTACT_PHONE` in the server's `.env.local` (not in the repo). It's fetched from `/api/phone` only after someone clicks "Text me". If the variable isn't set, the button is hidden.

## Environment variables

| Name | Where | Purpose |
|---|---|---|
| `CONTACT_PHONE` | `.env.local` on the server and locally | 10-digit phone number for the "Text me" button. Server-only |

## Development

```bash
npm install
npm run dev          # http://localhost:3000
npx tsc --noEmit     # typecheck
npm run build        # production build
npm start            # serve the production build
```

There is no lint script or test suite. Before committing, run the typecheck and the build, then check the pages at phone width (320 to 375px) and desktop width.

## Deployment

Production runs on a VPS behind Cloudflare, not Vercel. The app is a git checkout run by pm2 as `chadakoin-digital`. To deploy, push to `main`, then on the server:

```bash
git pull origin main && npm install && npm run build && pm2 restart chadakoin-digital
```

Building in place causes a brief 502 while it runs.

`www.chadakoindigital.com` is 301-redirected to the apex domain in `next.config.mjs`. Security headers are set there too.

The VPS also runs CDIR. nginx routes each domain to its own app; this site listens on port 3000. To debug, check `pm2 logs chadakoin-digital` and `/var/log/nginx/error.log`.

The January 2026 deployment guides, the Formspree setup doc and the `deploy-to-vps.sh` rsync script were removed in December 2026 because they no longer matched how the site is built or deployed. They're still in git history if needed.

## License

© Chadakoin Digital. All rights reserved.
