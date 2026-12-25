# Chadakoin Digital: Project Notes

How to edit the site, and why it's built the way it is. For setup and deployment, see [README.md](README.md).

## Where content lives

| To change | Edit |
|---|---|
| A service's name, price, timeline, card text, page sections or FAQ | `lib/services.ts` |
| Care plan terms and prices | `components/CarePlan.tsx` |
| Hero headline and intro | `components/Hero.tsx` |
| Chadakoin Now feature | `components/ChadakoinNow.tsx` |
| Golden Spike Goods case study | `components/GoldenSpikeGoods.tsx` (demo-data screenshot in `public/images/projects/`) |
| Other projects (CDIR, Live On Tape Delay, Tarp Skunks) | `components/Portfolio.tsx` |
| Process steps and "What you can count on" | `components/HowIWork.tsx` |
| Barter note | `components/FlexiblePayment.tsx` |
| Designer and agency partnership note | `components/Partners.tsx` |
| About Rob | `components/About.tsx` |
| Booking link and button text | `lib/contact.ts` |
| Site title, description and business structured data | `app/layout.tsx`, `lib/schema.ts` |
| Nav links | `components/Navigation.tsx` |

**Adding a service:** add an entry to `ALL_SERVICES` in `lib/services.ts` and its slug to `ORDER` (display order: custom systems first, the $500 website offer last). Custom-quote services use `startingPrice: null`, which leaves the price out of the structured data. The homepage card, the `/services` hub, the service page, its structured data and the sitemap entry all come from that entry.

## Design system

Tokens live in `tailwind.config.ts`; shared classes in `app/globals.css` (`@layer components`).

- **Surfaces:** `studio-bg` (page), `studio-alt` (alternate section bands), `studio-card`, `studio-raised`. Homepage sections alternate `section` and `section band-alt`.
- **Text:** `studio-text`, `studio-muted` (body), `studio-subtle` (captions). Every text color is at least 5.6:1 on every surface. Links use `accent-link`, not `accent-blue`, which fails contrast on cards.
- **Classes:** `section`, `band-alt`, `eyebrow`, `section-title`, `section-copy`, `card-title`, `caption`, `card`, `card-quiet`, `card-interactive`, `btn-primary`, `btn-secondary`, `text-link`, `bullet`, `shot` (screenshot frame).
- **One primary button:** `BookingButton` is the only solid-blue button. Everything else is `btn-secondary` or `text-link`.
- **Restraint:** no glass, glows or gradients. `.glass` and `.soft-glow` still exist only as aliases for the plain card.
- **Focus and motion:** one global `:focus-visible` outline; `prefers-reduced-motion` turns off smooth scrolling and transitions.
- **Service grid:** `components/ServiceCards.tsx` renders the homepage and `/services` grids. `PRIMARY_SLUGS` in `lib/services.ts` decides which services get the large cards.

## Voice and content rules

- First person singular ("I", not "we"). Plain English, confident but approachable.
- No fake testimonials, customer logos, invented statistics, credentials, dates or employers.
- Only promise what's actually practiced or written in the care plan terms. No security guarantees or certifications.
- The projects on the site are Rob's own independent products, not client work. Keep that distinction clear.
- Don't publish unsolicited redesigns of other businesses' sites (e.g. Lifted, Chautauqua Reel) without Rob's explicit approval.
- Chadakoin Now is independent. Don't imply city affiliation, existing paying advertisers, audience reach or payment processing.
- AI is mentioned only as one of the tools Rob uses. It isn't the product.
- Never expose the phone number, email or a residential address (see README, "Contact privacy").

## Decisions worth keeping

These came out of earlier rounds of work (see `git log` and CHANGELOG):

- **No contact form.** Booking goes through Google Calendar, and email and text are click-to-reveal buttons. The privacy page says there are no forms, so adding one means updating it.
- **Phone number from the server, not the repo** (Nov 2026). It used to be in `lib/contact.ts`.
- **No self-quotes or testimonials** until there are real client ones (Jan 2026).
- **Transparent pricing** on the site, with "starting at" prices and a fixed quote before work begins.
- **"AI" removed from the hero copy.** It appears only in How I Work.
- **Images are pre-optimized** in `public/` (WebP plus a 240px variant for the app screenshots) rather than using `next/image`, which would need `sharp` on the VPS.
- **The hero photo is lazy-loaded** so it never competes with the headline on slow phones.
- **Favicon and Apple icon kept small** so they aren't truncated by nginx.
- **Chadakoin Now is deliberately louder** than the other project cards (glass and glow), and the Tarp Skunks card goes last.
- **www to apex redirect in `next.config.mjs`.** It works because Cloudflare and the proxy pass the original `Host` header through.
- **Custom systems lead, websites are the entry offer** (Dec 2026). $500 covers modernizing an existing site with existing content; anything bigger is quoted separately. $35/hour is for minor changes, not for building custom software. Care plans cover websites and individual tools; larger systems scope hosting and support with the project.
- **Golden Spike Goods screenshots:** only the supplied demo-data dashboard is public. Never publish real figures, records, the app URL or logins.
- **Service pages target specific searches.** `/services/websites` targets "website design in Jamestown, NY" (Dec 2026). Keep titles, H1s and the Service `schemaName` consistent with the page copy.

## Before deploying

- [ ] `npx tsc --noEmit` and `npm run build` pass
- [ ] Every route loads, and an unknown route returns 404
- [ ] Prices and care plan terms match what's approved
- [ ] No phone number, email or `mailto:` in the page source
- [ ] Layout checked at 320, 375, 768 and 1024px and on desktop
- [ ] Keyboard: Tab shows "Skip to content" first, and every link and button has a visible focus ring
- [ ] External links (App Store, project sites, booking calendar) open
