# Nitin Logistics — Product Requirements Document v4.0
**23 December 2026 | Development baseline for next iteration | Launch approval pending**

## 1. Purpose and decisions
Build an original, cinematic, SEO-first B2B logistics website for Nitin Logistics, Bhiwandi, Maharashtra. Founded in 2012 by Mr. Baijnath Tirth Sahani. Working business data: 21 self-owned MH-04 vehicles and 21 covered states/UTs; verify permits, fleet and all operational claims before launch. Primary outcomes: qualified quote requests, direct calls and WhatsApp enquiries. Target 10,000 monthly visitors, with capacity planning toward 100,000. Target enquiry initiation under 30 seconds on a mobile phone. Never promise search rankings or real-time availability.

This version supersedes v3.0, preserves the approved visual direction from the existing Antigravity prototype and adds optional CFT estimation. It replaces SQLite with PostgreSQL, adopts controlled cinematic motion, and recommends hybrid deployment. Production hosting choice and client assets remain sign-off items. Do not restart the existing project.

**Users:** supply-chain managers seeking proof and service detail; dispatch coordinators seeking vehicle/lane information; SME owners seeking quick quotes; staff following up leads. No visitor login. Staff access is private.

**Scope:** V1 public site, five service templates (warehouse page published only after verification), interactive fleet, dual-end coverage checker, optional CFT, enquiry persistence, staff dashboard, SEO, accessibility and operational testing. V1.1 verified corridor pages and Hindi; V1.2 CMS, Google Sheets integration and blog; V2 consignment tracking, freight calculator and later customer portal. No chatbot, payments, ERP, live GPS, driver app or automated bookings in V1. CFT is volume estimation, not a freight-price calculator.

## 2. Sources of truth and status
- Business baseline: supplied v3.0 PRD (copy in this folder). V4 overrides contradictory instructions; retain verified original business facts.
- `../design/REFERENCES.md`: annotated supplied screenshots and frames from MVP reference recording. Reference material only, not publishable assets.
- `../patch/`: corrected starter replacement for the supplied `NextSections.astro`, existing draft assets/map and unit tests. Not a complete site or verified production build.
- Existing hero and introduction screenshots show a working-looking visual prototype, but the actual source, runtime and backend were not supplied. Verify in repository before changing anything.
- No internal implementation notes, prototype scope blocks, placeholder coordinates, pending verification captions or replay-hero controls in public production UI. Keep progress in docs.

## 3. Experience and design system
The target is industrial editorial, not vertical presentation slides: continuous visual narrative, asymmetric composition, strong imagery, carefully layered panels, contrasting dark and light surfaces, generous but purposeful spacing. Use the reference's visual principles, never its proprietary assets, branding or exact layout.

| Token | Requirement |
|---|---|
| Colours | #0B1623 navy; #F5821F orange; #FFFFFF; #F8FAFC; #475569 text; #94A3B8 muted on navy. Dark text on orange; darker orange for small text on white. |
| Typography | Self-hosted licensed Barlow Condensed headings, Inter body. Body 16–18px. Hero fluid clamp ~44–128px; tune to fit short viewports, not arbitrary fixed sizes. Section headings 36–80px. |
| Grid | 12 columns desktop, max content 1440px; 4/8px spacing system; 16–24px mobile gutters. Breakpoints 640/768/1024/1280px. |
| Surfaces | Predominantly flat editorial panels; restrained radius 4–12px, larger rounded photograph only where purposeful. Limit glass/shadows to navigation and enquiry panel. |
| Motion | 150–350ms UI transitions, 500–900ms selected cinematic reveals; no scroll hijacking, no mandatory preloader, no continuous decorative motion. CSS first, GSAP/ScrollTrigger only for measured needs. |
| Accessibility | WCAG 2.1 AA minimum; visible focus; 48px primary touch targets; keyboard menus/dialogs; reduced-motion fallback; no hover-only controls; no scroll traps. |

Global floating navigation: separate logo, central Overview/Services/Fleet/Coverage/Industries/About (overflow menu if necessary), and dispatch/quote module. Logo home link, real navigation URLs, active page indication, scroll offsets; header must not cover eyebrow or focus targets. Contact and quote available in at most two actions. Mobile: compact header, accessible drawer, fixed Call/WhatsApp/Quote bar with safe-area padding; ensure it never covers content, controls or keyboard focus. Use all three co-equal dispatch lines, never silently choose one.

