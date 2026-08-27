# Duggu — Agent Entry Point

All AI tools and contributors start here.

## Mandatory Reading Order

1. Read `docs/MASTER-PLAN.md`.
2. Read `docs/00-START-HERE.md`.
3. Read `docs/PROGRESS.md`.
4. Check `docs/DECISION-LOG.md` before changing an architectural or product decision.
5. Read only the domain/module documents relevant to the current task.

## Core Rule

The repository is the source of truth. Chat history, temporary notes, and assumptions are not authoritative if they conflict with repository documentation.

`docs/MASTER-PLAN.md` is the planning map for the whole project. Detailed specifications remain authoritative for their own domains once created.

## Working Rules

- Do not implement features that are not defined or approved in the project documentation.
- Preserve requirement IDs once introduced.
- Record important product or architecture decisions in `docs/DECISION-LOG.md` or a dedicated ADR.
- Update `docs/PROGRESS.md` after meaningful planning or implementation work.
- Update `docs/MASTER-PLAN.md` if the overall planning sequence, product direction, or project governance changes.
- Prefer small, focused documents over one oversized specification.
- Avoid duplicating the same rule in multiple places; link to the canonical document instead.
- Distinguish clearly between `MVP`, `Optional/Growth`, and `Future/Scale` scope.
- Do not silently expand V1 into dark-store, warehouse, or advanced quick-commerce operations.
- Treat Enatega as a reference/reusable frontend foundation, not as the product specification.
- Design backend contracts around Duggu requirements, not around a proprietary third-party backend.

## Enatega Freeze Rule

Until the formal Enatega audit is completed, do not make product implementation changes inside `/enatega`.

The audit must classify relevant areas as:

- `REUSE`
- `MODIFY`
- `REPLACE`
- `DISCARD`

A vendored Enatega snapshot must be pinned to a known upstream commit. It must never be automatically overwritten or synchronized over Duggu modifications.

## Knowledge Map

### Foundation
- `docs/MASTER-PLAN.md` — overall planning map, sequence, and governance
- `docs/00-START-HERE.md` — project mental model and navigation
- `docs/PROGRESS.md` — current project status and next work
- `docs/DECISION-LOG.md` — accepted decisions and open reversals

### Product
Future detailed product specs will live under:
- `docs/product/buyer/`
- `docs/product/vendor/`
- `docs/product/rider/`
- `docs/product/admin/`

### Technical Architecture
Future architecture specs will live under:
- `docs/architecture/`

### Shared Modules
Future module specs will live under:
- `docs/modules/`

### Workflows
Future cross-platform workflows will live under:
- `docs/workflows/`

### Requirements
Future requirement catalogs will live under:
- `docs/requirements/`

### Decisions
Detailed architecture decision records may live under:
- `docs/decisions/`

## Before Coding

Before implementing a feature, confirm:

1. The feature is in scope.
2. Its workflow and business rules are defined.
3. Dependencies are understood.
4. Acceptance criteria exist.
5. Any required decision has been recorded.
6. If touching `/enatega`, the audit has approved the relevant area for reuse/modification.

If any of these are missing, improve the specification before coding.
