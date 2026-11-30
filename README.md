# VenueVista

An event venue discovery and enquiry platform. Visitors can browse venues for weddings, corporate events, birthdays, engagements and private parties, filter and compare them, see a transparent cost estimate, and send an enquiry that is stored in a database.

Built as the technical assessment for the Software Development Internship at ZootechX (Reflex Realty).

- **Live site:** https://venuevista-seven.vercel.app
- **Repository:** https://github.com/kamblerohit0508-web/venuevista

---

## What it does

**Landing page (11 sections)**
1. Floating glass navigation bar with a full-screen mobile menu
2. Hero with a search bar (event, city, guests, budget) and a slowly orbiting ring of venue photos
3. Event categories with live venue counts, starting prices and hover details
4. Featured venues (a swipe carousel on phones)
5. Explore: filters, sorting, popular searches, active filter chips and a compare tray
6. Venue spotlight
7. Pricing estimator
8. How it works, with a scroll-driven progress line
9. Trust section: statistics computed from the database, and sample reviews
10. Closing call to action
11. Footer with a large animated wordmark

**Venue page** (`/venues/[slug]`): photo, key facts, amenities, sample package rates, similar venues and a sticky enquiry panel (a bottom sheet on phones).

**Interactive features**
- **Filters** for event type, city, guest count and maximum budget. Results update instantly, and the filter state lives in the URL so a filtered view can be shared. The hero search, category cards and popular-search chips all open Explore with their filters applied.
- **Compare:** pin up to three venues and see them side by side. The best value in each row is highlighted, and totals follow the chosen guest count.
- **Cost estimator:** venue fee plus catering per plate for the chosen guest count. It uses the same formula the API stores with each enquiry.

**Enquiry flow:** name, email, phone, venue, event type, date, guest count and notes. It shows validation errors, a loading state, a success card with a reference number, and an error banner that keeps the user's input.

---

## Visual system

- **Identity:** ivory, deep forest green and gold, with an arch motif drawn from Indian architecture.
- **Background:** a slowly moving ivory-and-gold silk, drawn by a small WebGL fragment shader (no library). It renders at reduced resolution, pauses when the tab is hidden, and shows a still frame for people who prefer reduced motion. A plain gradient is the fallback.
- **Glass panels** sit behind each section's content so text stays readable over the moving background.
- **Typography:** Fraunces for display text and figures (with its optical-size and softness axes), Instrument Sans for interface text. Prices and counts use lining, tabular figures.
- **Motion:** one easing curve and a small set of durations. Sections fade in and out with CSS scroll-driven animations (opacity only, so fixed elements are unaffected), and browsers without support simply show the content.

---

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js (App Router) with React and TypeScript |
| Styling | Tailwind CSS plus plain CSS files for the design system |
| Validation | Zod (one schema shared by the browser and the API) |
| Database | PostgreSQL on Neon (serverless) |
| ORM | Drizzle ORM and drizzle-kit |
| Graphics | WebGL (a hand-written fragment shader), CSS 3D and scroll-driven animations |
| Icons and fonts | Lucide React, Fraunces and Instrument Sans through `next/font` |
| Hosting | Vercel, with the Neon integration from the Vercel Marketplace |
| Tooling | Node.js, npm, `tsx` for the seed script, ESLint |

---

## Getting started

**Requirements:** Node.js 20 or newer, npm, and a PostgreSQL database. A free Neon database works well.

```bash
git clone https://github.com/kamblerohit0508-web/venuevista.git
cd venuevista
npm install
```

