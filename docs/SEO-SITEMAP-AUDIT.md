# Gulab Hospitality — SEO Sitemap Audit

Audit date: 2026-12-07
Repository: Zenventora/gulab-hospitality
Branch: main

## Current sitemap architecture

The public sitemap index is `https://gulabhospitality.in/sitemap-index.xml` and references six child sitemaps:

1. `/sitemap.xml`
2. `/properties/cloudskape/sitemap.xml`
3. `/properties/serenity-suites/sitemap.xml`
4. `/properties/desanthosh-residency/sitemap.xml`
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

- https://gulabhospitality.in/properties/cloudskape/
- https://gulabhospitality.in/properties/serenity-suites/
- https://gulabhospitality.in/properties/desanthosh-residency/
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
