# Gulab Hospitality — SEO Sitemap Audit

Audit date: 2026-12-07
Repository: Zenventora/gulab-hospitality
Branch: main

## Current sitemap architecture

The public sitemap index is `https://gulabhospitality.in/sitemap-index.xml` and references six child sitemaps:

1. `/sitemap.xml`
2. `/cloudskape/sitemap.xml`
3. `/serenity-suites/sitemap.xml`
4. `/desanthosh-residency/sitemap.xml`
5. `/tours-travels/sitemap.xml`
6. `/ooty-stays/sitemap.xml`

`robots.txt` allows public crawling, disallows `/admin/` and `/internal/`, and points to the sitemap index.

## URL inventory

### Main sitemap — 8 URLs

- https://gulabhospitality.in/
- https://gulabhospitality.in/about/
- https://gulabhospitality.in/properties/
- https://gulabhospitality.in/experiences/
- https://gulabhospitality.in/gallery/
- https://gulabhospitality.in/contact/
- https://gulabhospitality.in/privacy-policy/
- https://gulabhospitality.in/terms-and-conditions/

### Property and service sitemaps — 5 URLs

- https://gulabhospitality.in/cloudskape/
- https://gulabhospitality.in/serenity-suites/
- https://gulabhospitality.in/desanthosh-residency/
- https://gulabhospitality.in/tours-travels/
- https://gulabhospitality.in/ooty-stays/

Total: 13 sitemap URLs across 6 sitemap files.

## Crawlable HTML page comparison

The repository contains 13 public HTML pages represented in the sitemap, plus `404.html`. The 404 page has `noindex,follow` and is correctly excluded from the sitemap.

All 13 sitemap URLs have matching HTML page files and canonical URLs. The public pages use self-referencing canonical URLs and Open Graph URL values. The sitemap index references all six existing sitemap files.

## SEO implementation notes

- Homepage contains the Gulab Hospitality Organization entity and parent-brand social profile `sameAs` links.
- Property pages contain Hotel structured data and reference the parent Gulab Hospitality Organization entity by its canonical `@id`.
- Tours & Travels has TravelAgency structured data.
- Ooty Stays has its own page structured data.
- Property-specific social profile URLs are intentionally not fabricated. Add them to the relevant property page social links and structured-data `sameAs` only after the official profile URLs are supplied and verified.
- Parent brand social profiles must remain separate from individual property profiles.
- The 404 page must remain out of XML sitemaps and retain `noindex,follow`.

## Content expansion policy

Do not create thin or duplicate landing pages just to increase sitemap URL count. Create additional indexable landing pages only when there is a distinct, useful page with unique content and a clear search intent (for example, a verified room category or a genuinely distinct stay/travel offering). Candidate topics such as honeymoon, family, group, luxury, or budget stays require content and offering verification before publication.

After adding a new public page:
1. Give it a unique title, meta description, H1, canonical URL, and social preview metadata.
2. Add useful internal links from relevant parent/property/service pages.
3. Add suitable structured data only when supported by verified business facts.
4. Add its canonical URL to the appropriate sitemap.
5. Verify the page and sitemap URL resolve correctly after deployment.

## Important verification boundary

This audit confirms repository contents on the `main` branch. It does not confirm that Render has deployed these commits, that the live XML endpoints serve the latest files, or that Google has crawled or indexed any URL. The Render service previously identified for this project was connected to a different repository; deployment must not be treated as successful until that connection is corrected and a successful deployment is verified.

## Property social profile correction (7 December 2026)

Updated the three property pages so their footer social links and structured-data `sameAs` values identify the individual property accounts rather than the parent Gulab Hospitality accounts.

| Property | Instagram | Facebook | Threads | X | YouTube |
|---|---|---|---|---|---|
| Cloudskape | `@cloudskape__ooty` | Profile ID `61597371743433` | Not supplied; intentionally omitted | `@CloudskapeOoty` | `@Cloudskape` |
| Serenity Suites | `@theserenitysuites_` | Profile ID `61597235997717` | `@theserenitysuites_` | `@serenity_suit` | `@SerenitySuites-u9t` |
| DeSanthosh Residency | `@desanthosh_residency` | `de.santhosh.2025` | `@desanthosh_residency` | `@desanthosh_resi` | `@DeSanthoshresidencyresidensy` |