1. Create a database at [neon.tech](https://neon.tech) (or add Neon to a Vercel project) and copy its connection string.
2. Copy the example environment file and set the connection string:
   ```bash
   cp .env.example .env        # on Windows PowerShell: Copy-Item .env.example .env
   ```
   ```
   DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
   ```
3. Create the tables and add the sample venues:
   ```bash
   npm run db:push
   npm run db:seed
   ```
4. Start the app:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000.

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run db:push` | Create or update tables from the schema |
| `npm run db:seed` | Insert or update the 12 sample venues (safe to re-run) |

---

## API

### `POST /api/enquiries`

Stores an enquiry for a venue.

```json
{
  "name": "Asha Patel",
  "email": "asha@example.com",
  "phone": "+91 98765 43210",
  "venueId": 1,
  "eventType": "Wedding",
  "eventDate": "2026-12-20",
  "guestCount": 180,
  "message": "Looking for an evening ceremony."
}
```

| Status | Meaning | Body |
|---|---|---|
| `201` | Stored | `{ "ref": "VV-4F29A1", "estimateLakh": 4.74 }` |
| `422` | Validation failed | `{ "errors": { "email": "Enter a valid email" } }` (one message per field) |
| `404` | Venue does not exist | error message |
| `500` | Unexpected failure | `{ "error": "..." }` |

**Validation rules:** name 2 to 80 characters; valid email; phone with 10 to 15 digits; a known venue; event type from the supported list; event date in the future; guest count between 10 and 1500; optional message up to 1000 characters.

The estimate is calculated on the server: `venue fee + guests × price per plate / 100000` (in lakh rupees). A hidden honeypot field silently discards simple bot submissions.

### `GET /api/health`

Runs a trivial query against the database and returns `{ "ok": true }`. It is used to confirm the deployment can reach the database.

---

## Database

Two tables, defined in `src/db/schema.ts`.

**`venues`:** `id`, `slug` (unique), `name`, `city`, `area`, `description`, `event_types[]`, `capacity_max`, `fee_lakh`, `price_per_plate`, `rating`, `amenities[]`, `images[]`.

**`enquiries`:** `id`, `ref` (unique), `venue_id` (foreign key to `venues.id`), `name`, `email`, `phone`, `event_type`, `event_date`, `guest_count`, `estimate_lakh`, `message` (optional), `created_at` (indexed).

Core columns are `NOT NULL`, so the database rejects incomplete rows even if the API check were bypassed.

---

## Project structure

```
src/
  app/
    page.tsx                 Landing page
    venues/[slug]/page.tsx   Venue detail page
    api/enquiries/route.ts   Enquiry API
    api/health/route.ts      Health check
    not-found.tsx, error.tsx Styled error pages
    *.css                    Design system (motion, glass, type, mobile)
  components/                Hero, PhotoRing, Categories, Explore, FilterRail, EnquiryPanel,
                             PricingEstimator, SilkBackground, Footer, ...
  lib/
    venues.ts                Venue types, data access, estimate formula
    enquiry-schema.ts        Zod schema shared by form and API
  db/
    schema.ts, index.ts      Drizzle schema and database client
scripts/seed.ts              Sample data
public/venues, public/categories   Photos
```

---

## Design and technical decisions

- **One validation schema:** the browser form and the API import the same Zod schema, so the rules cannot drift apart.
- **Server-side estimate:** the stored estimate is computed on the server, so the client cannot send a price.
- **Venues from the database:** the page reads venues at request time, and category counts, statistics and prices follow the data automatically.
- **Filter state in the URL:** filtered views are shareable, and several entry points open Explore with filters applied.
- **Glass panels drawn with a pseudo-element:** a blurred ancestor would break `position: fixed` children such as the filter sheet and compare dialog, so the blur lives on a sibling layer instead.
- **Accessibility:** semantic headings and landmarks, visible focus outlines, a skip link, labelled form fields with `aria-invalid` and live regions, 44 px touch targets, `prefers-reduced-motion` support, and a light-only colour scheme so forced dark modes do not distort the design.
- **Performance:** images go through `next/image`, the background shader runs at reduced resolution, and animation is limited to opacity and transform wherever possible.

---

## Known limitations

- Guest count is checked against venue capacity in the browser only. The API checks the allowed range but not the individual venue's capacity.
- There is no rate limiting on the API beyond the honeypot field.
- The animated background and blurred panels are demanding on older phones.
- The hero photo ring uses a fixed list of the twelve seeded venues.
- Compare selections are not saved between page loads.
- There is no admin view; enquiries can be inspected with `npx drizzle-kit studio`.
- Per the assessment brief, payments, authentication and real-time availability are out of scope.
- Testing was manual (desktop and phone browsers). There are no automated tests.

---

## Sample content and credits

- Venue names, descriptions, prices, ratings and the three reviews are **fictional sample content** for this prototype. Neighbourhoods and cities are real places, but no real business is represented.
- Package rates shown for each venue are illustrative.
- Photographs are stock images from Pexels, used for illustration only. They do not show the fictional venues. Individual photographer links were not retained.

| Used for | Photographer | Source |
|---|---|---|
| Weddings category | thevisionaryvows | Pexels, photo 33417236 |
| [The Garden Pavilion] | Stock photo from Pexels | — |
| [The Heritage Palace] | Stock photo from Pexels | — |
| [The Glasshouse] | Stock photo from Pexels | — |
| [The Royal Terrace] | Stock photo from Pexels | — |
| [The Urban Loft] | Stock photo from Pexels | — |
| [The Grand Courtyard] | Stock photo from Pexels | — |
| [The Seafront Lawn] | Stock photo from Pexels | — |
| [The Orchard House] | Stock photo from Pexels | — |
| [The Summit Hall] | Stock photo from Pexels | — |
| [The Lakeview Terrace] | Stock photo from Pexels | — |
| [The Farmhouse Lawns] | Stock photo from Pexels | — |
| [The Skyline Lounge] | Stock photo from Pexels | — |
| [Corporate category] | Stock photo from Pexels | — |
| [Birthdays category] | Stock photo from Pexels | — |
| [Engagements category] | Stock photo from Pexels | — |
| [Private parties category] | Stock photo from Pexels | — |

Fonts: Fraunces and Instrument Sans, from Google Fonts (SIL Open Font License). Icons: Lucide (ISC license).

**Design references:** no template, UI kit or third-party code was copied. For the background, button, logo and photo-ring effects I used short screen recordings of publicly shared component demos (a flowing silk gradient, a moving-border button, a cursor-reactive font weight, a letter-scatter hover and a floating photo ring) as inspiration only, and the implementations in this repository were written from scratch. The animated silk/glass background was inspired by a shiny translucent 3D gradient effect seen on a website; the exact source page was not retained. The WebGL shader in this repository is original work.

---

## AI disclosure

AI tools were used in this project, as the assessment asks me to disclose.

| Tool | Used for |
|---|---|
| **Claude Sonnet 5.5** (Anthropic, via claude.ai) | Product and UX strategy, the visual design direction and design system, writing the React/Next.js components, styles, shader, API and validation code, the data model, debugging help, copywriting, and drafting this README |
| **OpenCode (Big Pickle)** | Running commands on my machine: scaffolding the Next.js project, creating the Drizzle schema and seed script from written specifications, small text and class edits, running builds and fixing errors, and committing code |
| **Vercel and Neon dashboards** | Deployment and database provisioning (not AI) |

I reviewed the code, ran and tested it locally and on the live site, and I can explain its structure and the decisions above.

`AGENTS.md` in the repository root was added by the Next.js scaffold.
