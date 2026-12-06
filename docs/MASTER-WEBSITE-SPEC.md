# Gulab Hospitality — Master Website Build Specification

Status: implementation in progress on `feat/gulab-premium-hospitality-rebuild`  
Repository: `Zenventora/gulab-hospitality`  
Current approved visual direction: Concept A — deep emerald, champagne gold, single rose and G monogram. Final approved vector logo remains pending; do not treat generated concept artwork as production master.

## Brand architecture
- Parent: Gulab Hospitality
- Properties: Cloudskape; Serenity Suites; DeSanthosh Residency
- Division: Gulab Tours & Travels
- Never show the excluded former operator/brand identity or “by VOYE HOMES”.
- Corporate LinkedIn only. No property LinkedIn.
- Cloudskape has no Threads. Do not render its Threads icon/link.
- Render only social platforms confirmed for each brand; exact property profile URLs must be verified before linking.

## Public contacts (working specification)
- Main phone: 9444305200
- Reservations email: reservation@gulabhospitality.in (user supplied)
- Cloudskape: 8436817949; cloudskape@gulabhospitality.in
- Serenity Suites: 9629704705; serenity@gulabhospitality.in
- DeSanthosh Residency: 8667641076; desanthosh@gulabhospitality.in
- All emails lowercase.
- Do not display Daniel or Abhishek email addresses.
- Old property phone numbers in legacy HTML/checklists are superseded and must not be used.
- Reservation email operational status and WhatsApp capability/numbers need operational verification before launch.

## Routing rules
- Property subsite enquiry: route to that property's configured WhatsApp destination.
- Main corporate website enquiry: route to main Gulab Hospitality WhatsApp, including travel enquiries and property enquiries submitted from the main site.
- Include customer fields, enquiry type, property/destination, source website, source page, form name, timestamp and lead reference in prefilled WhatsApp text.
- WhatsApp click does not prove message sent. Persist leads to a backend before production; Supabase project ID/connection and schema were not found in prior project context. Do not claim database persistence until integrated and tested.
- Do not invent WhatsApp numbers; use placeholders/config values until confirmed.

## Page plan
Corporate:
- / (Home)
- /about/
- /properties/
- /experiences/
- /gallery/
- /contact/
- /tours-travels/
- /privacy-policy/
- /terms-and-conditions/
- /404.html

Property pages for each:
- /properties/{slug}/
- /properties/{slug}/about/
- /properties/{slug}/rooms/
- /properties/{slug}/amenities/
- /properties/{slug}/gallery/
- /properties/{slug}/location/
- /properties/{slug}/reviews/
- /properties/{slug}/faqs/
- /properties/{slug}/enquiry/
- Individual room detail URLs only when confirmed room inventory and unique content justify them.

Tours:
- /tours-travels/
- /tours-travels/categories/
- /tours-travels/destinations/
- /tours-travels/custom-trips/
- /tours-travels/enquiry/
- /tours-travels/faqs/

## Design system
- Premium five-star hospitality editorial direction; emerald/forest green, champagne gold, warm ivory, restrained rose accent.
- Original single rose motif retained; generated logo is a concept only pending client-approved original logo asset.
- Corporate header/footer reusable and identical across corporate pages.
- Each property has a consistent property-specific header/footer template, parent brand link and property identity.
- Tours & Travels has a consistent division layout.
- Official social platform marks; Lucide-style consistent UI icons.
- Cinematic hero, purposeful parallax, scroll reveals, subtle micro-interactions, galleries/lightboxes; avoid motion overload and respect prefers-reduced-motion.
- Responsive breakpoints and tests: 320, 360, 375, 390, 430, 768, 820, 1024, 1280, 1366, 1440, 1920+.
- WCAG 2.2 AA target, semantic HTML, alt text, ARIA only where needed, keyboard focus and contrast.
- Optimize AVIF/WebP, dimensions, lazy loading, hero priority, font loading and Core Web Vitals.

## SEO / AI discoverability
- Unique title, description, H1, semantic headings, intent map, internal links, canonical, robots meta, OG/Twitter metadata for every indexable page.
- robots.txt, sitemap index and per-section sitemaps, llms.txt, JSON-LD structured data, breadcrumbs, clean URLs, redirects, image/video metadata, hreflang for actual language versions.
- Schema based only on verified visible facts. Candidate types: Organization, WebSite, WebPage, Hotel/LodgingBusiness as appropriate, BreadcrumbList, ImageObject, VideoObject, ContactPoint, Article, FAQPage where eligible, TouristTrip where accurate.
- Crawler policies separately evaluate Googlebot, Bingbot, OAI-SearchBot, GPTBot and Google-Extended; do not confuse search crawling with model-training controls.
- llms.txt is included as an informational discovery aid, not a ranking or indexing guarantee.
- Local SEO: accurate individual profiles, NAP consistency, genuine reviews and property attribution.
- AEO/GEO: answer-led FAQs, factual property entity blocks, source-backed and human-first content. No hidden AI-only text, fake reviews, fabricated amenities, prices, distances or packages.
- Analytics: GA4, Search Console, Bing Webmaster Tools, Core Web Vitals, form/WhatsApp/phone events, UTM/source attribution and AI referral observations.

## Asset inventory
See `docs/asset-manifest.json` for every image path in the current Git repository tree. There are 172 image files in the current tree snapshot. This is not evidence of a Drive ZIP inventory. Visual review, duplicate audit and page mapping remain required before final use.

## Launch gates
1. Confirm final Gulab logo artwork and deliver vector/transparent/raster/social variants.
2. Verify property addresses, actual room inventory, amenities, property social profile URLs, domain canonical and WhatsApp-enabled destinations.
3. Confirm Reservations email mailbox works.
4. Connect Supabase and implement/test lead persistence, spam protection and privacy handling.
5. Run link, form, schema, accessibility, responsive, security, SEO and performance audits.
6. Deploy only after launch gates are satisfied. No ranking, AI citation or booking confirmation guarantees.
