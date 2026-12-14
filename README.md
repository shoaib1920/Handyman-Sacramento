# Handyman Sacramento: demo website

Sales demo site for a local handyman business. Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui-style components (Radix primitives), no third-party scripts.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where to edit

- `lib/site.ts`: business facts, services, FAQ, review slots. Everything on the site reads from here.
- `components/sections/*`: page sections in order (Hero, TrustBar, ServicesGrid, WhyUs, Reviews, HowItWorks, ServiceArea, QuoteForm, FAQ, FinalCta).
- `app/services/[slug]/page.tsx`: service page template, one static page per service targeting "[service] Sacramento".

## Placeholders to confirm with the owner

- Reviews: paste real Google reviews into `reviewSlots` in `lib/site.ts`. No reviews are invented.
- Trust bar "Free estimates" and the answers marked `[CONFIRM WITH OWNER]` in the FAQ and service pages.
- Services list (`services` in `lib/site.ts`).
- Site URL: set `NEXT_PUBLIC_SITE_URL` once the real domain is known.
- Photos in `public/photos` are royalty-free Unsplash stock. Swap them for the owner's real job photos.
- The quote form has no backend: it logs the data to the browser console and shows a success message.

## Facts used

Phone (916) 588-9177, 1941 Trimble Way, Sacramento area, CA, open 24 hours, Google 5.0 stars from 139 reviews. Nothing else (licences, years in business, prices, owner names) is claimed.
