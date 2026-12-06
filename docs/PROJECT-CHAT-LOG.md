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