## 4. Homepage — approved sequence and acceptance criteria

### H01 — cinematic moving hero
![Current hero screenshot](../design/references/01-current-hero.webp)
![MVP motion reference frame](../design/references/mvp-10s.webp)
Preserve three-part floating navigation and brand typography. Improve current hero: headline about 15–20% smaller as an initial experiment, actual size responsive; use short-screen rules, ensure main CTA visible at 1366×768 and 1440×900 without scrolling, no clipping or overlapping header. Move content toward lower left, prominent truck on right, use localized left gradient instead of uniformly obscuring footage. Main heading communicates transport business; recommended headline remains “MOVING BUSINESSES. FORWARD.” with factual Bhiwandi freight description. Primary Get a Freight Quote, secondary Explore Services or Talk to Dispatch. Real contact links.

Use an original or licensed 8–12s seamless muted video with truck prominent in composition, slow tracking or orbital camera footage (not a static image transformed and called video). WebM/MP4 with poster, `muted playsinline loop`, pause/play control, no sound. Poster is visible immediately; defer video fetch/play until appropriate, skip autoplay on reduced motion and where data-saving is detectable. If autoplay fails, poster remains. Optional quick expanding frame entrance (≤900ms), never hides navigation or delays access. Pointer parallax restrained and desktop only. No reused MVP video. Acceptance: play/pause and fallback work; controls and primary copy visible from first render; no layout shift; no overlay text in production about temp footage.

### H02 — overlapping introduction and credibility
![Current introduction](../design/references/02-current-introduction.webp)
Retain “BUILT ON OUR OWN AXLES. DRIVEN BY ONE PROMISE.” and white panel overlapping the hero. Tighten excessive vertical space; make heading/paragraph balance consistent. Replace 24/7 with **03 DIRECT DISPATCH LINES**; other metrics 21 owned vehicles, 21 covered regions, 2012 established subject to client verification. No broker-free statement without confirmation. Use static truthful numbers (reveal optional). No unconfirmed permit claims live. Keep intro short and About link clear.

### H03 — fleet image transition
![Current fleet transition](../design/references/03-fleet-transition.webp)
Wide photographic interlude, authentic fleet rather than imagined warehouse. Use subtle scroll scale/crop only, caption remains readable; connect directly to services. Placeholder images confined to staging. Remove visible Phase 1 prototype scope block and Replay Hero button (see design references). Do not repeat this photo unnecessarily.

### H04 — stacked services
![MVP service composition reference](../design/references/mvp-20s.webp)
Desktop: sticky editorial heading/photo left, layered numbered service panels right. Next panel naturally overlaps previous while scrolling; native scrolling and bounded sticky positioning, no pinned dead space. Each contains one concise description, image, dedicated `/services/...` link and optional quote link. Mobile/reduced motion/short viewport: natural stacked content; no occluded keyboard targets. Services: FTL, PTL, container, cold chain and approved warehouse support. No unsupported guarantees about theft, temperature or transit. Test focus and scrolling in both directions; if CSS sticky causes obstruction, disable it rather than compromising access.

### H05 — automotive fleet selector
Six options: Pickup, 16 FT, 19 FT, 20 FT, 22 FT, Reefer. Large selected vehicle photo, short use description, verified internal L×W×H, payload, door aperture and refrigeration capabilities where supplied. Display “Confirm with dispatch” for unavailable specs in staging; omit unconfirmed numeric specs in production. User-controlled tabs/buttons with visible selection; keyboard and touch; no automatic slider. Progressive enhancement: vehicle descriptions and links available without animation/JS where feasible. Quote This Vehicle prefills vehicle enum. Full Fleet links to `/fleet`. Do not fabricate specs or image labels.

### H06 — coverage + route checker
Dark map-led composition with readable legend, Bhiwandi anchor only after geographic verification, selection feedback. Accessible form is primary; map is complementary, not the only control. Provide readable all-region list. Map data provenance, license, boundaries and marker position require verification; hide unapproved geometry in production. Both ends evaluated, no real-time routes or vehicle availability. Place an early hero/header link to coverage so visitors need not scroll through whole homepage. See section 6.

### H07 — industries
Asymmetric photo-led editorial grid: food/restaurant equipment, commercial kitchen equipment, industrial machinery, FMCG, general cargo. Short explanations and relevant service links; authentic or licensed illustrative media identified appropriately. Avoid repetitive identical card sizes and generic icon blocks.

