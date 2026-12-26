# Ochre Coffee Roasters & Bakery

A multi-page specialty cafe website built with React, Vite, Tailwind CSS v4, and Framer Motion.

## Pages

- **Home (`/`)** — Editorial hero, house index strip, cafe overview, popular pours and bakes, daily pairings, 3-question drink finder, arch-framed story preview, four-stage process grid, guest notes, and visit block
- **Menu (`/menu`)** — 14 drinks and pastries with live search, category filters (`Bestsellers`, `Hot`, `Cold`, `Food`, `Veg`, `Espresso Bar`, `Slow Pour`, `Tea & Matcha`), dietary filters, and item customization modal
- **Roastery (`/roastery`)** — Single-origin explorer with SVG copper-drum roast curve telemetry, cupping profiles, and bag weight/grind selectors
- **Gallery (`/gallery`)** — Opposite-scrolling photo rows with pause control, contact sheet grid, and full-screen keyboard lightbox
- **Events (`/events`)** — Expandable gathering cards that pre-fill inquiries on the booking page
- **Story (`/story`)** — Origin narrative, farm-impact counters, commitments, harvest timeline, and team
- **Brew guide (`/brew-guide`)** — Interactive ratio calculator and live circular pour timer for Ceramic V60, AeroPress, French Press, and Ceremonial Matcha
- **FAQ (`/faq`)** — Category-filtered accessible accordion
- **Visit (`/visit`)** — Location switcher with open/closed status, WhatsApp link, reservation request form, and upcoming sessions

Includes a slide-over order bag drawer (promo code `FIRSTCUP` for 15% off) and light/dark warm neutral themes.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Notes

- Storefront details (address, phone, WhatsApp link, prices, and reviews) are sample data in `src/data/cafeData.js` and `src/components/Footer.jsx`.
- Reservation requests and pickup checkout run in client-side preview state until connected to a backend or booking API.
