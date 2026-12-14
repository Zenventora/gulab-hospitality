# Gulab Hospitality — Pending Tasks

## Final parent-brand identity
- [x] Replace parent-brand header/footer logo lockups with the approved gold Gulab Hospitality SVG across all public and legacy HTML routes.
- [x] Add responsive logo sizing and unify the site palette with the final gold/forest identity.
- [x] Add SVG favicon and branded parent/property Open Graph artwork; update page metadata and the parent Organization logo reference.
- [x] Preserve each property's genuine Hotel schema image while using branded social-sharing artwork for OG/Twitter previews (2026-12-08).

Status is updated only when work is implemented and verified. A documented requirement is not the same as a completed implementation.

## Enquiry forms and WhatsApp routing

- [ ] Replace/avoid any Google Forms guest-facing experience; implement website-native custom forms.
- [x] Design a clean, professional hotel-booking-style stay-folio dialog with clear sections, labels, spacing and responsive desktop/mobile layout (source implementation).
- [x] Implement property-specific form fields for guest details, contact, dates, occupancy, rooms and message/preferences.
- [ ] Implement travel enquiry fields for destination, starting location, travel dates, duration, travellers, interests and message.
- [ ] Configure one central routing map for the verified common and property WhatsApp destinations.
- [ ] Route Cloudskape enquiries only to Cloudskape.
- [ ] Route Serenity Suites enquiries only to Serenity Suites.
- [ ] Route DeSanthosh Residency enquiries only to DeSanthosh Residency.
- [ ] Route main Gulab Hospitality enquiries to the common corporate destination.
- [ ] Confirm the separate Tours & Travels destination or obtain approval for a corporate fallback.
- [ ] Include every entered field, source brand/property, source page, form name and India-local timestamp in the WhatsApp pre-filled message.
- [ ] Validate required fields and date logic; implement accessible validation, success and configuration-error states.
- [ ] Ensure the guest must review and press Send; clearly state that this is an enquiry, not a confirmed booking.
- [ ] Verify each destination number and WhatsApp capability with the client before enabling it.
- [ ] Test every route end-to-end on desktop and mobile, including missing destination and invalid form cases.
- [ ] Decide and implement secure server-side lead persistence/email notifications if required; do not claim persistence until tested.

## Other previously identified launch work

- [ ] Verify social profile URLs and brand-specific footer links.
- [x] Apply the approved Poppins/Roboto Google Fonts pairing through the shared design system.
- [x] Implement shared 1280px portfolio design system and responsive layout rules across all primary pages and property pages.
- [ ] Complete browser-based responsive visual QA at 1280px, laptop, tablet and mobile widths; fix any visual regressions.
- [ ] Validate main sitemap, sitemap index and property-level sitemaps; verify Google Search Console submission/processing.
- [ ] Complete SEO metadata, structured data, Open Graph and social preview checks.
- [ ] Complete accessibility, security, performance and full navigation/link testing.
- [ ] Confirm property addresses, map pins, amenities, policies, reviews and legal details before publication.

## Completed documentation action

- [x] Record the booking-style custom form and brand-specific WhatsApp routing requirement in the master website specification and project chat log (2026-12-06). This does not mean the website feature itself is complete.


## Portfolio visual implementation — 2026-12-06
- [x] Implement approved asymmetric homepage design on main.
- [x] Refresh properties collection, experiences, gallery and Tours & Travels portfolio pages.
- [x] Apply shared visual system to about, contact, legal and property detail pages.
- [x] Add Experiences to primary navigation across public pages.
- [x] Verify local image paths and internal page destinations at source level.
- [ ] Browser visual QA and interaction testing on desktop/tablet/mobile.
- [ ] Verify production deployment and live domain after correcting the Render repository connection.


## Canonical property routing and navigation — 2026-12-07
- [x] Create root-level canonical property routes: `/cloudskape/`, `/serenity-suites/`, `/desanthosh-residency/`.
- [x] Retain the `/properties/` collection page and link its property cards to the canonical root routes.
- [x] Add desktop hover/focus Properties dropdown and matching mobile property links across public pages.
- [x] Remove the redundant property sub-navigation bar from individual property pages.
- [x] Update internal property links, canonical tags, Open Graph URLs, Hotel schema identifiers and parent Organization references.
- [x] Create one sitemap per root property route and update the sitemap index; remove obsolete nested property sitemap files.
- [x] Keep legacy nested property pages as lightweight client-side/meta-refresh fallbacks to the canonical root routes.
- [x] Source-level internal-link audit: 525 local href/src references checked across 13 public pages; no missing local file targets found.
- [x] Configure property-specific WhatsApp enquiry routing using the confirmed contact numbers; main/contact and Tours & Travels use the parent number.
- [ ] Complete real-browser visual and interaction QA across desktop, tablet and mobile breakpoints.
- [ ] Verify the correct production host is connected to `Zenventora/gulab-hospitality` and confirm live canonical routes/sitemaps after deployment.