- Cloudskape Threads was omitted because the account is currently unavailable, as reported by the project team.
- Parent Gulab Hospitality social profiles remain on the parent website and its Organization structured data; property pages now use only the property-specific profiles in their own social footer and `sameAs`.
- No social account was invented. The property-specific links above were supplied by the project team.
- The additional YouTube channel URL `https://www.youtube.com/channel/UCdt8EPqstudoBk7nE9yl_xQ` was not assigned because its intended brand/property association was not identified in the supplied message.

## Full social, entity schema, location and Search Console handoff (7 December 2026)

### Official account ownership matrix

| Platform | Gulab Hospitality (parent) | Cloudskape | Serenity Suites | DeSanthosh Residency |
|---|---|---|---|---|
| Instagram | https://www.instagram.com/gulab_hospitality/ | https://www.instagram.com/cloudskape__ooty/ | https://www.instagram.com/theserenitysuites_/ | https://www.instagram.com/desanthosh_residency/?hl=en |
| Facebook | https://www.facebook.com/profile.php?id=61597187041636 | https://www.facebook.com/profile.php?id=61597371743433 | https://www.facebook.com/profile.php?id=61597235997717 | https://www.facebook.com/de.santhosh.2025/friends_all/ |
| Threads | https://www.threads.com/@gulab_hospitality | Not available; omitted | https://www.threads.com/@theserenitysuites_ | https://www.threads.com/@desanthosh_residency |
| X | https://x.com/GulabHospitali | https://x.com/CloudskapeOoty | https://x.com/serenity_suit | https://x.com/desanthosh_resi |
| YouTube | https://www.youtube.com/@gulabhospitality-m9h | https://www.youtube.com/@Cloudskape | https://www.youtube.com/@SerenitySuites-u9t | https://www.youtube.com/@DeSanthoshresidencyresidensy |
| LinkedIn | https://www.linkedin.com/company/gulab-hospitality/ | Not used | Not used | Not used |

The additional channel URL `https://www.youtube.com/channel/UCdt8EPqstudoBk7nE9yl_xQ` was not assigned to an entity because the supplied information already identified one channel for each of the four brands and did not say whether this is an alternate, legacy, or duplicate channel. Do not add it to structured data until its owner is confirmed.

### Website social linking rules implemented

- Parent-brand pages keep Gulab Hospitality's six profiles, including LinkedIn.
- Each property page footer contains only that property's official social profiles.
- Property `Hotel.sameAs` now contains that property's own Instagram, Facebook, Threads (where available), X and YouTube links.
- The erroneous prior nesting of property social URLs inside `parentOrganization.sameAs` has been corrected. Each Hotel now references the parent Organization using its stable `@id`.
- The homepage Organization entity references the three property Hotel entities by stable `@id`.
- Cloudskape has no Threads link because the team reported that account is not currently usable.
- Website-side links and structured data are updated. Social profile bios/about fields cannot be edited by a GitHub website commit; the account owner must manually set the website link in each social platform profile.

### Google Business addresses and location links

| Property | Address used in page and PostalAddress schema | Google Maps search link |
|---|---|---|
| Cloudskape | Kadasholai, Ooty, Tamil Nadu 643005, India | https://www.google.com/maps/search/?api=1&query=Cloudskape%2C%20Kadasholai%2C%20Ooty%2C%20Tamil%20Nadu%20643005%2C%20India |
| Serenity Suites | 100, Mysore Road, Monterosa Colony, Fingerpost, Ooty, Tamil Nadu 643001, India | https://www.google.com/maps/search/?api=1&query=Serenity%20Suites%2C%20100%20Mysore%20Road%2C%20Monterosa%20Colony%2C%20Fingerpost%2C%20Ooty%2C%20Tamil%20Nadu%20643001%2C%20India |
| DeSanthosh Residency | 137-1, Ettines Road, near Race Course, Davisdale, Ooty, Tamil Nadu 643001, India | https://www.google.com/maps/search/?api=1&query=DeSanthosh%20Residency%2C%20137-1%20Ettines%20Road%2C%20near%20Race%20Course%2C%20Davisdale%2C%20Ooty%2C%20Tamil%20Nadu%20643001%2C%20India |

