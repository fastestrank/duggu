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

Vendor self-delivery is outside the initial MVP unless later added deliberately.

## D-014 — Hybrid rider assignment
**Status:** Accepted

The system should automatically attempt rider assignment first, while admin must be able to manually assign, override, or reassign a rider.

Advanced dispatch optimization is outside MVP.

## D-015 — Cash on delivery is required for launch
**Status:** Accepted

MVP must support COD in addition to online payment.

For COD orders, the assigned Duggu rider collects the customer payment. Cash is then settled/deposited with Duggu through the defined operational process.

## D-016 — Scheduled ordering is excluded from MVP
**Status:** Accepted — supersedes the earlier scheduled-order decision

Scheduled restaurant and grocery orders are not required for the first launch.

MVP should support on-demand ordering only. Architecture should not prevent scheduled ordering from being added later.

## D-017 — Grocery inventory is availability-only in MVP
**Status:** Accepted

MVP grocery inventory should remain simple. Vendors mark products available or unavailable rather than maintaining exact stock quantities.

Warehouse inventory, purchase history, supplier management, replenishment, and exact quantity tracking are outside the initial MVP.

## D-018 — Post-order out-of-stock item is cancelled individually
**Status:** Accepted

If a grocery item becomes unavailable after order placement, that item is cancelled rather than substituted.

For prepaid orders, only the cancelled item's amount is refunded; the remaining order continues.

## D-019 — Vendor acceptance is required
**Status:** Accepted

Each order requires vendor acceptance before progressing into fulfillment.

Auto-accept is not required for MVP.

## D-020 — Online payment is charged at checkout
**Status:** Accepted

For prepaid orders, the customer is charged during checkout rather than waiting for vendor acceptance.

Refunds arising from vendor rejection, item cancellation, or system cancellation should be processed automatically where the workflow permits.

## D-021 — Customer cancellation rules
**Status:** Accepted at policy level

- Before vendor acceptance: customer may cancel and receive the applicable full refund for prepaid amounts.
- After vendor acceptance: customer may still cancel, but no refund is due under the MVP policy.

The detailed state transitions and exceptional admin overrides belong in the cancellation/refund workflow.

## D-022 — Vendor commercial model
**Status:** Accepted at model level

Duggu's initial vendor charging model supports configurable commercial components including:

- percentage commission
- per-order fixed fee
- monthly vendor fee
- onboarding fee

For launch, these fee values may be configured to zero as commercially desired. One common commission rate will apply to all vendors initially rather than per-vendor rates.

Exact rupee/percentage values and GST treatment remain to be configured later.

## D-023 — Rider earnings are base plus distance
**Status:** Accepted — supersedes the earlier fixed-only earning model

MVP rider earnings should use:

- one fixed base amount per completed delivery; plus
- one fixed amount per kilometer traveled according to the approved distance calculation rule.

Surge, quests, incentives, and advanced earning models are outside MVP.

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

## D-030 — Delivery fee is admin-configurable
**Status:** Accepted

Delivery pricing must be configurable from admin rather than hard-coded.

Initial launch direction is a simple fixed delivery fee model, with configurable order-value behavior where required. More advanced distance/zone pricing can be added later without changing the core order model.

## D-031 — Hisar serviceability is broad city coverage
**Status:** Accepted

The launch should aim to serve Hisar broadly where Duggu riders can operationally reach.

The final technical serviceability rule still needs to translate this into a deterministic map/radius/zone check.

## D-032 — Minimum order is admin-configurable
**Status:** Accepted

Minimum order value should be configurable through admin rather than fixed in code.

The detailed scope level (platform-wide vs store-level override) remains to be chosen during configuration design.

## D-033 — COD cash is deposited with Duggu
**Status:** Accepted at operational model level

For COD deliveries, the rider collects cash and remains accountable for handing/depositing that cash to Duggu.

MVP should keep this workflow simple rather than introducing rider-wallet netting or sophisticated cash ledgers beyond what reconciliation requires.

