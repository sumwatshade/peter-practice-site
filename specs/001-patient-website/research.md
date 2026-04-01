# Research: CMS choice and content model

Date: 2026-03-31

Recommendation: Sanity (hosted studio)

Rationale:
- Editor experience: Sanity Studio offers a highly customizable editing UI, preview support, and role-based access useful for a solo practitioner or editorial assistant.
- Flexibility: Structured content (blocks, arrays, references) fits the site's needs: practitioner profile, public pages, conditions, testimonials, and consent records.
- Integration: `@sanity/client` and GROQ make it straightforward to fetch content at build-time or via ISR for Next.js.
- Hosted option: Sanity's hosted management reduces ops burden; local Studio folder can be kept under `cms/` for developer edits.
- Community & tooling: Good ecosystem for image handling, SEO fields, and previews.

Content model summary (high level):
- `PractitionerProfile` (document): name, title, headshot, bio, approach, logistics, feesSummary, contactInfo (phone/email/bookingLink)
- `PublicPage` (document): title, slug, summary, content (Portable Text), publishDate, seoTitle, seoDescription
- `Condition` (document): title, slug, summary, symptoms, approach, expectedTimeline, relatedResources
- `Testimonial` (document): text, authorName, attribution, date, anonymize, consent (reference to ConsentRecord)
- `ConsentRecord` (document): signerName, consentDate, consentText, allowedAttribution, notes

Next steps:
- Provision a Sanity project (hosted) or scaffold local Studio under `cms/` and ensure environment variables for `SANITY_PROJECT_ID` and `SANITY_DATASET` are documented in `quickstart.md`.
- Add preview URL configuration and sample seeded content for primary pages (landing, about, one condition page).
