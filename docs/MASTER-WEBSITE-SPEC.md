# Gulab Hospitality — Production Website Specification

## Brand architecture
- Parent: Gulab Hospitality
- Properties: Cloudskape, Serenity Suites and DeSanthosh Residency
- Separate division: Gulab Tours & Travels
- Corporate pages share one reusable header/footer. Each property has a consistent property-level template with a clear parent-brand link. Tours & Travels has a distinct division identity under Gulab Hospitality.
- Do not publish former operator identity, unsupported partnership attribution or invented brand story.
- Corporate LinkedIn belongs to the parent brand only. No property has a LinkedIn profile. Cloudskape has no Threads profile; Serenity Suites and DeSanthosh Residency have Threads profiles. Show only each brand's own verified profile URLs.

## Public contacts
- Gulab Hospitality: +91 94443 05200; reservations@gulabhospitality.in
- Cloudskape: +91 84368 17949; cloudskape@gulabhospitality.in
- Serenity Suites: +91 96297 04705; serenity@gulabhospitality.in
- DeSanthosh Residency: +91 86676 41076; desanthosh@gulabhospitality.in
- Never use superseded old property numbers or an unverified reservation email.
- Do not call a number a dedicated reservation number unless confirmed. Verify WhatsApp capability before configuring links.

## Public page inventory
- / — corporate homepage, brand promise, collection, travel division and enquiry.
- /about/ — approved company story and brand architecture.
- /properties/ — collection overview and distinct property pathways.
- /cloudskape/ — Cloudskape story, rooms, gallery, facilities, location, reviews, FAQs and enquiry.
- /serenity-suites/ — same reusable property structure with its own assets and verified facts.
- /desanthosh-residency/ — same reusable property structure with its own assets and verified facts.
- /experiences/ — verified Nilgiris experiences and destination editorial.
- /gallery/ — curated property-separated image portfolio.
- /tours-travels/ — travel division landing page and trip enquiry.
- /contact/ — parent and property contact paths.
- /privacy-policy/ and /terms-and-conditions/ — public legal pages.
- /404.html — helpful recovery navigation.

## Human-first content and search intent
- Write natural, specific, guest-centred English. No keyword stuffing, generic filler, AI-only hidden text, fabricated amenities, room specs, rates, packages, awards, review quotes or travel distances.
- Every public page needs distinct search intent, unique title/description/H1, useful copy, clear internal links and a relevant next action.
- Parent brand searches should land on corporate pages; property and room intent on the matching property page; travel planning on Tours & Travels.
- Build answer-led FAQs only from confirmed operational information. Give concise factual answers, not repeated keywords.
- Keep copy aligned with visible facts and client-approved details.

## Image and portfolio system
- The current Git repository image inventory contains 172 image files. This is not a complete Google Drive ZIP inventory.
- Keep an asset manifest with exact path, brand/property, category, format, dimensions, source/rights status, duplicate group, alt text, intended pages and priority.
- Visually inspect every image. Detect duplicates by file content/perceptual similarity, not filename. Avoid repeating images in the same view without a design reason.
- Classify: brand logo, rose mark, favicon, parent hero, property exterior, room category, bathroom, amenity, restaurant/food, experience, staff/story, gallery, social profile, social cover and OG share.
- Curate each property gallery separately. Parent gallery acts as an editorial portfolio and links into individual property collections.
- Use genuine property photography for accommodation claims. AI-generated visuals may be used only as clearly illustrative creative assets, never presented as real rooms, facilities, destinations or guest experiences.
- Produce responsive AVIF/WebP derivatives, explicit dimensions, suitable srcset/sizes, meaningful alt text, lazy loading below fold and priority loading for the hero.
- Use a keyboard-operable, focus-managed lightbox with close, previous/next and arrow-key controls. Respect reduced motion.
- Keep brand master logo artwork distinct from generated concept boards. Preserve the original rose motif; final vector artwork requires approval.

## Guest reviews and testimonials
- Never fabricate, rewrite as a direct quote, or combine reviews across properties.
- Each property page should show only that property's genuine Google reviews, with source attribution and link to the correct Google review/profile destination.
- The parent may feature selected genuine reviews only when each card clearly names the property and links to its original source.
- Integrate via approved Google Business Profile/API or a verified compliant provider; do not scrape reviews or hardcode stale ratings.
- If profile IDs/URLs or permissions are unavailable, do not display review cards or star ratings. Keep the component unpublished until verified.

## Google Maps and local discovery
- Each property page should show a text address, an accessible Find on Google Maps link to the correct verified pin, and directions. Embed a map only with a verified pin and approved embed/API setup.
- Verify address, pin, business name, contact and Google Business Profile ownership before publishing NAP data or LocalBusiness schema.
- Never infer distances, route times or nearby claims. Publish destination guides only after checking facts.


