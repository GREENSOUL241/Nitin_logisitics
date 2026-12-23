# Nitin Logistics Website: Product Requirements Document

Version 3.0 | 22 December 2026 | Ready for development

## 1. Overview

| Item | Detail |
| --- | --- |
| Company | Nitin Logistics, Bhiwandi, Maharashtra (established 2012) |
| Founder | Mr. Baijnath Tirth Sahani |
| Fleet | 21 self-owned MH-04 vehicles with All-India Permits |
| Coverage | 21 states and union territories |
| Goal | Get genuine business enquiries by quote form, call and WhatsApp |
| Traffic | About 10,000 visitors a month, with room to grow several times |
| Hosting | One ordinary computer |

**Success means:** an enquiry can be started in under 30 seconds on a phone, every accepted lead is stored, and the site is found on Google for logistics searches around Bhiwandi.

Development starts now. Client details such as the address and main routes are added later through placeholders (section 16).

## 2. Users

| User | Needs |
| --- | --- |
| Supply chain manager | Proof of owned fleet, permits, clients and reliability |
| Dispatch coordinator | Vehicle types and a one-tap call or WhatsApp |
| Small business owner | Coverage confirmation and a quick quote |
| Nitin Logistics staff | See new enquiries and follow them up |

## 3. Scope

| Release | Contents |
| --- | --- |
| 1.0 | Public pages, five service pages, quote form, coverage checker, map, certificate, staff dashboard, SEO, analytics |
| 1.1 | Verified route pages, Hindi |
| 1.2 | Content editor, Google Sheets sync, blog |
| 2.0 | Consignment tracking, freight calculator, later a customer portal |

**Not in 1.0:** chatbot, customer accounts, online payment, live GPS, driver management, automated booking, transport ERP, mobile app.

## 4. Sitemap

| Page | Address | Main content |
| --- | --- | --- |
| Home | / | Hero, key numbers, coverage checker, services, fleet, process, clients, certificate, quote form |
| Services | /services | Summary of all services and FAQs |
| Full Truck Load | /services/full-truck-load | Use, suitable cargo, process, FAQs, quote |
| Part Truck Load | /services/part-truck-load | Same structure |
| Container Transport | /services/container-transport | Same structure |
| Temperature Controlled | /services/cold-chain | Same structure |
| Warehouse Support | /services/warehousing | Same structure; publish only confirmed services |
| Fleet | /fleet | Six vehicle types with photo, use, payload, size and quote button |
| Coverage | /routes | India map, coverage checker, main corridors |
| Industries | /industries | Food equipment, commercial kitchens, machinery, FMCG, general cargo |
| About | /about | Company story, founder, working values, certificate |
| Contact and Quote | /contact | Numbers, email, hours, address, map, quote form |
| Privacy | /privacy | Data collected, purpose, retention, deletion requests |

Also build a 404 page. The staff dashboard at /admin is private.

## 5. Public features

### 5.1 Call and WhatsApp

- Numbers: +91 95036 21055, +91 88303 96911, +91 87667 20671.
- Header button and fixed mobile bottom bar: Call, WhatsApp, Quote.
- Call and WhatsApp open a list of all three numbers.

### 5.2 Quote form

| Field | Required | Rule |
| --- | --- | --- |
| Name | Yes | 2 to 80 characters |
| Mobile | Yes | 10 digits, starting 6 to 9 |
| Pickup location | Yes | Up to 120 characters |
| Delivery location | Yes | Up to 120 characters |
| Vehicle type | No | Prefilled from fleet or coverage buttons |
| Cargo and weight | No | Up to 500 characters |

- Success is shown **only after the database has saved the lead**, with a reference such as NL-0001.
- A repeat of the same request within 10 minutes returns the same reference.
- If the server cannot be reached, say the enquiry was not sent. Offer the phone numbers and a WhatsApp button with the typed details.
- Spam protection: hidden trap field, rate limit and server-side validation.
- Show a short privacy notice beside the submit button.

### 5.3 Coverage checker

The visitor picks origin and destination states from a list, with optional city and vehicle type. Origin defaults to Bhiwandi, Maharashtra. It confirms coverage only, not vehicle availability, and does not recommend a vehicle.

| Case | Response |
| --- | --- |
| Both states covered | “Within standard coverage. Confirm your lane with dispatch.” |
| Either state not covered | “Outside standard coverage. Call dispatch to confirm.” |
| Either state unconfirmed | “Contact dispatch to confirm.” |
| Same city for both | “Local transport: contact dispatch.” |
| State missing | Ask the visitor to select it |
| Vehicle chosen | Pass it to the quote form; dispatch confirms availability |

Every result offers Quote and WhatsApp buttons.

**Covered (21):** Maharashtra, Gujarat, Goa, Karnataka, Kerala, Tamil Nadu, Andhra Pradesh, Telangana, Madhya Pradesh, Chhattisgarh, Odisha, West Bengal, Jharkhand, Bihar, Uttar Pradesh, Rajasthan, Delhi, Haryana, Punjab, Himachal Pradesh, Uttarakhand.

**Not covered:** Jammu and Kashmir, Ladakh, Sikkim, Arunachal Pradesh, Assam, Nagaland, Meghalaya, Manipur, Tripura, Mizoram, Andaman and Nicobar Islands, Lakshadweep.

**Unconfirmed:** Chandigarh, Puducherry, Dadra and Nagar Haveli and Daman and Diu.

Keep these lists in one settings file so they can be changed without editing code.

### 5.4 Trust content

- SVG map using India’s official boundaries, with Bhiwandi marked and the data source credited.
- Certificate opens full size and closes by button or Esc.
- Process steps: Enquiry, Quote, Vehicle assigned, Pickup, Delivery.
- Testimonials and a company profile PDF appear only when the client supplies approved content.

## 9. Design system

**Tagline:** Moving Businesses Forward. Reliable Transportation & Logistics Solutions Across India.

| Element | Rule |
| --- | --- |
| Colours | Navy #0B1623, orange #F5821F, white #FFFFFF, surface #F8FAFC, text #475569, muted text on navy #94A3B8 |
| Fonts | Barlow Condensed headings, Inter body, hosted on the site |
| Sizes | Body 16 px; headings scale from 24 px on mobile to 56 px on desktop |
| Spacing | 4 px base: 8, 16, 24, 32, 48, 64 |
| Breakpoints | 640, 768, 1024, 1280 px |
| Buttons | Primary orange with navy text, outline, text link; at least 48 px high |
| States | Design loading, empty, error, success, disabled and keyboard focus |
| Motion | Short and minimal; respect reduced-motion setting |

Design for mobile first and meet WCAG 2.1 AA.

## 16. Details to add before launch

These do not block development. Show clearly marked placeholders in test builds and hide unfinished sections from the live site.

- Address, PIN code, map pin and working hours.
- Main routes and the three unconfirmed territories.
- Vehicle count, payload and dimensions for each type.
- Confirmation of All-India Permits and warehouse services.
- Logo file, real unedited fleet photos and certificate scan. Several current images have distorted lettering.
- STEELKRAFT spelling and permission to show client logos.
- Wording of the Sapphire Foods recognition. The certificate does not show a 10-year partnership with Nitin Logistics.
- GSTIN and registration numbers, if they are to be shown.
- Domain name and ownership of the domain, email and Cloudflare accounts.