### H08 — clients and recognition
![MVP photographic social proof reference](../design/references/mvp-30s.webp)
Wide warehouse/fleet photo with readable approved logo tiles and balanced negative space. PHAB, Sapphire Foods, Middleby Celfrost, RATIONAL, STEELKRAFT (verify spelling), Pharmacare. Display only with permission. Include trademark attribution. Recognition heading “Recognised by Sapphire Foods”; certificate does not establish a ten-year partnership. Accessible lightbox: open via button, focus inside, Esc/close, restore focus. No unapproved testimonials or fabricated star ratings. Hide if evidence unavailable.

### H09 — process and FAQs
Compact process: Enquiry → Quotation → Vehicle assignment → Pickup → Delivery. Concise accessible FAQ using native details/summary, verified answers. No separate long Why Us section: integrate evidence into intro, services and fleet. Avoid duplicating all content across pages.

### H10 — dark quote and optional CFT calculator
![Preferred quote form visual](../design/references/05-target-quote-form.webp)
Follow screenshot composition: centered “Tell us about your route.”, short intro, dark navy form surface with orange CTA, two columns desktop, one column mobile. Keep required fields prominent, optional CFT in an expandable panel. Replace screenshot's required truck selection with optional selection. No generic glass overload; maintain contrast, clear visible labels, focus, field errors, and 48px controls. See section 7 for functional spec.

### H11 — cinematic closing/footer
![MVP footer reference](../design/references/mvp-48s.webp)
Use authentic or licensed fleet photo and readable dark overlay, contact details, service/navigation columns, privacy, back to top, oversized brand wordmark if appropriate. No fake social links. Footer accessible and not dependent on animation.

## 5. Public sitemap and content
13 planned public routes, plus 404 and private staff routes; warehouse route conditional. Use real URLs, not text-intercepting global click handlers.

| Path | Role / initial search hypothesis |
|---|---|
| `/` | Transport company in Bhiwandi; brand, proof, services and conversion |
| `/services` | Service directory with useful summaries |
| `/services/full-truck-load` | FTL transport from Bhiwandi |
| `/services/part-truck-load` | PTL transport from Bhiwandi |
| `/services/container-transport` | Container transport Bhiwandi |
| `/services/cold-chain` | Reefer transport Bhiwandi |
| `/services/warehousing` | Warehouse loading support; publish only after approval |
| `/fleet` | Truck transport options in Bhiwandi |
| `/routes` | Geographic coverage and route enquiry |
| `/industries` | Sector-specific requirements |
| `/about` | Company story and verified evidence |
| `/contact` | Contact, dispatch and quote form |
| `/privacy` | Collection, use, sharing, retention and deletion policy |
| `/404` | Helpful navigation; return real HTTP 404 for missing URLs |
| `/admin`, `/admin/login` | Private staff interface; noindex and authentication |

Every service page: specific H1, service overview, suitable cargo, verified constraints and vehicle options, process, related services, FAQs and quote CTA. Keyword targets are hypotheses, not researched volumes. Validate wording and intent before final copy. Keep dedicated content useful and distinct; no mass-produced corridor pages. Shared components and one source for company info, regions, fleet and phone numbers.

## 6. Coverage checker rules (FR-COV)
Inputs origin state/UT (Maharashtra default), optional origin city (Bhiwandi default), destination state/UT (required), optional destination city and vehicle. State selection stores unique canonical ID, not just status. Clear stale results when inputs change. Decision order: missing selection → prompt; either unsupported → outside standard coverage; else either unknown/unconfirmed → contact dispatch; else both covered and same city + same state → local transport, contact dispatch; else within standard coverage, confirm lane. Provide Quote and WhatsApp actions for all valid results; prefill selected origin/destination/vehicle. Never claim lane availability or recommend truck based on region alone.

**Covered (21):** Maharashtra, Gujarat, Goa, Karnataka, Kerala, Tamil Nadu, Andhra Pradesh, Telangana, Madhya Pradesh, Chhattisgarh, Odisha, West Bengal, Jharkhand, Bihar, Uttar Pradesh, Rajasthan, Delhi, Haryana, Punjab, Himachal Pradesh, Uttarakhand.
**Outside standard coverage (12):** Jammu and Kashmir, Ladakh, Sikkim, Arunachal Pradesh, Assam, Nagaland, Meghalaya, Manipur, Tripura, Mizoram, Andaman and Nicobar Islands, Lakshadweep.
**Unconfirmed (3):** Chandigarh, Puducherry, Dadra and Nagar Haveli and Daman and Diu.
Maintain all 36 in one verified settings source, independent of map geometry. Unknown ID is invalid input, never silently considered covered. Test all 36×36 combinations and priority rules; state coverage not permission or specific route guarantee.