## Hero booking experience and page consistency — 2026-12-08
- [x] Add a consistent check-in, check-out and guest booking strip to the corporate homepage and property collection hero banners.
- [x] Add the same stay booking strip to Cloudskape, Serenity Suites and DeSanthosh Residency hero banners.
- [x] Add a destination, travel date and traveller booking strip to the Tours & Travels hero.
- [x] Connect property booking bars to each property's own stay-folio form and preserve the selected dates/guest count.
- [x] Connect the parent booking bar to the corporate enquiry form and prefill selected dates/guest count.
- [x] Adapt the shared enquiry dialog summary and copy for Tours & Travels enquiries.
- [x] Convert Tours & Travels enquiry section to the same invitation-card pattern and add starting location, duration and interests fields.
- [x] Keep the redesigned Contact page as the central parent contact experience; remove Our Story from primary desktop/mobile navigation.
- [x] Add responsive booking-bar styles for tablet and mobile widths.
- [ ] Complete real-browser interaction and visual QA for all booking bars, modal flows, navigation and form routing at desktop/tablet/mobile breakpoints.
- [ ] Verify production deployment and live website behavior after the repository deploy completes.


## 2026-12-14 — Premium brand experience implementation

- [x] Add a scoped premium visual layer without replacing existing shared site logic.
- [x] Upgrade parent homepage first impression with a three-property visual rail using existing property assets.
- [x] Give Cloudskape, Serenity Suites and DeSanthosh Residency distinct page-level art direction under the Gulab parent identity.
- [x] Add photo-led property signature storytelling using existing repository images.
- [x] Add Cloudskape dining / recreation photo showcase, with availability caveat.
- [x] Add Serenity room, amenity and policy confirmation content without unsupported facility claims.
- [x] Add DeSanthosh reception, room and bathroom storytelling from supplied assets.
- [x] Expand Tours & Travels with Ooty / Nilgiris destination enquiry panels and journey-style enquiry cards.
- [ ] Obtain confirmed Tours & Travels packages, destination list, itineraries, inclusions, transport details and prices before publishing fixed package cards.
- [ ] Confirm Serenity Suites amenities and room categories before naming or promising facilities.
- [ ] Confirm property-specific amenity lists, room occupancy, room inclusions and policies.
- [ ] Run browser-based visual and functional QA at mobile, tablet, laptop and desktop breakpoints.
- [ ] Verify all booking bars, stay-folio forms, travel enquiry fields and property-specific WhatsApp routes end-to-end.
- [ ] Verify production hosting is connected to Zenventora/gulab-hospitality and confirm the live domain after deployment.

## 2026-12-14 — Post-refresh source audit
- [x] Audited all 12 canonical public HTML pages plus the branded 404 page on `main`.
- [x] Checked 223 repository tree entries and verified every local HTML `src` / `href` asset reference resolves to a tracked file or directory route.
- [x] Checked page-level anchor targets and duplicate HTML IDs; no broken in-page anchors or duplicate IDs were found in the 12 canonical public pages.
- [x] Parsed all existing JSON-LD blocks on the homepage, three property pages, Tours & Travels and Ooty Stays; no JSON parse errors were found.
- [x] Checked shared and premium stylesheet brace balance; no unmatched CSS braces were found.
- [ ] Browser-based interaction, visual and responsive QA remains required at 320–1920px, including navigation, date pickers, booking dialogs, forms, lightbox, WhatsApp routes and reduced-motion behavior.
- [ ] Production deployment and live-domain verification remain pending; GitHub main alone does not prove the production host has deployed these changes.
- [ ] Tours & Travels fixed package cards remain pending verified package names, destinations, itineraries, inclusions, transport details and prices. Current destination/journey panels are enquiry-led, not bookable packages.
- [ ] Confirm public parent contact number discrepancy in source records before changing it: master spec lists +91 94443 05200 while current website configuration lists +91 94430 52000.