The addresses were cross-checked against the corresponding Google Business/local listing results during this audit. The website now displays the address and provides a Google Maps search link on each property page. No latitude/longitude values were invented. These are Maps search URLs, not verified direct Place-share URLs; if the property owner has a canonical Google Maps "Share" link for each Business Profile, those can replace the search URLs for an exact pin.

### Property metadata and Open Graph image mapping

| Entity/page | Canonical URL | Open Graph and Twitter image |
|---|---|---|
| Gulab Hospitality | https://gulabhospitality.in/ | `/images/Gulab Hospitality/Gulab Hospitality/Logo/Gulab Original Logo from Client.jpg` |
| Cloudskape | https://gulabhospitality.in/cloudskape/ | `/images/cloudskype/GARDEN VIEW ROOM-20261205T054010Z-1-001/GARDEN VIEW ROOM/9.jpg` |
| Serenity Suites | https://gulabhospitality.in/serenity-suites/ | `/images/serenity suites/room/serenityimg3.jpeg` |
| DeSanthosh Residency | https://gulabhospitality.in/desanthosh-residency/ | `/images/DeSanthosh Residency/DeSanthosh Residency/Logo/Website Icons and OG/og-image-1200x630.png` |

Each of the three property pages has its own canonical URL, title, description, Open Graph title/description/url/image/alt, Twitter card/title/description/image, Hotel schema, PostalAddress, hasMap, sameAs and parentOrganization reference. The parent homepage Organization schema has the parent brand social profiles and references the three property Hotel entities. Existing image assets are used; dedicated 1200x630 branded social-share images should still be produced for the parent, Cloudskape and Serenity Suites if consistent preview crops are required. DeSanthosh already has an explicitly named 1200x630 OG asset.

### Internal-link flow

- Parent homepage and parent navigation/footer link to the properties directory and all three property pages.
- Each property page links back to the parent homepage through its brand lockup and to the properties directory and sibling property pages through its Explore footer.
- Property pages link to the Tours & Travels page, contact/enquiry page, privacy policy and terms pages.
- Property-specific social links lead outward to the matching property profiles; parent pages link outward to parent profiles only.
- Structured data links the parent Organization to each Hotel entity, and each Hotel back to the same parent Organization entity.
- Google Business Profile website fields and social profile bio website fields still need owner-side verification: set each property's profile website to its own property canonical URL, and set the parent profiles to `https://gulabhospitality.in/`. These third-party profile fields were not edited by the repository update.

### Sitemap inventory for Google Search Console

There are **7 XML files total**: one sitemap index and six child sitemaps. The index lists the six child sitemaps.

1. Sitemap index: https://gulabhospitality.in/sitemap-index.xml
2. Main website sitemap (8 URLs): https://gulabhospitality.in/sitemap.xml
3. Cloudskape sitemap (1 URL): https://gulabhospitality.in/cloudskape/sitemap.xml
4. Serenity Suites sitemap (1 URL): https://gulabhospitality.in/serenity-suites/sitemap.xml
5. DeSanthosh Residency sitemap (1 URL): https://gulabhospitality.in/desanthosh-residency/sitemap.xml
6. Tours & Travels sitemap (1 URL): https://gulabhospitality.in/tours-travels/sitemap.xml
7. Ooty Stays sitemap (1 URL): https://gulabhospitality.in/ooty-stays/sitemap.xml

The six child sitemaps list **13 canonical page URLs** in total (8 + 1 + 1 + 1 + 1 + 1). The sitemap index is the single URL to submit in Search Console; submitting the index allows Google to discover the child sitemaps. The same index is declared in `robots.txt`. The `404.html` page is not in the sitemap.