## Shared header and typography standards
- The shared desktop header must render only the desktop navigation; the mobile navigation stays hidden until the menu control is activated at supported breakpoints. Never allow both navigation systems to appear simultaneously.
- Keep the brand lockup, desktop navigation and enquiry CTA aligned on one row where viewport space permits. At tablet/mobile widths, collapse cleanly to the menu control without clipping, duplicate links or horizontal overflow.
- Use the approved Google Fonts pairing consistently across all public pages: Poppins for display/headings and navigation, Roboto for body copy and form controls. Keep font weights and line heights readable and consistent.

## Hero booking bars and shared planner
- The corporate homepage and property collection use a compact check-in/check-out/guest booking bar directly in the hero banner.
- Each individual property page uses the same booking-bar layout and opens the shared stay-folio enquiry dialog, prefilled with the selected dates and guest count.
- Tours & Travels uses a matching travel-planning bar with destination, travel date and traveller count, opening a journey-specific version of the same enquiry dialog.
- Contact remains the corporate enquiry hub and accepts booking-bar date/guest values through URL parameters.
- On small screens, booking controls stack into a compact two-column layout with a full-width primary action; the enquiry dialog adapts to a single-column mobile flow.

## Enquiry, booking-style forms and WhatsApp routing
- Use custom, website-native forms; do not use embedded Google Forms as the guest-facing enquiry experience.
- The form UI and sequence should feel like a clean, professional hotel reservation flow: clear sections, logical field order, readable labels, helpful validation, responsive spacing and a clear review/continue action. Keep the experience uncluttered and consistent across the parent and property pages.
- Property enquiry forms must collect the relevant booking details: guest name, mobile number, optional email, enquiry type, check-in/check-out dates, adults, children, rooms and message/preferences. Include only fields relevant to the selected property/service.
- Travel enquiry forms must collect name, mobile number, optional email, destination, starting location, travel date(s), duration, traveller count, interests/category and message.
- Each property's own page/form must route its completed enquiry to that property's own verified WhatsApp destination only: Cloudskape to Cloudskape, Serenity Suites to Serenity Suites, and DeSanthosh Residency to DeSanthosh Residency. Never send a property enquiry to another property's destination.
- A form submitted from the main Gulab Hospitality website/contact flow must route to the verified common Gulab Hospitality WhatsApp destination. The corporate form must remain distinct from the individual property routes.
- Gulab Tours & Travels enquiries must route to the separately verified travel destination when one is confirmed; otherwise use the explicitly approved corporate fallback and label it accurately.
- On submit, validate required fields and dates, assemble all entered form data into a clearly formatted message, include source brand/property, source page, form name and India-local submission timestamp, then open the correct WhatsApp chat with the complete pre-filled message.
- The guest must review the pre-filled WhatsApp message and press Send. Explain clearly that opening WhatsApp does not send the message and that an enquiry is not a confirmed reservation or booking.
- Keep routing destinations in one maintainable configuration rather than scattered hard-coded numbers. Verify each number and WhatsApp capability with the client before enabling it. If a destination is missing, do not silently route to the wrong team; show a clear fallback contact/status message.
- Provide accessible success, validation and configuration-error states. Prevent duplicate submission/opening where practical.
- Before production, persist enquiries securely server-side if the client requires a stored lead record or notifications; validate/rate-limit forms, protect against spam, restrict database access, set retention rules and provide clear success/error states. Do not claim data is saved until tested.

## SEO, social sharing and structured data
- Every indexable page: unique title, meta description, canonical, H1, semantic headings, descriptive links, Open Graph title/description/url/image and X/Twitter card metadata.
- OG image should be an absolute HTTPS URL, preferably a 1200×630 image designed for the specific brand/property page. Verify previews with social platform debuggers.
- JSON-LD should match visible verified content: Organization, WebSite, WebPage, BreadcrumbList, LodgingBusiness/Hotel for properties, ContactPoint and ImageObject. Add review/rating markup only when eligible and backed by genuine displayed data. Never invent aggregateRating, price, address, opening hours or amenity claims.
- XML sitemap contains canonical indexable pages only. robots.txt references it. llms.txt is an optional discovery aid, not a ranking guarantee.
- Maintain a root sitemap index that points to the corporate/main sitemap and separate property-level sitemap files where useful. Every sitemap must contain only live, canonical, indexable URLs for its own scope; keep the index, robots.txt reference and individual sitemap contents synchronized. Validate XML and all listed URLs before submitting the sitemap index in Google Search Console. Record submission/processing status separately; repository files alone do not prove Google has processed them.
- Local SEO: consistent verified name/address/phone, property-specific pages, genuine review links, useful location content and Google Business Profile accuracy.
- Measure Search Console, Bing Webmaster Tools, GA4/GTM only when approved, consent-aware analytics, enquiry/WhatsApp/phone events, UTMs, referral sources and Core Web Vitals.
- No guarantee of rankings, search inclusion, AI answers or AI citations.

