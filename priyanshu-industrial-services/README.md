# Priyanshu Industrial Services — Corporate Website

Production B2B corporate web application for **Priyanshu Industrial Services** (Established 2012, Bharuch, Gujarat, India), built with React, TypeScript, Tailwind CSS, Three.js, React Router and Express.

## Features & Architecture

- **Interactive 3D Hero Visual**: Lazy-loaded procedural Three.js industrial fire hydrant riser, deluge valve, brushed brass landing valves, calibrated Bourdon pressure gauge and overhead sprinkler loop with `RoomEnvironment` PBR reflections, viewpoint inspection controls, `prefers-reduced-motion` detection and automatic static render fallback.
- **Complete Multi-Page Site**: Home, About Us, Services index + 6 dedicated service pages, Industries index + 5 dedicated industry pages, filterable Projects / Operational Scope gallery, Knowledge Centre with 8 technical fire safety guides, Contact Us, Request a Quote, Privacy Policy, Terms & Conditions and semantic 404 page.
- **Real Enquiry Backend (`POST /api/enquiries`)**: Express endpoint with input validation, rate limiting, path-confined NDJSON enquiry logging (`data/enquiries.ndjson`) and optional HTTPS webhook forwarding (`ENQUIRY_WEBHOOK_URL`).
- **Technical & Local SEO**: Unique page titles, meta descriptions, canonical URLs, OpenGraph & Twitter cards, verified JSON-LD structured data (`Organization`, `ProfessionalService`, `WebSite`, `Service`, `BreadcrumbList`, `Article`, `FAQPage`), dynamic `/robots.txt`, dynamic `/sitemap.xml`, `favicon.svg` and `site.webmanifest`.

## Installation & Development

```bash
npm install
npm run dev
```

The Express + Vite server runs on port `3000` (`http://localhost:3000`).

## Build & Production Deployment

```bash
npm run build
NODE_ENV=production npm start
```

Type-check without emitting:

```bash
npm run lint
```

## Environment Variables

Copy `.env.example` to `.env` and populate confirmed production values:

| Variable | Purpose |
| --- | --- |
| `APP_URL` | Canonical production URL used for `/sitemap.xml` and `/robots.txt` (e.g. `https://www.yourdomain.com`) |
| `ENQUIRY_WEBHOOK_URL` | Optional server-side HTTPS webhook endpoint (CRM/email automation) to receive validated enquiry payloads |
| `VITE_GA4_MEASUREMENT_ID` | Optional Google Analytics 4 measurement ID (`G-...`) |
| `VITE_GTM_CONTAINER_ID` | Optional Google Tag Manager container ID (`GTM-...`) |
| `VITE_GOOGLE_ADS_CONVERSION_ID` | Optional Google Ads ID (`AW-...`) |
| `VITE_GOOGLE_ADS_QUOTE_LABEL` | Optional Google Ads conversion label fired after confirmed enquiry submission |
| `VITE_META_PIXEL_ID` | Optional Meta Pixel ID |
| `VITE_GOOGLE_SITE_VERIFICATION` | Optional Google Search Console HTML verification token |

## Pre-Launch Verification Checklist (Important)

Update `src/data/company.ts` before publishing to production:

1. Replace `[Confirm Registered Office Street / GIDC Plot Address, Bharuch]` and PIN code with the verified Bharuch office address and set `isAddressConfirmed: true`.
2. Replace telephone, WhatsApp, email and GSTIN placeholders and set `isContactConfirmed: true` (this automatically activates `ContactPoint` telephone/email fields in JSON-LD).
3. Add verified Google Business Profile and social links in `src/data/company.ts`, and embed your verified Google Maps pin on `src/pages/Contact/ContactPage.tsx`.
4. Replace representative capability photographs on `/projects` and `/about` with approved company/site photographs, and publish client logos only after obtaining written client approval.
5. Submit `https://<your-domain>/sitemap.xml` in Google Search Console after configuring `APP_URL`.
