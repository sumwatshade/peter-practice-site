# Feature Specification: Patient-facing Website for Peter Hsu

**Feature Branch**: `001-patient-website`  
**Created**: 2026-03-31  
**Status**: Draft  
**Input**: User description: "Build a patient-facing website for patients to connect with Peter Hsu, a private practice therapist; multiple pages describing the practice and detailed pages for conditions Peter works with."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Find and contact the practitioner (Priority: P1)

As a prospective patient I want to quickly find who Peter Hsu is, understand his approach, and contact or request an appointment so I can decide whether to reach out.

**Why this priority**: This is the core conversion flow — it directly enables new patient outreach.

**Independent Test**: From the home page, a tester can locate contact information or the booking/contact form and successfully submit a request that reaches the practice (confirmation message shown).

**Acceptance Scenarios**:
1. **Given** a new visitor on the landing page, **When** they scan the header and hero, **Then** they can see Peter's name, specialty, and a clear primary CTA (contact/booking) within the first viewport.
2. **Given** a visitor who clicks the contact CTA, **When** they submit the contact form with valid inputs, **Then** they see a confirmation message and a contact record is recorded or forwarded to the practitioner per the chosen handling approach.

---

### User Story 2 - Learn about the practice and therapist (Priority: P2)

As a prospective patient I want an About page describing Peter's background, therapeutic approach, session logistics, fees, and practical information to evaluate fit.

**Why this priority**: Helps set expectations and reduces intake friction; supports informed decisions and reduces unnecessary contacts.

**Independent Test**: A tester can navigate to About, read sections describing qualifications, approach, and logistics, and confirm the presence of key content blocks (qualifications, approach, session details, how to get started).

**Acceptance Scenarios**:
1. **Given** the About page, **When** a user scrolls, **Then** they encounter discrete sections: `Who I am`, `Approach`, `Conditions I treat`, `Session logistics`, and `How to get started`.

---

### User Story 3 - Explore condition-specific pages (Priority: P3)

As a visitor I want to read focused pages describing the conditions Peter treats (e.g., anxiety, depression, trauma, relationships) and typical therapy approaches so I can self-identify relevance.

**Why this priority**: Improves SEO, empowers visitors, and increases conversion by matching concerns to services.

**Independent Test**: For each published condition page, a tester can verify descriptive copy, common symptoms, what therapy looks like, expected outcomes, and links to contact/booking.

**Acceptance Scenarios**:
1. **Given** a condition page, **When** a user reads the content, **Then** they can click a clear link to contact or book and see consistent CTA placement across pages.

---

### Edge Cases

- Visitors with slow connections: primary content and contact CTA must be accessible even if rich media fails to load.
- Users who require accessibility accommodations: content must be navigable via keyboard and screen readers for primary flows.
- Visitors accessing via mobile: layout must keep CTA and contact flow visible without excessive scrolling.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The site MUST provide a public landing page with a clear primary CTA to contact or request an appointment.
- **FR-002**: The site MUST include an `About` page detailing practitioner qualifications, therapeutic approach, session logistics, fees/insurance summary, and how to start.
- **FR-003**: The site MUST include a set of condition-specific pages (initial set: Anxiety, Depression, Trauma/PTSD, Relationship/Couples, Stress/Adjustment) with standardized sections: symptoms, therapy approach, expected timeline, and CTA.
- **FR-004**: The site MUST provide a contact/interest capture mechanism (contact form or booking link). The handling of submitted contact data MUST follow the chosen privacy/security approach (see [NEEDS CLARIFICATION: Contact data handling & PHI storage]).
- **FR-005**: Each public page MUST display practitioner contact details (phone number and/or booking link) prominently in header or footer.
- **FR-006**: All primary user journeys (landing → about → contact) MUST be testable end-to-end and include visible success/failure feedback for users.
- **FR-007**: The site MUST meet basic accessibility standards for primary flows (keyboard navigation, semantic headings, alt text for images); primary flows MUST be WCAG AA validated.
- **FR-008**: Content MUST be editable by a content owner (mechanism TBD); a deployment process for publishing content MUST be documented in the spec's quickstart.

*Scope note*: Advanced features such as user accounts, secure client portals, or in-site therapy messaging are out of scope for v1 unless explicitly requested.

### Key Entities *(include if feature involves data)*

- **PractitionerProfile**: public-facing profile content (name, qualifications, approach, headshot, session logistics, fees summary).
- **PublicPage**: landing/about/condition/resource pages with metadata (title, slug, summary, canonical URL, publish date).
- **ContactSubmission**: captured interest from visitor (name, contact method, message, timestamp, source page) — storage/forwarding policy requires clarification.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 95% of test users can locate the primary contact CTA from the landing page within 15 seconds.
- **SC-002**: Contact/interest capture attempts succeed (form validation + submission) in >= 99% of test attempts (synthetic test).
- **SC-003**: Key pages (landing, about, at least one condition page) are accessible and usable on mobile; primary CTA visible without additional clicks on at least 90% of common mobile viewport sizes.
- **SC-004**: WCAG AA pass for primary flows (landing → about → contact) in automated accessibility checks and manual spot checks.
- **SC-005**: Content owners can publish or update a condition page and have the change live within the documented deployment window (assumption: standard deploy process — see Assumptions).

## Assumptions

- The practitioner will provide written content, headshot, and logos for initial pages.
- Scheduling may be handled by an external booking provider or via a simple contact form; which approach will be decided in the clarification questions below.
- No user accounts or secure client portal required for v1; sensitive clinical notes and PHI storage are out of scope unless clarified.
- The site will be hosted on a provider that supports standard HTTPS; domain and DNS provisioning will be provided by the practitioner or their administrator.

Contact data handling & PHI storage — DECISION: Option A (Non-PHI, minimal fields)
- The contact form will be limited to minimal contact fields only: `name`, `email`, `phone` (optional), and a brief `message` textbox. The form will include a short privacy notice instructing visitors not to include sensitive health details. Submissions will be forwarded to the clinician's email or booking provider and will NOT be stored long-term on the public site (no persistent PHI storage on the site). Any richer intake requiring health details will be deferred to the booking provider or handled offline.

Scheduling integration — DECISION: Option B (Embed booking widget)
- The site will embed a booking widget provided by the practitioner's chosen scheduling provider (e.g., Calendly, Acuity). The widget will be configured to use the practitioner's scheduling account; privacy and cookie implications will be documented in the quickstart and privacy notes. Embedding improves UX while keeping calendar management with the external provider.

Testimonials and sensitive content — DECISION: Option C (Full testimonials with documented consent)
- Testimonials may be included in v1 if the practitioner provides documented, written consent for each testimonial. The site MUST store only the consent metadata (consent date, consent text reference, and a redaction flag) in a minimal consent registry (not clinical notes). Displayed testimonials will include an attribution only if consent explicitly permits it; otherwise testimonials will be anonymized. The consent registry is administrative and MUST be exportable on request.
---
End of spec (draft). Update after clarifications are resolved.
