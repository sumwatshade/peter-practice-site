<!--
Sync Impact Report
Version change: [unknown] -> 1.0.0
Modified principles:
 - [PRINCIPLE_1_NAME] -> I. Test-First & High Coverage (NON-NEGOTIABLE)
 - [PRINCIPLE_2_NAME] -> II. Code Quality & Maintainability
 - [PRINCIPLE_3_NAME] -> III. User Experience Consistency & Visual Polish
 - [PRINCIPLE_4_NAME] -> IV. Release, Versioning & Change Discipline
 - [PRINCIPLE_5_NAME] -> V. Observability, Error Handling & Performance
Added sections:
 - Constraints & Standards
 - Development Workflow
Removed sections:
 - None
Templates requiring updates:
 - .specify/templates/plan-template.md ⚠ pending (Constitution Check needs explicit gates)
 - .specify/templates/spec-template.md ⚠ pending (mandatory testing sections should reference "MUST" targets)
 - .specify/templates/tasks-template.md ⚠ pending (task templates should reflect test-first enforcement)
 - .specify/templates/commands/*.md ⚠ pending (no commands dir found; verify agent command docs)
Runtime guidance docs:
 - README.md ⚠ pending (not present in repo root)
Follow-up TODOs:
 - TODO(RATIFICATION_DATE): provide original adoption date for the constitution
-->

# peter-practice-site Constitution

## Core Principles

### I. Test-First & High Coverage (NON-NEGOTIABLE)
All new work MUST start with failing automated tests that define the expected
behavior (unit, integration, or end-to-end as appropriate). Core logic MUST
maintain high coverage targets: critical libraries and business logic SHOULD
have >= 90% unit coverage; integration tests MUST cover primary user journeys.
CI pipelines MUST fail the build if tests regress or key coverage thresholds are
not met. Test artifacts (fixtures, contract tests) MUST be checked into source
control and exercised in CI.

### II. Code Quality & Maintainability
Code MUST be readable, well-documented, and idiomatic for the chosen
language. Linting, formatting, and static analysis MUST run in CI and pass on
every PR. Pull requests SHOULD be small, limited in scope, and include a clear
description and test plan. All public APIs and modules MUST include usage
examples and inline documentation for maintainability.

### III. User Experience Consistency & Visual Polish
User-facing changes MUST preserve consistent UX patterns and a cohesive visual
language. Implement a project style guide (tokens, colors, spacing, typography)
and a minimal accessible component library. Accessibility basics (WCAG AA)
MUST be validated for primary flows. Visual polish is required: UI changes
MUST be pixel-consistent with the style guide and reviewed during QA.

### IV. Release, Versioning & Change Discipline
Releases MUST follow semantic versioning for public artifacts. Breaking
changes to public APIs or contracts MUST be documented, communicated, and
migrated with a clear compatibility plan. Changelogs MUST be maintained for
each release. Feature flags or staged rollouts SHOULD be used for risky
changes. Version bumps to the constitution follow semantic rules described in
Governance.

### V. Observability, Error Handling & Performance
All services and libraries MUST emit structured logs and expose metrics for
key business and performance signals. Errors MUST be captured, classified, and
triaged; user-facing errors should be friendly and actionable. Define
performance budgets (e.g., p95 page load, API p95) and enforce them via CI or
performance tests where practical.

## Constraints & Standards
Technology choices SHOULD prefer modern, well-supported frameworks. For this
project (static site / frontend-focused), prioritize: optimized images,
resource lazy-loading, minimized bundle sizes, and cross-browser support back
to the project's declared browser matrix. Accessibility baseline: WCAG AA.
Security baseline: follow OWASP Top 10 mitigations for web apps. If specific
technology or hosting constraints exist, list them in the relevant spec.

## Development Workflow
Work proceeds via feature branches and pull requests. Required CI gates for
merging a PR:
- All tests pass (unit + required integration tests)
- Static analysis and linters pass
- At least one approving code review from a maintainer or peer
- Change description + test plan included in PR

PRs that change public contracts (APIs, data schemas, component interfaces)
MUST include migration notes and a compatibility test. Security-relevant
changes MUST have a short threat-model note in the PR description.

## Governance
This constitution is the source of truth for project practices. Amendments and
versioning rules:

- Amendments: Propose changes via a pull request targeting `.specify/memory/constitution.md`.
- Approval: Amendments MUST be approved by the project maintainers; for small
	wording/clarity fixes a single maintainer review is acceptable. Changes that
	add/remove principles or change obligations (MUST → SHOULD) are MAJOR and
	require explicit review by project owners.
- Versioning: `MAJOR.MINOR.PATCH` semantics applied to the constitution:
	- MAJOR: Backward-incompatible governance changes (principle removals,
		redefinitions that change obligations).
	- MINOR: Addition of new principles or material expansion of guidance.
	- PATCH: Non-semantic clarifications, typos, or formatting changes.
- Migration: Any amendment that affects developer workflows MUST include a
	short migration plan and an estimate of required developer effort.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): provide original adoption date | **Last Amended**: 2026-03-31