## 7. Quote and CFT (FR-LEAD / FR-CFT)

| Field | Validation |
|---|---|
| Name | Required, trimmed 2–80 characters; support legitimate Unicode names |
| Mobile | Required Indian mobile, 10 digits starting 6–9; display +91 separately, normalize server-side |
| Pickup, delivery | Required, each trimmed 1–120 chars; accept city/state/PIN text, no false location validation |
| Vehicle | Optional enum `pickup`, `16ft`, `19ft`, `20ft`, `22ft`, `reefer`; default not sure |
| Weight | Optional numeric kg (0.01–1,000,000); display kg, allow conversion from tonnes in future |
| Cargo notes | Optional ≤500 chars |
| Volume | Optional union: null, direct CFT, or dimensions mode |
| Honeypot | Hidden `confirm_business_email`, reject/drop without accepting a lead or showing false saved status |

### CFT calculator — new V1 feature
Two mutually exclusive input modes and Skip option. Default Skip. Total CFT mode accepts known positive volume. Dimensions mode accepts L, W, H, unit (ft/in/cm/m), quantity of identical packages (integer 1–10,000). Convert to feet then multiply L×W×H×quantity. Use conversion factors: ft=1; in=1/12; cm=1/30.48; m=1/0.3048. Accept estimated volumes 0.001–1,000,000 CFT; reject zero, negative, non-finite, incomplete or excessive input. Display up to 3 decimals, store server-recomputed value with adequate precision. All bounds are proposed validation limits, not fleet capacities. Inactive inputs disabled and not validated/sent. Switching modes recalculates; opening optional details must not require data unless a mode selected. Example: 10×6×5 ft = 300 CFT; 2 identical packages = 600 CFT. 24×36×48 inches ×2 = 48 CFT. No need for users to compute manually.

Show an estimate live, no network call on each keystroke. No auto vehicle selection, guaranteed fit or price. Until verified usable internal volumes/payload/door dimensions exist, display “Dispatch will confirm truck fit.” Later, optional comparison may show only a **volume-based indication**: cargo volume vs verified usable volume, explicitly subject to payload, individual item geometry, stacking, loading access, refrigeration and legal limits. No red/green definitive suitability from CFT alone. Multiple different-size packages are a future enhancement; user may enter known aggregate CFT in V1. Save calculation mode, original inputs/unit/count and recomputed CFT; show on staff detail, email, CSV and optional WhatsApp prefill. Provide clear privacy notice.

### Submission and recovery
Required fields alone must submit successfully; never force vehicle, weight or CFT. One POST `/api/leads`; disable submit while pending, prevent concurrent clicks, preserve values on failure; no PII in URL/localStorage/analytics. Generate idempotency key per unchanged submission and reuse for retry. Backend also deduplicates normalized identical payload within 10 minutes; do not collapse different cargo/route enquiries. Success only after committed lead+email job and validated response `accepted:true` + reference. Show reference and WhatsApp follow-up. For explicit rejection show field errors; for timeout/connection ambiguity say “We could not confirm your enquiry was saved” (may have committed). Retry same key, or choose any dispatch number. Do not claim no lead was saved when outcome unknown. WhatsApp/call clicks are not database leads. Accessible status, clear errors, no fake progress.

**Dispatch:** +91 95036 21055, +91 88303 96911, +91 87667 20671; equal choices for tel and wa.me. Email `nitinlogistics1977@gmail.com`. User explicitly chooses number before handing typed details to WhatsApp; no automatic external send. Link buttons are real and labelled. Do not store or send typed information elsewhere without user action.

## 8. Backend and data architecture
Astro SSG + TypeScript + Tailwind; scoped CSS and minimal native JS, GSAP optional. FastAPI + Pydantic, SQLAlchemy 2 + Alembic, PostgreSQL + Psycopg 3, connection pooling and UTC timestamps (display Asia/Kolkata). Docker Compose for backend, DB and durable worker. No Redis/Kubernetes/React/Next.js without justified approval. Use versioned migrations and environment-based secrets. Frontend receives no DB credentials.