## D-034 — Vendor acceptance timeout is ten minutes
**Status:** Accepted

A vendor has up to 10 minutes to accept a new order.

If the order is not accepted within the allowed period, the later order workflow should define automatic cancellation and corresponding prepaid refund behavior.

## D-035 — Vendor may cancel accepted orders
**Status:** Accepted

A vendor may cancel an order after acceptance.

A cancellation reason is required. Vendor penalties may be introduced later but are not part of the initial MVP implementation.

Where the customer prepaid, applicable refunds should be automatic.

## D-036 — Refunds should be automatic where rule-based
**Status:** Accepted

When an approved cancellation/refund rule clearly determines money owed back to the customer, the system should initiate the refund automatically rather than requiring routine manual admin action.

Admin must retain visibility and recovery/intervention capability for failed or exceptional refunds.

## D-037 — Vendor settlement is weekly
**Status:** Accepted

MVP vendor settlement cadence is weekly.

The settlement workflow must calculate vendor payable amounts after commission, fees, refunds, adjustments, and relevant taxes.

## D-038 — Rider settlement is weekly
**Status:** Accepted

MVP rider earnings are settled weekly.

COD cash accountability remains a separate reconciliation concern and should not be silently mixed into rider earnings unless a later decision changes this.

## D-039 — GST and invoice treatment require dedicated compliance design
**Status:** Accepted as planning constraint

The platform will require correct GST-compliant invoicing and may involve more than one invoice type because vendor-supplied goods/food and Duggu platform/delivery charges have different commercial roles.

Exact invoice ownership, GST rates, place-of-supply treatment, tax collection, and accounting flows must be verified before implementation. They are not to be guessed during product planning.

Duggu should be able to issue the invoice/receipt required for its own platform and delivery charges.

## D-040 — Customer OTP is primary proof of delivery
**Status:** Accepted

The primary MVP proof of successful delivery is a customer-provided OTP verified by the rider app.

Fallback handling for unavailable OTP/customer should be defined in the delivery workflow.

## D-041 — Customer-rider contact should use a privacy-preserving service
**Status:** Accepted at product level

During an active delivery, customer and rider should be able to contact each other through an appropriate communication service without making permanent direct-number sharing a product requirement.

The exact provider and whether number masking, relay calling, or another mechanism is used remains a technical/integration decision.

## D-042 — Ratings and reviews are excluded from MVP
**Status:** Accepted

Store, food, and rider ratings/reviews are not required for the initial launch.

They may be added as a Growth feature after core operations are stable.

## D-043 — Coupons and promotional codes are excluded from MVP
**Status:** Accepted

Coupons and promotional-code systems are not required for the initial launch.

Basic fee configuration is not considered a promotion engine.

## D-044 — Vendor availability control operates at store and item level
**Status:** Accepted

Vendor users must be able to:

- pause/unpause the whole store; and
- mark individual catalog/menu items available or unavailable.

## D-045 — Restaurant preparation time uses a fixed default in MVP
**Status:** Accepted

MVP should use an admin-configured/default preparation-time rule rather than requiring restaurants to enter a preparation estimate for every order.

More dynamic preparation-time behavior can be added later.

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
- Exact delivery-fee formula and threshold values
- Deterministic Hisar serviceability implementation (radius, polygon, zone, or hybrid)
- Minimum-order configuration scope: platform-wide, store-level, or both
- Exact percentage commission, per-order fee, monthly fee, onboarding fee values
- Exact rider base amount, per-kilometer rate, and distance measurement rule
- COD deposit mechanism, timing, evidence, reconciliation, shortage/overage handling
- Detailed GST/tax/invoice structure after compliance review
- Customer-rider calling provider/integration
- OTP delivery fallback and failed-delivery proof rules
- Payment/refund gateway behavior and refund SLA
- Support tooling and escalation workflow
- White-label depth: configuration-based reuse vs later multi-tenant productization

These should be resolved through focused planning, not assumed from earlier discussion.
