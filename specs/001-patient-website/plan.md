# Implementation Plan: Patient-facing Website for Peter Hsu

**Branch**: `001-patient-website` | **Date**: 2026-03-31 | **Spec**: [spec.md](specs/001-patient-website/spec.md)

## Summary

Build a responsive Next.js site hosted on Netlify to present the practitioner profile, practice information, and condition-specific content. Content will be managed via Sanity (recommended) so non-technical users can edit pages; scheduling will use an embedded widget and contact capture will be minimal and forwarded (no persistent PHI on site).

## Technical Context

- Language/Version: JavaScript / TypeScript (TS optional) with Next.js (>=13, App Router optional but recommend Pages Router for simpler Netlify compatibility)  
- Primary Dependencies: `next`, `react`, `react-dom`, `tailwindcss` (recommended), `sanity` (or chosen CMS), `@sanity/client`, `axios` or `fetch`  
- CMS: Sanity (recommended) — alternative: Contentful or Netlify CMS (git-backed).  
- Hosting: Netlify (supports Next.js builds and functions)  
- Contact handling: Netlify Forms (or Formspree) to forward minimal contact submissions to practitioner email — no long-term PHI storage on the public site.  
- Scheduling: Embedded booking widget (provider to be provided by practitioner, e.g., Calendly).  
- Testing: Jest + React Testing Library for unit tests; Cypress for E2E; axe-core / cypress-axe for accessibility checks; Lighthouse CI for performance.  
- Performance Goals: Lighthouse score >= 90 for performance/SEO/accessibility on primary pages; Core Web Vitals within recommended thresholds.  

## Constitution Check

GATE: Must pass before Phase 0 research. Required gates (enforced by plan):
- Tests: Unit tests for components + accessibility tests must be present for primary flows.  
- Coverage: Critical logic should have strong unit coverage; aim for 80-90% where feasible.  
- Accessibility: Primary flows (landing → about → contact) must pass WCAG AA checks in automated runs.  

Test-First Enforcement (NON-NEGOTIABLE): In line with the project constitution, the development workflow MUST follow a test-first approach. Before implementing a page or component, a developer MUST add failing unit or E2E tests that express the acceptance criteria. CI will validate the red→green test cycle and merging is blocked until tests pass.

If any gate is violated, document justification in `specs/001-patient-website/plan.md` and adjust scope.

## Project Structure

```
web/ (Next.js project root)
├── public/                # images, manifest
├── pages/                 # Next.js pages (or app/ if chosen)
│   ├── index.js           # landing page
│   ├── about.js           # about page
│   ├── contact.js         # contact / booking / embedded widget
│   └── conditions/        # condition-specific pages (slugged)
├── components/            # shared UI components (Header, Footer, CTA, PageLayout)
├── lib/                   # cms client, form helpers, utils
├── styles/                # Tailwind + CSS
└── tests/                 # unit + integration + cypress

cms/ (Sanity studio - optional separate repo or folder)
```

Structure Decision: Single Next.js project with CMS in a sibling repo or `cms/` folder for Sanity Studio (deployable separately). Prefer CMS hosted/studio access for non-technical editors.

## Phase 0: Research & Setup

1. Choose CMS provider (Sanity recommended) and provision a project (or create account).  
2. Define CMS content model: `PractitionerProfile`, `PublicPage`, `Condition`, `Testimonial`, `ConsentRecord`.  
3. Create design tokens and initial Tailwind setup to match visual polish requirements.  

Deliverable: `research.md` (CMS provider rationale + content model decisions).  

## Phase 1: Foundational (Blocking prerequisites)

