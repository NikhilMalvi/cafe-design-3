# Ochre Coffee Roasters & Bakery

A multi-page specialty cafe website built with React, Vite, Tailwind CSS v4, Framer Motion, and GSAP ScrollTrigger.

## Design & Motion

- **Warm dual theme** — Cream (`#FFF4E6`), Espresso (`#2B1B12`), Burnt Orange (`#B4471F`), Honey (`#F2B441`), Cherry (`#7A1F2B`), and Sage (`#2F5A45`), with an instant light/dark toggle
- **Typography** — `Bricolage Grotesque` display headings, `Figtree` body copy, and `JetBrains Mono` telemetry
- **Animations** — Espresso curtain route wipe, scroll-filling hero SVG coffee cup with wave crema, floating parallax beans, scroll-velocity cherry marquee (reverses on upward scroll with pause toggle), 3D tilt bestseller cards, fanning combo deck, 3D flipping drink finder quiz with layered glass & bean confetti, expanding arch story frame, GSAP pinned horizontal bean-to-cup journey, flying coffee-bean cart arc, wavy espresso footer with bouncing map pin

## Pages

- **Home (`/`)** — Full-bleed parallax hero, cherry velocity strip, self-drawing icon cards, 3D tilt bestsellers, time-aware daily pairings, 3-question coffee quiz, arch story preview, GSAP horizontal bean-to-cup journey, swipeable guest notes, and visit block
- **Menu (`/menu`)** — 14 items with live search, FLIP category filters (`Bestsellers`, `Hot`, `Cold`, `Food`, `Veg`, `Espresso Bar`, `Slow Pour`, `Tea & Matcha`), dietary filters, customization modal, flying bean cart feedback, and sticky mobile bag bar
- **Roastery (`/roastery`)** — Single-origin explorer with interactive hover-scrub Copper Drum Telemetry roast curve crosshair, cupping profile bars, and bag weight/grind selectors
- **Gallery (`/gallery`)** — Opposite-scrolling photo rows with pause control, contact sheet grid, and full-screen keyboard lightbox with frame counter
- **Events (`/events`)** — Deep-cherry flipping date badges, expandable details, and booking inquiry deep-links to `/visit`
- **Story (`/story`)** — Origin manifesto, farm-impact counters, commitments, scroll-linked vertical harvest timeline, and team cards
- **Brew Lab (`/brew-guide`)** — Interactive ratio calculator, circular honey SVG timer with orbiting progress marker, live flow rate (`ml/s`), clickable pour stages, and copy-recipe button
- **FAQ (`/faq`)** — Category-filtered accessible accordion
- **Visit (`/visit`)** — Location switcher with open/closed status, WhatsApp link, floating-label reservation form with shake validation and steam confirmation graphic, and upcoming sessions

Includes a slide-over order bag drawer (promo code `FIRSTCUP` for 15% off).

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
