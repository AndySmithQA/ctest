<!--
Sync Impact Report
Version change: 1.0.0 → 2.0.0
Modified principles: All core principles rewritten for quality/UX/minimal-deps focus; added no-testing rule
Added sections: none (same structure)
Removed sections: none
Templates requiring updates:
  plan-template.md — ✅ Constitution Check updated
  spec-template.md — ✅ User scenarios reframed (no testing mandate)
  tasks-template.md — ✅ Test task examples and test workflow removed
Follow-up TODOs: none
-->

# ctest Constitution

## Core Principles

### I. Spec-first for substantive work

Any feature or refactor that touches more than one module, introduces new
dependencies, or is expected to take more than one focused session MUST go
through the Spec Kit workflow: `spec.md` → `plan.md` → `tasks.md` before bulk
implementation. Spikes and trivial one-file fixes MAY skip full specs but MUST
be noted in the PR or chat summary.

### II. Clean, efficient, minimal dependencies

Code MUST stay readable, purposeful, and free of unnecessary abstraction. New
dependencies MUST be justified in the plan with bundle size, maintenance, and
alternatives considered—prefer platform APIs, modern CSS, and built-in React
patterns before adding packages.

### III. Simple UX and responsive design

The interface MUST prioritize clarity: straightforward layout, obvious actions, and
minimal chrome. Layouts MUST be responsive and usable across common viewport
sizes (mobile through desktop) without relying on exotic browser features.

### IV. No automated testing (NON-NEGOTIABLE)

This project MUST NOT include automated testing at any stage: no unit,
integration, or end-to-end tests; no test harnesses or test-only dependencies;
no test directories or CI jobs added for testing; no TDD or “write failing tests
first” workflow in specs, plans, or tasks. Validation is by code review, lint,
build, and manual UX review only.

### V. Build, lint, and stack discipline

Delivered changes MUST pass `npm run lint` and `npm run build` locally. The
codebase MUST remain a React + Vite application as in `package.json` unless
this constitution is amended. ESLint rules MUST be respected; disables MUST be
rare and justified.

### VI. Incremental, story-aligned delivery

Implementation MUST map to prioritized user stories in `spec.md`. Lower-priority
stories MUST NOT block shipping a minimal viable slice of a higher-priority
story unless the plan documents a hard technical dependency.

### VII. Clarity over cleverness

Components and modules MUST have a single clear responsibility. Deep component
trees, global state, or cross-cutting patterns MUST be justified in the plan when
introduced.

## Technology Stack

React and Vite as defined in `package.json`. Styling and bundling MUST stay
compatible with the existing Vite pipeline.

## Development Workflow

Feature work uses Spec Kit artifacts under `specs/<branch-or-feature>/`.
Branches SHOULD follow the numbered feature convention used by Spec Kit scripts.
Plans and tasks MUST NOT introduce testing phases or test artifacts. Code review
MUST confirm constitution gates when plan template checklists are in use.

## Governance

This constitution supersedes ad-hoc process for this repository. Amendments
require an update to `.specify/memory/constitution.md`, a semantic version bump
with rationale, ISO dates for ratification/amendment, and propagation of changes
to dependent templates when gates or principles change. All plans MUST re-read
the Constitution Check before Phase 0 and after Phase 1 design.

**Version**: 2.0.0 | **Ratified**: 2026-03-20 | **Last Amended**: 2026-03-20