| Table | Main fields / invariants |
|---|---|
| leads | UUID PK; unique reference; normalized name/mobile, pickup/delivery, vehicle enum, weight_kg numeric, cargo, volume mode/raw dimensions/unit/quantity + volume_cft numeric; status; follow_up_at; created_at, updated_at; index status/date/follow-up |
| lead_events | Lead FK, staff FK nullable for system, type, old/new status or note, timestamp; delete with lead per retention policy |
| email_queue | Unique lead/job generation, state pending/processing/sent/failed, attempts, next_attempt_at, lease_until, last_error sanitized, sent_at; indexed pending jobs |
| idempotency | Unique key, payload hash, lead FK, created_at/expiry; reject same key with different payload, retain at least 24h; no raw PII in key |
| users | UUID, unique normalized username, Argon2id hash, role admin/staff, active, created_at, last_login_at |
| sessions | Hashed random token, user FK, creation, absolute/idle expiry, revoked_at |
| audit_log | Actor, action, entity ID, timestamp, sanitized metadata; no passwords/session tokens/PII |
| rate_limits | Hashed identifiers + time buckets or equivalent durable shared limiter; TTL cleanup |

Lead and email job written atomically. Normalize field whitespace, canonical enums and volume; server recomputes CFT, rejects malformed fields, unknown keys and out-of-range values. Transactional dedup via advisory lock or equivalent concurrency-safe unique reservation over normalized payload hash; compare within rolling 10 min. DB sequence/UUID-backed reference generation; no count()+1. No secret or PII-bearing logs. Use UTC for storage. Document SQL schema and migrations before implementing backend; include downgrade/rollback plan.

### API contract (same-origin preferred)
`POST /api/leads` JSON example (test data only):
```json
{"name":"Example Customer","mobile":"9876543210","pickup":"Bhiwandi, Maharashtra","delivery":"Pune, Maharashtra","vehicle":null,"cargo":"Packaged goods","weight_kg":1200,"volume":{"mode":"dimensions","length":10,"width":6,"height":5,"unit":"ft","quantity":2},"confirm_business_email":""}
```
Direct volume variant: `{"mode":"total","total_cft":650}`. Omitted/skipped volume null. `Idempotency-Key` header required, UUID or bounded equivalent. Response 201 created or 200 deduplicated: `{"accepted":true,"reference":"NL-0001","duplicate":false}` (duplicate true on replay). Only committed acceptance gets this shape. 400 invalid request, 409 idempotency conflict, 422 validation with safe per-field errors, 429 rate limit + Retry-After, 503 unavailable; consistent sanitized error envelope `{ "error": {"code":"...","message":"...","fields":{}} }`; no raw traceback. Limit request body to 16 KB. Browser patch uses generic failure messaging until backend field mapping integrated; complete field-specific UX before release.

| Method/path | Purpose / authorization |
|---|---|
| GET `/api/health` | Minimal public readiness, no queue contents or secrets; private monitor for email health |
| POST `/api/admin/login`, `/api/admin/logout` | Login/logout; CSRF and throttling |
| GET `/api/admin/me` | Current staff session |
| GET `/api/admin/leads?status=&from=&to=&q=&page=&size=&sort=` | Authenticated filtered pagination; max 100/page; allowlisted sorting |
| GET/PATCH `/api/admin/leads/{id}` | Authenticated detail/status/follow-up with concurrency version check |
| POST `/api/admin/leads/{id}/notes` | Authenticated note |
| POST `/api/admin/leads/{id}/retry-email` | Authenticated retry, audit and deduplicate active jobs |
| GET `/api/admin/leads.csv` | Authenticated filtered export, formula injection prevention |
| POST `/api/admin/users`, PATCH `/api/admin/users/{id}` | Admin only provisioning/disable/role updates; no self escalation |
| POST `/api/admin/password` | Authenticated password change, revoke other sessions; recovery by authorized admin/CLI |

### Email worker
Gmail SMTP with app password if available, or approved transactional provider. Save email job before responding. Claim jobs atomically (`FOR UPDATE SKIP LOCKED` or equivalent) with lease recovery; retry after 1m/5m/30m/2h/12h after failures; final failure visible on dashboard and private monitoring. SMTP acknowledgement uncertainty may duplicate email; tolerate duplicates with reference. Manual retry audited and not concurrent. Lead remains saved if email provider down. No personal data in infrastructure error logs.