T001 Initialize Next.js project in `web/` with TypeScript (optional) and Tailwind.  
T002 Initialize Git, set Netlify build settings (`next build`, `next export` if static), and add Netlify config for forms and redirects.  
T003 Integrate Sanity Studio scaffold in `cms/` (or provision a hosted Sanity project).  
T004 Create CMS schemas for `PractitionerProfile`, `PublicPage`, `Condition`, `Testimonial`, `ConsentRecord`.  
T005 Implement `lib/cms.js` client to fetch content from Sanity at build time or via ISR.  
T006 Implement CI configuration early: configure CI to run tests, linters, accessibility checks, and build verification as a gating condition before merging any implementation changes.  
T006a Define CMS acceptance criteria: editor roles, preview/draft workflow, publish/rollback policy, consent metadata handling, and publishing SLA; document in `specs/001-patient-website/data-model.md` and `quickstart.md`.

Checkpoint: Site builds in CI using sample content from the CMS and primary pages render without errors.

## Phase 2: Core Pages & Content

T010 Landing page (`pages/index.js`): hero with practitioner intro, primary CTA, core services.  
T011 About page (`pages/about.js`): practitioner story, approach, logistics, fees summary.  
T012 Condition list (`pages/conditions/index.js`) and condition detail (`pages/conditions/[slug].js`) pages populated from CMS.  
T013 Contact page (`pages/contact.js`): embed booking widget, include contact form using Netlify Forms (minimal fields). Include privacy notice and CTA.  
T014 Header/Footer components with prominent contact CTA and accessible navigation.  
T015 Testimonial component and consent metadata UI in CMS.  

Testing tasks:
- Write unit tests for `Header`, `Footer`, `ContactForm`, and `ConditionPage` components (Jest + RTL).  
- Add accessibility tests (axe) for primary pages.  

## Phase 3: CMS Integration & Editor UX

T020 Content modeling review with practitioner; add initial content (headshot, about copy, condition pages).  
T021 Configure Sanity Studio access for non-technical editors (role-based access, simple onboarding doc).  
T022 Implement preview URLs and draft-preview workflow for editors.  

## Phase 4: QA, Accessibility, Performance

T030 Run E2E tests with Cypress: landing→about→contact flow with synthetic form submission (validate Netlify form hook).  
T031 Lighthouse CI run for primary pages; tune images, fonts, and caching to meet performance goals.  
T032 Manual accessibility spot-checks and keyboard navigation validation.  

## Phase 5: Deploy & Handoff

T040 Final Netlify deploy: connect repo + environment variables for CMS client and booking provider config.  
T041 Create `quickstart.md` for content editors: how to edit pages, publish, and manage testimonials/consents.  
T042 Post-launch: monitor logs and analytics; fix accessibility or performance regressions if any.

## Tasks & Ownership (suggested ordering)

- Sprint 0 (Setup): T001, T002, T003, T004, T005  
- Sprint 1 (Core pages): T010, T011, T014, T012, T013  
- Sprint 2 (CMS + Editor UX): T020, T021, T022  
- Sprint 3 (QA & polish): T030, T031, T032  
- Release: T040, T041, T042

## Testing & CI

- Unit: Jest + React Testing Library  
- E2E: Cypress with `cypress-axe` for accessibility assertions  
- Performance: Lighthouse CI in CI pipeline  
- Coverage: upload coverage artifacts and fail build if major drops occur  

## Quickstart & Deliverables

- `specs/001-patient-website/plan.md` (this file)  
- `specs/001-patient-website/research.md` (CMS rationale + content model)  
- `specs/001-patient-website/data-model.md` (entity definitions)  
- `specs/001-patient-website/quickstart.md` (editor handoff)  
- Production-ready `web/` Next.js app and optional `cms/` Sanity Studio

## Next Steps (by me unless you prefer otherwise)

1. Create `research.md` with Sanity vs Contentful comparison and finalize CMS decision. (I recommend Sanity.)  
2. Scaffold the Next.js project and add Tailwind + a simple layout + placeholder pages.  
3. Create CMS schemas and wire a demo dataset so content editors can preview.

---
Plan generated by automation on 2026-03-31.
