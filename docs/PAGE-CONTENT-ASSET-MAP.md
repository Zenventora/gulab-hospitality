# Gulab Hospitality — Page & Content Map

## Corporate website (10 routes including 404)
| Route | Purpose / planned content | Status |
|---|---|---|
| / | Premium parent-brand homepage, property discovery, travel division, enquiry CTAs | Initial implementation |
| /about/ | Brand story, values, corporate overview; leadership claims require approval | Initial draft |
| /properties/ | Three-property collection and comparison entry point | Initial implementation |
| /experiences/ | Destination and experience discovery; verified information only | Initial draft |
| /gallery/ | Property-specific photo galleries | Initial implementation |
| /tours-travels/ | Travel division overview and travel enquiry | Initial draft |
| /contact/ | Main corporate contact and enquiry form | Initial draft |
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
- These changes are on `feat/gulab-premium-hospitality-rebuild`; they are not live until merged and deployed.
- No room rates, capacities, amenities, review ratings or availability have been invented.