## 9. Staff dashboard and security
Private accessible desktop/mobile UI, practical rather than cinematic. Counts total/New/Contacted/Quoted/Won/Lost; filters status/date/search/sort, pagination; details incl CFT raw inputs and computed volume, weight, contact actions, staff notes, follow-up dates, due today using IST, status history, email status/manual retry. Export current filtered results; sanitize spreadsheet cells beginning with `=`, `+`, `-`, `@` or leading control/whitespace followed by formula characters; correct CSV escaping. Calls/WhatsApp clicks tracked separately; never label them confirmed leads. Admin role manages staff; staff handle enquiries; authorization server-side on every request. Account recovery CLI/admin flow, no public signup; disable revokes sessions. Bootstrap admin from secret/interactive command, no default credentials.

Argon2id, secure HttpOnly SameSite cookies, opaque random token hashed at rest, 30m idle and 12h absolute expiry (proposed), rotation at login, logout revoke, CSRF tokens + Origin checks for state changes, strict same-origin or explicit CORS allowlist, no wildcard credentials. Rate limit login and public forms, use trusted proxy config and privacy-aware identifiers; adjust under monitored abuse (initial 5 login attempts/15min per account and IP, 5 quote attempts/10min per IP with accessible fallbacks). Parameterized queries, output escaping, CSP compatible with chosen analytics, HSTS after HTTPS validation, Referrer-Policy, frame restrictions. Secrets ignored by Git, backups encrypted, least privilege DB roles and network-private DB, TLS. MFA recommended before wider staff access. /admin and /api no-store and Cloudflare bypass; staging protected and noindex; noindex not a security control. Privacy policy must reflect actual implementation and client-approved applicable obligations; proposed lead retention 24 months, scheduled deletion and verified deletion request workflow; backups expire per policy and restores replay deletion records. Audit activity, restrict logs/access, no PII to GA4 or URL query strings. Obtain client sign-off for retention, data processor choices, consent/analytics rules and email policy.

## 10. SEO, performance and accessibility gates
Astro static HTML for main content/links, semantic landmark/heading hierarchy, one descriptive H1, unique metadata and canonical URL per route, social previews, robots.txt and XML sitemap for public published canonical 200 pages only, permanent redirects on changes, internal service/fleet/coverage/contact links and breadcrumbs. JSON-LD Organization/LocalBusiness only with verified business details, Service and BreadcrumbList where appropriate; FAQ markup only for actual visible content, no guarantee of rich results. Verify Search Console and eligible Google Business Profile matching name/address/phone. No fake reviews, doorway pages, unsupported service claims or hidden keyword text. GA4 events `submit_quote_enquiry` only on confirmed accepted lead (avoid duplicate event), `interact_route_checker`, `click_dispatch_call`, `click_dispatch_whatsapp`; no phone/name/route free text/PII in analytics; use approved consent settings. Monitor impressions, clicks, organic traffic and accepted enquiries separately; baseline after launch, monthly review; no promised ranking.

| Metric | Target / measurement |
|---|---|
| CWV | LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at p75 real users when enough data |
| Lab | Lighthouse mobile Performance/Accessibility ≥90, Best Practices/SEO ≥95 on key pages; median 3 controlled runs |
| JS | Initial public JS ≤50KB compressed excluding analytics; optional lazy motion chunk measured separately (proposed ≤75KB compressed total first-page JS excluding analytics). Any exception documented and approved |
| Images | WebP/AVIF responsive srcset with dimensions; hero poster ≤200KB target, other images ≤120KB target; lazy below fold; visual quality checked |
| Video | Proposed desktop web loop ≤3MB, mobile ≤1.5MB or poster only; defer, no blocking LCP; pause offscreen where feasible |
| API | p95 quote accepted response <500ms excluding email on representative server; test 50 concurrent mixed users, no unexpected errors |
| Accessibility | Manual keyboard, focus order, dialogs, touch, contrast, reduced motion and screen reader spot-check; no horizontal overflow at 320px |

