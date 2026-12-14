# Project Chat & Decision Log

This file records project-specific requirements, decisions, corrections and approvals communicated during work on the Gulab Hospitality website. It is not an automatic export of the entire ChatGPT conversation. Relevant project instructions must be added deliberately as work progresses.

## 2026-12-06 — Booking-style enquiry form and WhatsApp routing

**User requirement**
- Do not use Google Forms as the guest-facing form experience.
- Build clean, website-native custom forms with a professional hotel-booking-style flow.
- Collect the booking/enquiry information in an orderly, easy-to-complete sequence.
- A form submitted from an individual property page must send its pre-filled WhatsApp enquiry to that same property's verified WhatsApp destination.
- A form submitted through the main Gulab Hospitality website/contact flow must go to the common Gulab Hospitality WhatsApp destination.
- Keep the experience clean, aligned and consistent with the relevant brand/property.

**Recorded routing rules**
- Cloudskape page → Cloudskape WhatsApp destination.
- Serenity Suites page → Serenity Suites WhatsApp destination.
- DeSanthosh Residency page → DeSanthosh Residency WhatsApp destination.
- Main Gulab Hospitality form → common Gulab Hospitality WhatsApp destination.
- Tours & Travels → separately verified travel destination; use an approved corporate fallback only if explicitly confirmed.

**Form behavior**
- Validate required details and relevant dates.
- Include all entered form details, source brand/property, source page, form name and India-local timestamp in the pre-filled WhatsApp message.
- The guest reviews the message and presses Send; opening WhatsApp is not an automatic send and is not a booking confirmation.
- Never silently route an enquiry to the wrong property or team.
- Verify each destination number and WhatsApp capability before enabling routing.

**Documentation action**
- Added this requirement to `docs/MASTER-WEBSITE-SPEC.md`.
- Added implementation and testing work to `docs/PENDING-TASKS.md`.
- This documentation commit records the requirement only; the website form implementation has not yet been changed or tested.


## 2026-12-06 — Shared header, navigation and typography fix
- User reported the desktop header navigation appearing duplicated/overlapping, poor alignment and unclear typography (screenshot supplied).
- Root cause confirmed in `assets/css/site.css`: `.mobile-nav` had no default hidden state, so the mobile link list rendered under the desktop header.
- Fixed the shared stylesheet so `.mobile-nav` is hidden by default and is displayed only by the existing mobile-menu open state; refined desktop nav spacing, alignment and responsive sizing.
- Replaced the previous Google Fonts pair with Poppins and Roboto across the public HTML pages (the 404 page did not contain the previous font link).
- Updated `docs/MASTER-WEBSITE-SPEC.md` with the shared header and typography standards.
- Changes were committed directly to `main`. Verification performed: fetched the current `main` versions of the stylesheet and 12 public HTML pages and confirmed the nav fix/font references. No browser visual regression test or live deployment status was available in this workflow.


## 2026-12-06 — Approved 1280px homepage and portfolio implementation
**User approval / direction**
- User approved the asymmetrical, varied section composition and asked for the full design to be implemented using a 1280px content width.
- Required homepage order and content: hero banner, properties, Tours & Travels, experiences, combined gallery, story/highlights and aligned social/contact footer.
- User specifically requested different compositions per section (left/right editorial splits, asymmetric image arrangements and varied section alignments), not repeated centered title-and-card patterns.

**Implementation committed to main**
- Added shared `assets/css/portfolio-refresh.css` with 1280px max container, unified typography/colors, responsive rules, page layouts, hover/reveal transitions and aligned footer/social elements.
- Rebuilt `/` with asymmetric property image stack, travel split banner, experience tiles, gallery mosaic, story split, highlights and CTA.
- Refreshed `/properties/`, `/experiences/`, `/gallery/` and `/tours-travels/` with varied editorial layouts.
- Applied shared design system to `/about/`, `/contact/`, legal pages and all three property detail pages.
- Added Experiences to the primary navigation across public pages.
- Used existing repository photography only; no fabricated facilities, room details, prices, availability or reviews were added.

**Verification / deployment caveat**
- Source-level check passed for local image references and internal page targets on selected pages; shared stylesheet references are present and CSS braces are balanced.
- Browser-based visual testing has not yet been performed.
- Render account inspection found the only Gulab preview static site is connected to `samsahabdeenm/gulab-hospitality`, not the authoritative `Zenventora/gulab-hospitality` repository. It is therefore not safe to claim this push triggered the correct Render deployment. Production/live reflection remains unverified until the correct deployment connection is configured.


## 2026-12-14 — Property-owner premium brand and website feedback

**Owner feedback**
- The existing base structure is acceptable, but the website should feel substantially more premium and distinctive.
- Strengthen the parent brand, typography, visual hierarchy, layouts and homepage first impression.
- Give Cloudskape, Serenity Suites and DeSanthosh Residency separate visual identities while retaining their connection to Gulab Hospitality.
- Add more depth to room presentation, amenities, property experiences, Tours & Travels packages and destinations.
- Avoid a conventional, repeated hotel-template appearance.

**Implementation on main**
- Added assets/css/premium-experience.css as a scoped visual layer; preserved the existing shared header, navigation, booking bars, enquiry forms, routing, schema and canonical page routes.
- Upgraded the homepage hero with a curated three-property image rail using repository photography.
- Applied distinct visual directions: Cloudskape (nature / moss / brass), Serenity Suites (contemporary / stone / slate), DeSanthosh Residency (classic city hospitality / burgundy / ivory).
- Added photo-led signature sections to all three property pages.
- Added Cloudskape photographed dining and recreation spaces using the supplied Chef's Story Restaurant, Game Area and Indoor Games folders.
- Added Serenity guest-information prompts for room options, amenities and policies without claiming unverified facilities.
- Added DeSanthosh reception, bathroom and room-detail storytelling using the supplied property images.
- Expanded Tours & Travels with Ooty and Nilgiris destination enquiry panels and journey-style selectors based on the existing enquiry preferences.

**Content and launch safeguards**
- No rates, room capacities, amenity guarantees, travel routes, package inclusions, fixed itineraries, transport services or review quotes were invented.
- The repository contains no verified Tours & Travels package catalogue or itinerary/price sheet. Journey-style cards are enquiry preferences, not fixed bookable packages. Publish package names, destinations beyond Ooty/Nilgiris, inclusions and rates only after the travel team confirms them.
- All new photographs use existing repository asset paths. Existing booking/form/WhatsApp logic and SEO route architecture were retained.
- Source-level verification is required after these changes; browser-based desktop/tablet/mobile and live production deployment checks remain launch gates.
