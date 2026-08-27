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

## D-010 — Initial launch market is Hisar
**Status:** Accepted

The first commercial launch is intended for Hisar, Haryana, India, with a deliberately small initial vendor set.

The launch should prioritize operational reliability in one city before geographic expansion.

## D-011 — Initial merchant mix is small and curated
**Status:** Accepted

The first launch will start with a limited number of restaurants and basic grocery supplies rather than a broad marketplace catalog.

Vendors are existing independent local businesses. Duggu does not need to operate its own stores in MVP.

## D-012 — Single-store cart and checkout
**Status:** Accepted

A cart/order belongs to one store only. If a customer wants items from another store, a separate cart/order is required.

Multi-store checkout is outside MVP.

## D-013 — Duggu rider delivery is the MVP delivery model
**Status:** Accepted

MVP delivery is performed through Duggu riders using a dedicated rider app.

Vendor self-delivery is not the primary MVP fulfillment model.

## D-014 — Hybrid rider assignment
**Status:** Accepted

The system should automatically attempt rider assignment first, while admin must be able to manually assign, override, or reassign a rider.

Advanced dispatch optimization is outside MVP.

## D-015 — Cash on delivery is required for launch
**Status:** Accepted

MVP must support COD in addition to online payment.

The later payment and settlement workflows must explicitly define cash collection, rider cash liability, reconciliation, failed-delivery handling, and discrepancy management.

## D-016 — Scheduled ordering is required for both restaurant and grocery
**Status:** Accepted

Customers should be able to place both ASAP/on-demand orders and scheduled orders for supported restaurant and grocery vendors.

Detailed scheduling constraints, vendor operating-hours validation, lead times, and rider assignment timing remain to be specified.

## D-017 — Grocery inventory is availability-only in MVP
**Status:** Accepted

MVP grocery inventory should remain simple. Vendors mark products available or unavailable rather than maintaining exact stock quantities.

Warehouse inventory, purchase history, supplier management, replenishment, and exact quantity tracking are outside the initial MVP.

## D-018 — Post-order out-of-stock item is cancelled
**Status:** Accepted

If a grocery item becomes unavailable after order placement, the MVP should cancel the unavailable item rather than introduce substitution workflows.

The financial adjustment/refund behavior for prepaid orders must be defined in the cancellation/refund workflow.

## D-019 — Vendor acceptance is required
**Status:** Accepted

Each order requires vendor acceptance before progressing into fulfillment.

Auto-accept is not required for MVP.

## D-020 — Online payment is charged at checkout
**Status:** Accepted

For prepaid orders, the customer is charged during checkout rather than waiting for vendor acceptance.

If the vendor rejects the order or an item/order becomes refundable, the platform must process the corresponding refund according to the approved refund workflow.

## D-021 — Customer cancellation is free until vendor acceptance
**Status:** Accepted

A customer may cancel an order without cancellation charge until the vendor accepts it.

Cancellation rules after vendor acceptance remain to be defined in the detailed workflow.

## D-022 — Vendor commercial model is percentage commission plus fixed fee
**Status:** Accepted at model level

Duggu's initial vendor charging model will combine:

- a percentage-based commission; and
- a fixed fee component.

Exact values, tax treatment, fee basis, whether the fixed fee is per order/vendor/period, and settlement cadence remain to be defined.

## D-023 — Rider earnings are fixed per delivery
**Status:** Accepted at model level

MVP rider earnings will use a fixed amount per completed delivery.

Distance-based pricing, surge, incentives, quests, and advanced earning models are outside the initial MVP unless added later.

## D-024 — Customer-facing support is centralized through Duggu
**Status:** Accepted

Customers should contact Duggu support for order, product, food, delivery, payment, or refund problems rather than being required to contact vendors or riders directly.

Duggu support may coordinate internally with the responsible vendor or rider to resolve the issue.

## D-025 — Vendor onboarding is manual for MVP
**Status:** Accepted

Admin will manually create, verify, activate, and manage vendor accounts for the initial Hisar launch.

Self-service vendor registration/onboarding is Optional / Growth.

## D-026 — Rider onboarding is manual for MVP
**Status:** Accepted

Admin will manually create, verify, activate, and manage rider accounts for the initial Hisar launch.

Self-service rider onboarding is Optional / Growth.

## D-027 — Mobile identity is the preferred buyer authentication baseline
**Status:** Accepted at product level

Mobile-based buyer identity with OTP should be the default MVP authentication direction.

Final authentication implementation, provider, session architecture, and optional social login remain technical decisions.

## D-028 — MVP success is a production-ready one-city launch
**Status:** Accepted

The immediate objective is to launch a production-ready product in Hisar with a controlled vendor/rider base, while also being suitable for professional client delivery.

The product should not be treated as a disposable prototype.

## D-029 — Duggu is a client brand, while the platform should remain reusable
**Status:** Accepted

Duggu is the client's brand/product. The underlying system should be documented and architected so the implementation can later be adapted or white-labeled for other clients without compromising Duggu's immediate launch.

This does not automatically require full multi-tenant SaaS architecture in MVP. Reusability should come first through clean branding/configuration boundaries, modular business rules, owned backend contracts, and documented deployment/configuration practices.

## Open Decisions

The following are deliberately not frozen yet:

- Final backend framework and detailed stack
- PostgreSQL/ORM choice
- REST vs GraphQL boundaries
- Exact Enatega code reuse strategy
- Payment provider(s)
- Maps/geolocation provider(s)
- Authentication implementation/provider details
- Hosting/cloud provider
- Exact post-vendor-acceptance cancellation/refund rules
- Exact percentage commission and fixed-fee values/basis
- Vendor settlement cadence and payout process
- Exact rider fixed earning value and settlement cadence
- COD cash custody and reconciliation process
- Scheduled-order lead-time and fulfillment rules
- Delivery confirmation/proof method
- Delivery fee calculation model
- Serviceability/radius/zone model for Hisar
- Taxes, invoice ownership, and GST treatment
- Promotional discount/coupon responsibility and funding
- Customer support tooling and escalation workflow
- White-label depth: configuration-based reuse vs later multi-tenant productization

These should be resolved through focused planning, not assumed from earlier discussion.