## 11. Deployment and recovery
Recommended hybrid: Astro static frontend on Cloudflare static hosting/CDN, API + admin + worker + PostgreSQL on dedicated computer via Cloudflare Tunnel and Caddy, with a same-origin edge proxy or explicitly reviewed split-origin configuration. Prefer same-origin `/api` and `/admin` routing; static host must not swallow API 404s or cache private routes. Debian Stable or Ubuntu LTS supported; final OS not a performance dependency; containerized services portable. User expressed interest in alternatives to Ubuntu; Debian is proposed, not finalized. Fully self-hosted remains a client-approved alternative, managed VPS/backend/database if uptime or workload demands. Keep cloud service limits and costs verified before deployment. Public site can remain online during local outage; quote API unavailable, direct phone/WhatsApp remain. No 99.9% guarantee on single computer.

4 cores, 8GB RAM, SSD, wired internet as starting hardware; measure. UPS for server/router, boot/restart policy, no sleep, automatic service recovery, network-restricted DB, firewall, SSH keys, security updates. Separate dev/staging/prod, preview access protected, CI test/build/migrations, rollback release and database backups. Off-site encrypted base backup daily plus archived WAL (or managed continuous backups); proposed target RPO ≤1h and RTO ≤4h, verify with restore drill. Keep 30 days subject to retention policy, monitor backup age and replication/archive failure; if RPO unattainable explicitly approve revised target. Accepted data can still be lost in catastrophic failure beyond RPO; avoid absolute “never lost” claims. Private monitor for queue, DB, storage, uptime, errors; no PII. Domain and provider accounts client-owned, named admins, documented recovery.

## 12. Development sequence and acceptance
Work in existing repository. Inspect actual files before edits, create branch and snapshot; do not overwrite hero or existing functionality blindly. Use `../NEXT-GO.md`. Phase A next iteration: fix hero/header/intro, remove prototype scope; stacked services + interactive fleet. Verify browser desktop/mobile and motion before further work. Phase B: coverage map/checker, industries, social proof, process/FAQ, quote/CFT and footer. Phase C: all public pages, FastAPI/PostgreSQL, migrations, transactional queue, staff auth/dashboard and end-to-end form. Phase D: SEO and performance, approved content, security, deployment/restore, sign-off. Do not call prototypes complete without tests.

| Gate | Evidence required |
|---|---|
| Visual | Screenshots at 320/390/768/1366×768/1440×900; live browser recordings of scroll, video, service and fleet interactions; no clipping, sticky obstruction or horizontal overflow |
| Motion/access | Pause/reduced-motion/fallback verified, keyboard/focus order and dialogs tested, service links accessible without hover |
| CFT | Skip submits, total/dimension mode conversion tested, quantity/unit switches, invalid values rejected, server independently recalculates, no false fit claim |
| Coverage | All 36×36 region pairs, same-city and unknown cases, prefills preserved and accurate; map license/boundaries approved or hidden |
| Leads | Required-only and detailed submission, double-click/race/retry idempotency, database commit before success, failure preserves input, email failure/recovery, server validation |
| Staff/security | Unauthenticated requests denied; roles/CSRF/session expiry/CSV injection/rate limits tested; notes and follow-ups work; no PII analytics/cache/logs |
| SEO | Sitemap/canonicals/status/metadata/links verified; staging blocked; structured data validated; real content approved |
| Operations | Backup restore, restart, tunnel/backend outage, queue failure, monitored performance and rollback verified |

## 13. Open launch items (not blockers to staging development)
Client to confirm exact address, PIN, map pin and hours; 21 fleet/permits and operating territories, specific corridors, warehouse scope; six vehicle capacities/internal dimensions/door sizes, refrigeration capability; authentic fleet and logo, video rights, client logo permissions and certificate wording, STEELKRAFT spelling; verify numbers/email in source photos, GSTIN if published; domain and hosting ownership, budget/OS/deployment choice, retention and analytics consent; approved legal and business copy. No 24/7, broker-free, ten-year partnership, guaranteed availability, insurance or temperature claims without evidence. Hide unfinished claims/assets from production, no visible placeholder captions. Final client sign-off and test evidence required.

## 14. Quality target / review status
Specification-quality self-review (subjective, not independent audit): 9.3/10 target baseline, reflecting complete feature scope, motion acceptance, detailed CFT and data/API contracts, security, measurable test gates, and explicit open decisions. Visual/runtime quality and SEO rankings are not scored until full project is built and tested. The corrected starter is an integration candidate, not a production-certified implementation. Do not inflate a score by calling pending work complete.
