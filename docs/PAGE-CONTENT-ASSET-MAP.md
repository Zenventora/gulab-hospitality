# Gulab Hospitality — Page & Content Map

## Corporate website (10 routes including 404)
| Route | Purpose / planned content | Status |
|---|---|---|
| / | Premium parent-brand homepage, property discovery, travel division, enquiry CTAs | Implemented on main — visual refresh in progress |
| /about/ | Brand story, values, corporate overview; leadership claims require approval | Implemented on main — content verification pending |
| /properties/ | Three-property collection and comparison entry point | Implemented on main — visual refresh in progress |
| /experiences/ | Destination and experience discovery; verified information only | Implemented on main — content verification pending |
| /gallery/ | Property-specific photo galleries | Implemented on main — visual refresh in progress |
| /tours-travels/ | Travel division overview and travel enquiry | Implemented on main — content verification pending |
| /contact/ | Main corporate contact and enquiry form | Implemented on main — content verification pending |
| /privacy-policy/ | Privacy and data handling | Draft; legal approval required |
| /terms-and-conditions/ | Enquiry / reservation terms | Draft; legal approval required |
| /404.html | Branded not-found experience | To implement |

## Property landing routes
| Property | Route | Available repo assets | Contact data |
|---|---|---|---|
| Cloudskape | /properties/cloudskape/ | 85 image files in images/cloudskype/ | 8436817949; cloudskape@gulabhospitality.in |
| Serenity Suites | /properties/serenity-suites/ | 15 image files in images/serenity suites/ | 9629704705; serenity@gulabhospitality.in |
| DeSanthosh Residency | /properties/desanthosh-residency/ | 65 image files in images/DeSanthosh Residency/ | 8667641076; desanthosh@gulabhospitality.in |

Each property landing page now includes a premium property hero, property section navigation, accommodation/photo collection cards, gallery with accessible lightbox, guest-information section, location search link, enquiry form and general enquiry FAQs. Cloudskape accommodation cards use the room/photo collection labels present in the repository folders. DeSanthosh cards use the room category labels present in the image filenames. Serenity remains photo-led because its repository images do not establish verified room-category names. Dedicated room detail routes, verified amenity pages and genuine review integration remain pending operational confirmation.

## Asset mapping policy
- Gulab parent logos: images/Gulab Hospitality/.../Logo/ — awaiting final approved master logo. Current G+rose concept is a design direction, not final vector artwork.
- Cloudskape: images/cloudskype/ — folder typo is preserved to avoid breaking source references; planned categories are restaurant, facade, game area, garden view room, igloo room, indoor games, indoor, mountain-view suite room, mountain-view room, pet-friendly room and suite with lawn. Confirm actual features before publishing claims.
- Serenity Suites: images/serenity suites/logo and images/serenity suites/room — logo and numbered room photos; visually classify before assigning room names.
- DeSanthosh Residency: Logo/Cover Images, Profile Logos, Website Icons and OG, Room Photos. Existing profile and cover exports can be reused only after brand and profile URL audit.
- property-details/: portfolio presentation and loose property/logo images; inspect each before assigning.
- Full path, file size, extension and Git blob SHA for all 172 current repository image files are in docs/asset-manifest.json.

## Important asset source limitation
The 172-file inventory is from the GitHub repository tree. No separate Drive ZIP or exact Google Drive file URL/ID was present in the current project attachments or accessible Library listing during this pass. Do not claim the Drive ZIP has been inventoried. When the exact ZIP is provided, compare its contents against the repository manifest, detect additions/duplicates and update the mapping.

## Content rules
- No invented amenities, room facilities, guest reviews, prices, packages, distances or booking availability.
- Keep emails lowercase.
- Do not publish Daniel or Abhishek email addresses.
- Corporate LinkedIn only. No property LinkedIn. Cloudskape Threads is absent.
- Show only verified social platforms and exact profile URLs.
- Main-site enquiries route to main Gulab team; property-site enquiries route to that property.
- WhatsApp destinations remain disabled in configuration until each number is confirmed WhatsApp-enabled.
- All enquiry messages must include customer data, enquiry type, selected property/service, source website, source page, form name, timestamp and lead reference once backend lead persistence is implemented.


## Latest property-page implementation update
- Added `assets/css/property-premium.css` for property section navigation, accommodation cards, responsive grids and story layouts.
- Upgraded all three property pages with a sticky section navigation and accommodation/photo collection cards.
- Added property-specific FAQ blocks explaining enquiry vs confirmed reservation and directing guests to verify current room details.
- Upgraded `/properties/` with a richer collection introduction and planning section.
- The property page templates and portfolio refresh are now committed on `main`. Live availability still depends on the production deployment connection and a successful deploy.
- No room rates, capacities, amenities, review ratings or availability have been invented.


## 2026-12-06 — Approved 1280px visual implementation
- Rebuilt the parent homepage with the approved asymmetric editorial layout: hero, overlapping property portfolio, Tours & Travels split banner, experience tiles, editorial gallery collage, story split, highlights and CTA.
- Refreshed the properties collection, experiences, gallery and Tours & Travels landing pages with varied left/right editorial compositions and consistent 1280px container rules.
- Applied the shared design system to about, contact, legal and all three property detail pages.
- Added Experiences to the shared primary navigation.
- Preserved existing property image paths and avoided inventing room features, rates, availability or guest reviews.
- Added assets/css/portfolio-refresh.css; Poppins/Roboto remains the approved Google Fonts pair.
- Source-level checks: selected pages reference the shared stylesheet, local image paths exist in the repository tree, internal page links resolve, and CSS braces are balanced.
- Not yet completed: real browser visual QA at desktop/tablet/mobile sizes, full keyboard/accessibility testing, image loading/performance review and live production deployment verification.


