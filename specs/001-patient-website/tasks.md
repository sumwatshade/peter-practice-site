---
description: "Task list for Patient-facing Website feature"
---

# Tasks: Patient-facing Website (001-patient-website)

**Input**: Design documents from `/specs/001-patient-website/` (spec.md, plan.md)

## Phase 1: Setup (Shared Infrastructure)

- [ ] T000 [P] **TDD Gate (TEST-FIRST)**: Create failing tests for primary flows/components (landing, about, contact) and E2E skeletons that demonstrate expected failures before implementation begins. These tests MUST be present and failing prior to editing implementation code.
- [ ] T001 [P] Initialize repository structure and directories: create `web/`, `cms/`, and `specs/001-patient-website/docs/`
- [ ] T002 [P] Initialize Next.js project in `web/` with TypeScript (optional) and Tailwind config: `web/package.json`, `web/next.config.js`, `web/tailwind.config.js`
- [ ] T003 Create Netlify configuration and environment scaffolding: `web/netlify.toml`, `web/.netlify/` (if needed)
- [ ] T004 [P] Configure linting, formatting, and basic CI pipeline files: `.eslintrc`, `.prettierrc`, `.github/workflows/ci.yml`
 - [ ] T001 [P] **TDD Gate (TEST-FIRST)**: Create failing tests for primary flows/components (landing, about, contact) and E2E skeletons that demonstrate expected failures before implementation begins. These tests MUST be present and failing prior to editing implementation code.
 - [x] T001 [P] Initialize repository structure and directories: create `web/`, `cms/`, and `specs/001-patient-website/docs/`
 - [x] T002 [P] Initialize Next.js project in `web/` with TypeScript (optional) and Tailwind config: `web/package.json`, `web/next.config.js`, `web/tailwind.config.js`
 - [x] T003 Create Netlify configuration and environment scaffolding: `web/netlify.toml`, `web/.netlify/` (if needed)
 - [x] T004 [P] Configure linting, formatting, and basic CI pipeline files: `.eslintrc`, `.prettierrc`, `.github/workflows/ci.yml`

---

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T005 [P] Provision CMS and scaffold Sanity Studio in `cms/` or provision hosted Sanity project (create `cms/schemas/` files)
- [ ] T006 [P] Implement CMS client and helpers in `web/lib/cms.js` (or `web/lib/cms.ts`) to fetch `PractitionerProfile`, `PublicPage`, `Condition`, `Testimonial` content
- [ ] T007 [P] Create design tokens and base styles: `web/styles/tokens.css`, `web/styles/globals.css`, update `tailwind.config.js`
- [ ] T008 Implement CI gates to run tests, lint, and accessibility checks (`.github/workflows/ci.yml`) — MUST pass before merging feature work (CI gating is a Foundational blocker)
- [ ] T006a Define CMS acceptance criteria: editorial roles, preview/draft workflow, publish/rollback policy, consent metadata handling, and publishing SLA (document in `specs/001-patient-website/data-model.md` and `quickstart.md`)

---

## Phase 3: User Story 1 - Find and contact the practitioner (Priority: P1)

- [ ] T009 [US1] Create `web/pages/index.js` (landing page): hero, intro, primary CTA, services summary
- [ ] T010 [US1] Create `web/components/Header.jsx` and `web/components/Footer.jsx` with prominent contact CTA and accessible navigation
- [ ] T011 [US1] Create `web/pages/contact.js` implementing Netlify Forms and embedding booking widget (provider widget script) and privacy notice
- [ ] T012 [US1] Implement `web/components/ContactForm.jsx` and `web/lib/form-handler.js` to forward minimal contact submissions (name, email, phone, message) to configured email/provider
- [ ] T013 [US1] Add unit tests for `Header`, `Footer`, and `ContactForm` in `web/tests/unit/`

---

## Phase 4: User Story 2 - Learn about the practice and therapist (Priority: P2)

- [ ] T014 [US2] Create `web/pages/about.js` populated from CMS `PractitionerProfile` fields (Who I am, Approach, Logistics, Fees)
- [ ] T015 [US2] Create `cms/schemas/practitionerProfile.js` and seed initial content in Sanity (or CMS dashboard)
- [x] T015 [US2] Create `cms/schemas/practitionerProfile.js` and seed initial content in Sanity (or CMS dashboard)
- [ ] T016 [US2] Add unit and integration tests for `About` content rendering in `web/tests/`

---

## Phase 5: User Story 3 - Explore condition-specific pages (Priority: P3)

- [ ] T017 [US3] Create `web/pages/conditions/index.js` (list) and `web/pages/conditions/[slug].js` (detail) templates; wire to CMS `Condition` documents
- [ ] T018 [US3] Create `cms/schemas/condition.js` and seed condition pages (Anxiety, Depression, Trauma, Relationships, Stress)
- [x] T018 [US3] Create `cms/schemas/condition.js` and seed condition pages (Anxiety, Depression, Trauma, Relationships, Stress)
- [ ] T019 [US3] Implement `web/components/ConditionCard.jsx` and `web/components/ConditionPage.jsx` with CTAs linking to contact/booking
- [ ] T020 [US3] Add unit tests for condition components and an integration test for condition navigation

---

## Phase 6: Testimonials, Consent & Editor UX

- [ ] T021 [P] Create `cms/schemas/testimonial.js` and `cms/schemas/consentRecord.js` to store testimonial content and consent metadata
- [x] T021 [P] Create `cms/schemas/testimonial.js` and `cms/schemas/consentRecord.js` to store testimonial content and consent metadata
- [ ] T022 [P] Implement `web/components/TestimonialList.jsx` and editorial preview support for testimonials
- [ ] T023 [P] Write `specs/001-patient-website/quickstart.md` with CMS editor instructions and consent handling process

---

## Phase 7: QA, Accessibility, Performance

- [ ] T024 [P] Add Cypress E2E tests for primary flow: landing → about → contact (synthetic form submission) in `web/tests/e2e/`
- [ ] T025 [P] Add accessibility tests using `cypress-axe` and automated axe checks in CI
- [ ] T026 [P] Add Lighthouse CI config and performance budgets (`.lighthouserc.js`) and tune images/fonts
 - [ ] T030 [P] Add usability verification for SC-001: moderated 5-user usability check plan and automated synthetic CTA-timing checks (measure time-to-CTA on representative viewports); add results to QA reports and CI artifacts

---

## Phase 8: Deploy & Handoff

- [ ] T027 Final Netlify deploy: connect `web/` to Netlify, set env vars for CMS and widget config, and verify production behavior
- [ ] T028 Create `specs/001-patient-website/quickstart.md` and deliver editor onboarding + handoff checklist
- [ ] T029 Monitor post-launch: logs, analytics, accessibility regressions; schedule fixes

---

## Dependencies & Execution Order

- Setup (Phase 1) tasks should be completed before Foundational (Phase 2).
- Foundational tasks block user story implementation.
- User stories may be implemented in parallel after foundational tasks complete (tasks marked `[P]` are parallelizable).

## Parallel Opportunities

- Initial tooling and linters (T002, T004) can be run in parallel with CMS provisioning (T005).
- Component development (Header, Footer, ContactForm, Condition components) can be worked on in parallel by multiple developers.

## Implementation Strategy

1. MVP (deliverable): landing page + about + contact with embedded scheduler and CMS-managed content for at least one condition page.
2. Incrementally add remaining condition pages, testimonials, and editor UX polish.

---

Generated tasks for feature `001-patient-website` on 2026-03-31.