## Accessibility, performance and security
- Target WCAG 2.2 AA: semantic landmarks, keyboard access, visible focus, form labels, contrast, alt text, reduced motion and accessible gallery/dialogs.
- Test widths 320, 360, 375, 390, 430, 768, 820, 1024, 1280, 1366, 1440 and 1920+.
- Optimize AVIF/WebP, image sizes, font loading, CSS/JS payload, lazy loading and layout stability. Monitor LCP, INP and CLS.
- Use HTTPS, security headers, server-side validation, spam prevention, least-privilege database access and backups.
- Internal management tools must remain private. No client admin login is part of this public site.

## Outstanding launch gates
- Confirm legal operating entity, privacy contact and final legal wording.
- Confirm property addresses, map pins, amenities, room inventory, check-in/policies and review URLs.
- Verify social profile URLs for each property and Tours & Travels.
- [x] Approve and implement final logo master, favicon and branded social share artwork (2026-12-08).
- Confirm common, property-specific and travel WhatsApp destinations and WhatsApp capability.
- Implement and test the booking-style custom forms and correct per-brand WhatsApp routing, including complete message contents and error states.
- Implement/test secure lead persistence, spam controls, analytics consent and retention where required.
- Validate sitemap index, main sitemap and individual property sitemaps; verify Google Search Console submission and processing.
- Complete link, schema, accessibility, responsive, security, SEO and performance audits before production release.

## Approved portfolio visual direction (2026-12-06)
- Use a shared 1280px maximum content container across desktop page sections, header content, gallery and footer; narrower viewports must shrink fluidly without horizontal overflow.
- Use an editorial/asymmetric composition rather than repeating centered headings and identical card grids. Vary section layouts intentionally: property imagery left with copy right, Tours & Travels copy left with panoramic image right, experience tiles beside a left-aligned introduction, gallery collage beside a title panel, and story image/content split.
- Maintain one coherent design system across the parent homepage, properties collection, experiences, gallery, Tours & Travels, about, contact and property detail pages: approved Poppins/Roboto typography, forest/ivory/gold palette, consistent spacing, image treatment, buttons and footer/social alignment.
- The homepage content order is hero, properties, Tours & Travels, experiences, combined property gallery, story/highlights and aligned footer.
- Preserve original property photography and only publish factual room/amenity/travel claims that are verified. The design system must not imply unverified booking availability or services.


## Canonical property URL and navigation update (2026-12-07)
- The header uses a Properties dropdown. Hover/focus on desktop reveals Cloudskape, Serenity Suites and DeSanthosh Residency; mobile navigation shows the same three property links in a stacked list.
- Canonical public property routes are `/cloudskape/`, `/serenity-suites/` and `/desanthosh-residency/`. The `/properties/` page remains the collection overview, not a parent URL prefix for property detail pages.
- Each property has a root-level static route folder and its own `sitemap.xml`. The sitemap index references those three root-level property sitemaps.
- Legacy `/properties/<property>/` page URLs are retained as lightweight redirects to the canonical root-level routes. Internal navigation, canonical metadata, Open Graph URLs and Hotel schema IDs use the root-level URLs.
- Property detail pages use one shared main header; the former secondary property-section bar has been removed to avoid a stacked/double-header appearance.


## Final parent-brand identity (8 December 2026)

- The sole approved Gulab Hospitality master logo is `/assets/brand/gulab-hospitality-logo.svg`.
- Do not use experimental or reconstructed square logo variants as the master brand mark.
- Header, footer, parent brand references, and Organization structured data must use the approved master SVG.
- Social preview artwork: `/og-image.svg`; property preview artwork: `/assets/brand/og-cloudskape.svg`, `og-serenity-suites.svg`, and `og-desanthosh-residency.svg`.
- Browser favicon: `/favicon.svg`, composed from the approved master logo and the existing forest-green / gold palette.
- Approved palette remains forest green `#062a21`, forest `#104538`, gold `#c79b48`, light gold `#e8cb8d`, and ivory `#f7f2e7`.


## Premium property identities and owner feedback (14 December 2026)

- Parent brand remains Gulab Hospitality with the approved gold master logo, forest-green/gold/ivory identity and Poppins/Roboto typography.
- Individual property pages must not look like copies of one hotel template. Keep a shared navigation, enquiry and accessibility foundation while allowing each property its own art direction:
  - Cloudskape: immersive nature-led photography, moss/forest tones and warm brass accents.
  - Serenity Suites: contemporary boutique presentation, stone/slate neutrals and champagne accents.
  - DeSanthosh Residency: classic city-hospitality presentation, burgundy and warm ivory.
- Use genuine property-specific photography from the repository. Never represent generated or unrelated imagery as real rooms or facilities.
- Room and amenity copy must be supported by the actual photo inventory or client-confirmed operational facts.
- Tours & Travels should be a visible business division with destination discovery and journey-style enquiry pathways. Do not present journey-style preferences as fixed packages. Fixed packages, destinations, routes, itineraries, inclusions, transport and prices require confirmation by the travel team before publication.
- Preserve canonical URLs, booking bars, enquiry forms, property-specific routing, structured data, social metadata and existing functional behavior during visual refinements.
