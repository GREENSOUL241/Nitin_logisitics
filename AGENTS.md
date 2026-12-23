# Nitin Logistics — Engineering & Design Rules

## Project Scope (Phase 1 Prototype)
This repository currently contains **Phase 1 only**: the cinematic homepage hero prototype and its seamless scroll-driven transition into the overlapping company introduction panel. Do not add remaining homepage sections (services grid, coverage checker, fleet cards, quote form, footer) until Phase 1 is explicitly approved.

## Brand Identity & Tokens (from PRD v3.0)
- **Company**: Nitin Logistics, Bhiwandi, Maharashtra (established 2012)
- **Founder**: Mr. Baijnath Tirth Sahani
- **Fleet**: 21 self-owned MH-04 vehicles with All-India Permits (placeholder confirmation pending per PRD §16)
- **Coverage**: 21 states and union territories
- **Tagline**: Moving Businesses Forward. Reliable Transportation & Logistics Solutions Across India.
- **Colors**:
  - Navy: `#0B1623`
  - Deep Navy / Void: `#060D16`
  - Orange: `#F5821F`
  - White: `#FFFFFF`
  - Surface: `#F8FAFC`
  - Body text (light): `#475569`
  - Muted text on navy: `#94A3B8`
- **Fonts**: Self-hosted `Barlow Condensed` (headings, display) and `Inter` (body, UI) via `@fontsource`. No external font CDNs.

## Media Placeholder Status
- Authentic Nitin Logistics highway fleet video was **not supplied** in the workspace.
- Temporary licensed placeholder video in use: `frontend/public/media/hero-truck-placeholder.mp4` — **Mixkit #1919 ("Trailers on a foggy road")**, licensed under the Mixkit Stock Video Free License (`https://mixkit.co/free-stock-video/trailers-on-a-foggy-road-1919/`).
- Hero poster (`hero-poster.jpg`) and dispatch hub still (`intro-fleet-hub.jpg`) are temporary concept renders to be replaced with approved, unedited client photography prior to launch (PRD §16).

## Motion & Accessibility Rules
- Progressive video loading: poster image renders immediately; HTML5 `<video>` loads asynchronously and cross-fades in cleanly.
- Provide an accessible pause/play control (`aria-pressed`, keyboard operable) and static fallback.
- Respect `prefers-reduced-motion: reduce`: disable parallax, scrubbed video scaling, and entrance expansion; display the poster/video cleanly without disorienting motion.
- Keep all headline copy, navigation, and CTAs visible and accessible even if JavaScript fails or animations are disabled (progressive enhancement).
- Do not obscure trucks with heavy dark overlays or cramped boxes.

## Verification
- After edits, run `npm run build` inside `frontend/` and verify zero TypeScript/Astro errors.
- Test live scrolling, hover transitions, video playback/pause, reduced-motion, and desktop/tablet/mobile viewports.