## 2026-12-14 — Premium visual identity and property storytelling

- Parent homepage uses the existing three property photographs as a premium editorial entry rail; no external or generated property photography is presented as real.
- Cloudskape: 85-image source library includes facade, Garden View Room, Mountain View Room, Igloo Room, Suite with Lawn, Chef's Story Restaurant, Game Area / Pickleball Court and Indoor Games folders. Amenity/service availability must still be confirmed.
- Serenity Suites: 15-image source library is a numbered room/property photo collection. Current page remains photo-led; do not invent room-category names or amenities until confirmed.
- DeSanthosh Residency: 65-image source library includes named room categories, bathrooms, reception, logos and brand collateral. Existing room-category names can be used; exact capacity/inclusions still require confirmation.
- Tours & Travels: existing approved scope confirms Ooty and The Nilgiris as areas served and existing enquiry preferences (Nature & sightseeing, Family holiday, Adventure & outdoors, Relaxed getaway, Custom itinerary). No verified fixed package catalogue, itineraries, inclusions or prices were found in the repository.
- Added premium signature/experience sections and page-specific design direction through assets/css/premium-experience.css.


### Visual review note — Serenity Suites
- A sample-by-sample visual review of the numbered Serenity image set identified photographs of guest rooms, the property exterior, outdoor seating/lounge, a table-tennis setup and an open-air green terrace.
- The page now showcases these as photographed spaces. Current operation, guest access, inclusions and availability remain subject to direct property confirmation.

## 2026-12-14 — Property-specific asset-led page expansion

- Applied one shared editorial gallery system with property-specific colour tokens and independent content groups; the three properties do not share a cloned content template.
- Cloudskape: all 75 unique property-photo assets are now represented across the property page, including facade, Garden View Room, Igloo Room, Mountain View Room, Mountain View Suite Room, Pet Friendly Room, Suite with Lawn, Chef's Story Restaurant, Game Area / Pickleball Court, Indoor Games and Indoor Spaces. The room overview now contains seven source-backed collection cards.
- Serenity Suites: all 13 unique room/property photographs are represented. Numbered images remain photo-led; no unverified room-category names or amenity claims have been added.
- DeSanthosh Residency: 36 room/reception photographs are represented across the six source-named room categories and reception. The 4.9 MB Suite Room High Resolution.jpg is intentionally held back pending image optimisation to avoid an unnecessarily heavy page load.
- All new gallery images use lazy loading and async decoding. New image paths were checked against the repository asset manifest; no missing local asset references or duplicate HTML IDs were found in the three property pages.
- Property-specific photo evidence is not treated as proof of current operating status, guest access, complimentary inclusion, capacity or policy. Only verified descriptions are published.
- Remaining content dependency: owner-approved room specifications, exact occupancy/capacity, amenity lists, policies, rates and package details are not established by the image folders. Obtain a property-wise written specification sheet before publishing these claims.
- Deployment caveat: the available Render service gulab-hospitality-preview is configured for samsahabdeenm/gulab-hospitality on main, whereas these commits are in Zenventora/gulab-hospitality. The Render preview therefore will not auto-deploy these commits until its Git source is aligned. No Render source setting was changed during this update.

## 2026-12-14 — Tours & Travels curated package collection

- Added six responsive package cards to `/tours-travels/`: Nilgiris Signature Circuit (3 days / 2 nights; indicative ₹8,500/person), Tea Trails & Coonoor (1 day; indicative ₹3,200/person), Avalanche & Upper Bhavani (1 day; indicative ₹4,200/person), Sacred South Circuit (5 days / 4 nights; custom quote), Palani & Guruvayur Yatra (3 days / 2 nights; custom quote because the supplied reference price was not legible), and Nilgiris Temple Trail (1 day; indicative ₹2,800/person).
- Each card has its own pre-filled WhatsApp enquiry, clear duration, itinerary summary and highlights. Prices are marked indicative and the page states that all final pricing, availability, permits, transport, accommodation, guide and darshan details require travel-desk confirmation.
- Added a schema.org ItemList of six TouristTrip entries, strengthened page title and meta description for Ooty tour packages, Nilgiris sightseeing and South India pilgrimage journeys.
- Responsive three-column / two-column / one-column layouts are scoped to the Tours & Travels package section; existing hero, booking form, navigation, property pages and enquiry code were not replaced.
- Supplied property asset library contains no dedicated tea-estate, Avalanche, or pilgrimage destination photographs. To avoid misrepresenting property-room photos as tour destinations, used custom inline editorial illustrations for tea landscapes, Avalanche scenery and pilgrimage cards. The first Nilgiris card uses an existing Cloudskape facade image from the supplied asset library. Replace illustrations with owner-approved destination photographs when provided.
- Verified all three referenced local image paths against `docs/asset-manifest.json`; no missing local image paths. Verified six cards and six enquiry links, two valid JSON-LD blocks (ItemList and TravelAgency), and balanced CSS braces.
- Remaining owner confirmation: package operating status, exact inclusions/exclusions, route sequence, transport type, guide arrangements, actual prices, availability, permits, entry fees and pilgrimage assistance must be signed off before representing these packages as guaranteed or bookable.
