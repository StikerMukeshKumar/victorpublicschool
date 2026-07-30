# Victor Public Sr. Sec. School — Website

A premium, animated school website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **GSAP** (ScrollTrigger), **Lenis** smooth scroll, **Framer Motion**, and **Swiper**.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm start
```

> **Note on fonts & images:** This project loads **Poppins** and **Playfair Display** via `next/font/google`, and gallery/staff photos from `images.unsplash.com`. Both require an internet connection the first time you run `npm run dev` / `npm run build`. `next.config.ts` already whitelists `images.unsplash.com` for `next/image`.

## What's inside

| Section | File |
|---|---|
| Fullscreen loader (logo + progress bar) | `src/components/Loader.tsx` |
| Sticky glass navbar | `src/components/Navbar.tsx` |
| Hero with parallax, particles, magnetic CTAs | `src/components/Hero.tsx` |
| About (mission/vision/history tabs + animated counters) | `src/components/About.tsx` |
| Facilities feature-card grid | `src/components/Features.tsx` |
| Horizontal-scroll campus gallery + fullscreen modal | `src/components/Gallery.tsx` |
| Academics timeline | `src/components/Academics.tsx` |
| Faculty cards | `src/components/Staff.tsx` |
| Admission CTA, process, documents, inquiry form | `src/components/Admission.tsx` |
| Achievements grid | `src/components/Achievements.tsx` |
| Auto-sliding testimonials | `src/components/Testimonials.tsx` |
| Events & news cards | `src/components/EventsNews.tsx` |
| Scrolling notice board ticker | `src/components/NoticeBoard.tsx` |
| Facilities icon grid | `src/components/Facilities.tsx` |
| Contact (map + form) | `src/components/Contact.tsx` |
| Footer + back-to-top | `src/components/Footer.tsx` |
| Global mouse-follow glow | `src/components/CursorGlow.tsx` |

All editable content (school name, stats, gallery items, staff, testimonials, events, notices, facilities) lives in **`src/data/school.ts`** — edit that one file to rebrand the site for a different school or update copy.

## Design tokens

Defined in `src/app/globals.css`:

- **Royal Blue** `--royal: #1a3a8f` / deep `--royal-deep: #0a1a3d`
- **Gold** `--gold: #d4a94f` / light `--gold-light: #f0d999`
- **Cream** background `--cream: #faf9f6`
- Display type: **Playfair Display** · Body type: **Poppins**
- Glassmorphism utilities: `.glass`, `.glass-dark`

## Swapping in real photos

Replace the Unsplash URLs in `src/data/school.ts` (`GALLERY`, `STAFF`, `EVENTS`, hero/about images) with your own — either:
1. Host them yourself under `public/images/` and reference `/images/your-file.jpg`, or
2. Point to another remote host (add its domain to `remotePatterns` in `next.config.ts`).

## Accessibility & performance notes

- Keyboard navigation (Esc / ← / →) and focus-visible outlines are implemented on the gallery modal and interactive controls.
- `prefers-reduced-motion` is respected globally in `globals.css`.
- Images use `next/image` for automatic optimization and lazy loading (hero image uses `priority`).
