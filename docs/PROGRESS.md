# Nitin Logistics — Development Progress

Updated: 25 December 2026 | Authoritative Baseline: Dec 25, 2026 PRD + v4.1

## Completed (Dec 25 PRD Pass)
- **B1 — Hero button visibility:** Increased hero bottom clearance above the overlapping intro sheet and mobile bar (`pb-28 sm:pb-24 lg:pb-24`), added `@media (max-height: 760px)` display scaling in `global.css`, and reduced intro overlap to `-mt-6 sm:-mt-8 lg:-mt-10` in `IntroPanel.astro`.
- **B2 — Remove developer map note:** Removed the staging attribution note from `CoverageSection.astro`; all 36 states/UTs remain mapped. (Official external boundary sign-off still pending pre-launch.)
- **B3 — Align 16 FT and 19 FT copy:** Updated `16ft` and `19ft` descriptions and body labels in `site.ts` to describe open-body tarpaulin and high-side-rail trucks matching their photographs.
- **B4 — Hide unverified fleet specs:** Set unverified `dimensions` and `payload` to `null` in `site.ts` and hid those rows in `FleetSelector.astro` until real numbers are supplied.
- **B5–B9 — Navigation, hash restore, hero film visibility, CFT copy, logo size:**
  - Enlarged header logo (`h-11 sm:h-12 md:h-[52px]`) and added solid dark backdrop on scrolled header + `scroll-margin-top: 7.5rem`.
  - Restored scroll position on initial page load for URL hashes (`/#clients`, etc.) in `hero-motion.ts`.
  - Lightened hero video CSS grading and edge vignette (`global.css`) so highway trucks read clearly.
  - Updated CFT prompt text in `QuoteSection.astro` to plain `"Enter volume in CFT"`.
- **F2–F4 — Mobile action bar, Route-first flow, Tracking:**
  - Added safe-area bottom inset padding on the fixed mobile action bar (`FloatingNav.astro`).
  - Moved `CoverageSection` above `QuoteSection` in `index.astro` so route checking prefills `#quote`.
  - Added `trackEnquiry` (`dataLayer` + `nl:track` events) for `call_tap`, `whatsapp_tap`, and `quote_submit` in `hero-motion.ts`.

## Verification
- `npx tsc --noEmit`: `exit 0`
- `node --test tests/enquiry.test.mjs`: `3/3` passed
- `npm run build`: `4.83s` (`dist/_astro/index...js` `47.58 kB` gzip)
- Preview running locally at `http://127.0.0.1:4321/` and tunneled at `https://surrounding-attachments-faces-assigned.trycloudflare.com`.

## Open Blockers / Decisions Required for F1 & Launch
1. Hosting target & Astro adapter choice (for Astro Actions / server route `F1`).
2. Confirmed recipient email & WhatsApp/dispatch confirmation for automated lead delivery.
3. Real internal dimensions & payload numbers per vehicle class (to re-enable `B4` fields).
4. Written permission on file for client logos & Sapphire Foods certificate, plus official India boundary verification sign-off.