### Search Console submission checklist

1. Deploy the latest `main` branch to the live host first. GitHub commits do not by themselves prove that production is deployed.
2. Open the verified Domain property for `gulabhospitality.in` in Google Search Console.
3. Open **Sitemaps** and submit `sitemap-index.xml` (full URL: `https://gulabhospitality.in/sitemap-index.xml`).
4. Wait for Google's fetch result; confirm the index is successful and that the six child sitemaps are discovered.
5. Use URL Inspection on the homepage and each of the three property canonical URLs. Request indexing after the live deployment is confirmed.
6. Check Pages / Indexing, HTTPS, Core Web Vitals and Enhancements after Google has recrawled the site. Fix any reported issues.
7. Recheck after recrawl. Sitemap submission and Request Indexing are requests, not guarantees of indexing or ranking.

A sitemap is for URL discovery; it is not a list of every keyword. Keyword visibility is driven by page content, search intent, quality, crawlability, competition and Google's systems. Do not create duplicate or thin pages just to place more keywords in a sitemap.

### Deployment verification note

The Render workspace connection was inspected after the repository updates. The only matching Render service visible is `gulab-hospitality-preview` at `https://gulab-hospitality-preview.onrender.com`; it is linked to `https://github.com/samsahabdeenm/gulab-hospitality`, not this project's requested repository `https://github.com/Zenventora/gulab-hospitality`. It has no custom production domain shown in the service details. Its latest listed live deployment is from 5 December 2026, before the current social/schema/address commits.

Therefore, the commits in this audit are on `Zenventora/gulab-hospitality` `main`, but a production deployment to `https://gulabhospitality.in/` has **not** been verified. Do not submit or request indexing for the updated metadata until the correct production hosting service has deployed this repository and the live sitemap/property pages show these changes. The Render preview service was not reconfigured because it may be intentionally separate from production.

### NAP phone-number reconciliation pending

The property pages currently publish these enquiry numbers, while the corresponding local listing lookup returned different phone numbers:

| Property | Current website enquiry number | Local listing number surfaced in audit |
|---|---|---|
| Cloudskape | +91 84368 17949 | +91 95396 90660 |
| Serenity Suites | +91 96297 04705 | +91 96264 52000 |
| DeSanthosh Residency | +91 86676 41076 | +91 423 244 5244 |

These may be separate reservation/manager and Google Business contact numbers. They were not changed without owner confirmation. Before treating the local SEO NAP data as fully reconciled, confirm which number should be the public primary number for each property and whether a separate reservation number should also be shown.


## Canonical route migration — 2026-12-07
- Canonical public property detail URLs are now `/cloudskape/`, `/serenity-suites/` and `/desanthosh-residency/`.
- Canonical property sitemaps are `/cloudskape/sitemap.xml`, `/serenity-suites/sitemap.xml` and `/desanthosh-residency/sitemap.xml`; the sitemap index points to these URLs.
- `/properties/` remains the collection overview page. The three legacy `/properties/<property>/` HTML routes are retained as client-side/meta-refresh redirects to the canonical root-level routes.
- Property detail page canonical tags, Open Graph URLs, Hotel `@id`/`url`, parent Organization `subOrganization` references, internal links and footer links must all remain aligned to the new root-level paths.
- The shared desktop header now uses an accessible hover/focus Properties dropdown; mobile navigation lists the same three properties. The redundant property sub-navigation bar was removed.
- WhatsApp destination numbers remain intentionally unconfigured until each destination is explicitly confirmed as WhatsApp-enabled. Existing forms must not silently route to another property or the corporate number.


## Brand asset verification — 8 December 2026

The original approved Gulab Hospitality SVG at `assets/brand/gulab-hospitality-logo.svg` remains the single master logo. Parent and property OG SVG artwork now references that logo. All canonical public pages use `/favicon.svg`; the rejected experimental square logo asset was removed. Live deployment and external social crawler rendering still require production verification.
