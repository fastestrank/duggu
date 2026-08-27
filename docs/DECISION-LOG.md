# Duggu — Decision Log

This file records accepted project decisions that should persist across ChatGPT, Codex, and human work sessions.

Use a dedicated ADR under `docs/decisions/` later when a decision needs deeper alternatives, consequences, or migration detail.

## D-001 — Repository is the source of truth
**Status:** Accepted

Important project decisions, requirements, scope boundaries, and progress must be recorded in this repository. Chat history alone is not authoritative.

## D-002 — Four operational surfaces
**Status:** Accepted

The platform is planned around:

- Buyer / Customer app
- Vendor / Store app
- Rider app
- Admin web platform

The backend is a separate core system but is not presented to the client as a fifth app.

## D-003 — One platform for food and grocery
**Status:** Accepted

Restaurant and grocery ordering should share one commerce and delivery platform. Store/product capabilities should control different behavior instead of creating two independent systems.

## D-004 — Enatega as frontend/product foundation
**Status:** Accepted for planning; reuse depth still to be audited

Enatega Multi-Vendor is the preferred current UI/product reference and possible reusable frontend foundation because it already models the major user surfaces.

It must not define Duggu's business rules by default.

## D-005 — Own the backend
**Status:** Accepted

Duggu should build and own its backend, API contracts, data model, and business logic rather than depend on Enatega's proprietary backend as the platform core.

## D-006 — Avoid full quick-commerce operations in V1
**Status:** Accepted

V1 should target marketplace-based restaurant and local store fulfillment. Dark-store warehouse management, picker/packer operations, rider batching, and advanced quick-commerce optimization are future capabilities unless explicitly added to scope.

## D-007 — Plan before implementation
**Status:** Accepted

No production implementation should begin until relevant product behavior, workflows, dependencies, and acceptance criteria are sufficiently specified.

## D-008 — Master Plan is the planning map
**Status:** Accepted

`docs/MASTER-PLAN.md` is the canonical project-wide planning map. New ChatGPT, Codex, and contributor sessions must read it before making project-wide decisions. Detailed domain specifications remain authoritative for their own areas once created.

## D-009 — Enatega snapshot must be pinned, not auto-synced
**Status:** Accepted

Any copied Enatega source inside Duggu must be tied to a known upstream commit. Automatic synchronization or overwrite of the local Enatega area is prohibited. Before product implementation changes are made inside `/enatega`, a formal audit must classify the relevant area as `REUSE`, `MODIFY`, `REPLACE`, or `DISCARD`.

## Open Decisions

The following are deliberately not frozen yet:

- Final backend framework and detailed stack
- PostgreSQL/ORM choice
- REST vs GraphQL boundaries
- Exact Enatega code reuse strategy
- Payment provider(s)
- Maps/geolocation provider(s)
- Authentication implementation
- Hosting/cloud provider
- Single-vendor vs multi-vendor cart behavior for MVP
- Inventory depth for grocery MVP
- Rider assignment rules
- Cancellation/refund policies
- Vendor and rider settlement model

These should be resolved through focused planning, not assumed from earlier discussion.
