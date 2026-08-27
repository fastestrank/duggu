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

The first launch will start with a limited number of restaurants and basic grocery suppliers rather than a broad marketplace catalog.

Vendors are existing independent local businesses. Duggu does not need to operate its own stores in MVP.

## D-012 — Single-store cart and checkout
**Status:** Accepted

A cart/order belongs to one store only. If a customer wants items from another store, a separate cart/order is required.

Multi-store checkout is outside MVP.

## D-013 — Duggu rider delivery is the MVP delivery model
**Status:** Accepted

MVP delivery is performed through Duggu riders using a dedicated rider app.

Vendor self-delivery is outside MVP.

## D-014 — Hybrid rider assignment
**Status:** Accepted

The system should automatically attempt rider assignment first, while admin must be able to manually assign, override, or reassign a rider.

Advanced dispatch optimization is outside MVP.

## D-015 — Cash on delivery is required for launch
**Status:** Accepted

MVP must support COD in addition to online payment.

The rider collects COD cash from the customer and remits/deposits it to Duggu. Automated offsetting of COD against rider earnings is not required for MVP.

## D-016 — Scheduled ordering is excluded from MVP
**Status:** Accepted

Customer-selected scheduled restaurant and grocery orders are not required for MVP.

MVP should focus on immediate/on-demand ordering. Scheduling may be added after launch.

## D-017 — Grocery inventory is availability-only in MVP
**Status:** Accepted

MVP grocery inventory should remain simple. Vendors mark products available or unavailable rather than maintaining exact stock quantities.

Warehouse inventory, purchase history, supplier management, replenishment, and exact quantity tracking are outside the initial MVP.

## D-018 — Post-order out-of-stock item is cancelled
**Status:** Accepted

If a grocery item becomes unavailable after order placement, the unavailable item is cancelled, the corresponding prepaid amount is automatically refunded, and the remainder of the order continues.

Substitution workflows are outside MVP.

## D-019 — Vendor acceptance is required
**Status:** Accepted

Each order requires vendor acceptance before progressing into fulfillment.

Auto-accept is not required for MVP.

## D-020 — Online payment is charged at checkout
**Status:** Accepted

For prepaid orders, the customer is charged during checkout rather than waiting for vendor acceptance.

Refunds caused by vendor rejection, item cancellation, or platform cancellation should be processed automatically where technically possible, with admin visibility and fallback.

## D-021 — Cancellation before and after vendor acceptance
**Status:** Accepted at policy level

A customer may cancel freely until vendor acceptance and should receive the applicable refund for prepaid payment.

After vendor acceptance, the customer may still cancel, but no refund is due by default. Detailed exceptions can be handled by Duggu support/admin.

Vendors may also cancel an accepted order. Penalties may be introduced later; they are not part of MVP automation.

## D-022 — Vendor commercial model
**Status:** Accepted at model level

The platform should support configurable vendor commercial charges such as:

- percentage commission on orders
- fixed per-order fee
- monthly vendor fee
- onboarding fee

For the initial launch, these fixed fees may be configured to zero or fully discounted. One common commission rate is sufficient for MVP.

## D-023 — Rider earnings model
**Status:** Accepted

MVP rider earnings should use:

- a configurable fixed base amount per completed delivery; plus
- a configurable amount per kilometer.

For MVP, the auditable distance basis is store-to-customer route distance rather than rider-to-store travel or actual GPS path traveled.

Rider settlements are weekly.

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

## D-030 — Delivery fee and minimum order are admin-configurable
**Status:** Accepted

Delivery pricing rules and minimum-order thresholds should be configurable from the admin platform rather than hard-coded.

For the initial MVP launch, customer delivery fee will be zero, even though the platform should retain configurable delivery-fee capability for later activation.

## D-031 — Hisar serviceability is broad city coverage
**Status:** Accepted at product level

The launch target is the whole practical Hisar service area that Duggu riders can reach rather than a rigid per-store radius model.

Detailed geofencing and out-of-service boundary logic remain to be specified.

## D-032 — Vendor acceptance escalation and timeout
**Status:** Accepted

If a vendor has not accepted or rejected an order within 10 minutes, admin should be alerted for intervention.

If no resolution occurs during the following 10 minutes, the order should auto-cancel. Prepaid orders should then be automatically refunded.

## D-033 — Rider assignment retry policy
**Status:** Accepted at product level

Rider assignment should offer an order to one rider at a time for MVP.

If a rider rejects or does not accept, the system should automatically retry with another eligible rider. After a bounded number of failed automatic attempts, admin/manual assignment becomes the fallback.

The exact attempt count and timeout per offer will be defined in the delivery workflow.

## D-034 — Rider assignment starts five minutes after vendor acceptance
**Status:** Accepted

For MVP, automated rider assignment should begin approximately five minutes after vendor acceptance rather than immediately.

The intent is to reduce premature rider arrival while still allowing time to secure a rider before food/order readiness.

## D-035 — Store availability uses manual open/close control
**Status:** Accepted

Vendors manually control whether the store is open or closed in the app.

Duggu will communicate a business policy that vendors should stop accepting orders roughly 15 minutes before their actual closing time by setting their in-app close time/status accordingly.

The same basic operating model applies to restaurants and grocery vendors.

## D-036 — Catalog ownership in MVP
**Status:** Accepted

Admin creates the initial vendor catalog/menu.

After onboarding, vendors may maintain approved catalog data such as availability and permitted price changes.

New product/item creation remains admin-only in MVP.

Product images are uploaded/administered by admin in MVP.

## D-037 — Vendor price changes are allowed within controlled limits
**Status:** Accepted at product level

Vendors may change product/menu prices directly, but only within platform-defined limits.

The exact allowed percentage/absolute change threshold and whether changes require audit flags remain to be specified.

## D-038 — Basic order notes and simple modifiers are in MVP
**Status:** Accepted

Buyer order/item notes are supported in MVP for instructions such as spice preference or gate/call notes.

Restaurant add-ons/modifiers should remain basic rather than introducing complex modifier trees.

For grocery, use product variants when the reused frontend/data model handles them cleanly; otherwise separate SKUs/products are acceptable for MVP.

## D-039 — Customer delivery fee is independent from rider earnings
**Status:** Accepted

Customer delivery fee and rider earning calculations are separate configurable concerns.

At launch, customer delivery fee is zero while rider earnings still include base + per-kilometer compensation.

## D-040 — Failed delivery handling
**Status:** Accepted at policy level

If the customer is unavailable, the rider should attempt contact, wait according to the later workflow, and escalate to Duggu support/admin rather than directly marking the order failed without oversight.

For COD refusal/unavailable delivery, the order becomes failed and goods should be returned to the vendor where practical.

Food-loss and similar post-pickup exceptions will be handled manually by Duggu support/admin in MVP rather than through automated penalty logic.

## D-041 — Delivery proof is customer OTP
**Status:** Accepted

Customer OTP is the primary proof-of-delivery method in MVP.

Photo/signature proof may be added later if required.

## D-042 — Notifications in MVP
**Status:** Accepted

Push notifications are the core operational notification channel.

SMS may be used where essential, especially for OTP or critical fallback. WhatsApp may be used only where essential and supported by the chosen provider/integration.

Email notifications are also required for relevant account/order/admin events where useful.

## D-043 — Admin account model
**Status:** Accepted

MVP requires:

- one super-admin account; and
- multiple admin users with a small set of basic roles.

A highly granular enterprise permission engine is not required for launch.

## D-044 — Built-in support tickets are in MVP
**Status:** Accepted

Duggu should include a basic built-in support/ticket capability for customer issues from the beginning.

Support remains centralized through Duggu; external phone/WhatsApp may supplement but should not be the only system of record.

## D-045 — Order audit timeline is mandatory
**Status:** Accepted

Admin must be able to inspect a chronological order timeline including important state changes and the actor/system responsible, such as:

placed → paid/COD selected → vendor accepted/rejected → rider assignment → pickup → out for delivery → delivered/failed/cancelled/refunded.

Auditability is a core MVP operational requirement.

## D-046 — White-label configuration boundary
**Status:** Accepted

The following should be configuration-driven where practical rather than hard-coded:

- app/company name
- logo
- brand colors
- support phone/email
- currency
- city/service configuration
- fees
- commission
- rider rates
- tax settings

MVP remains one deployment/client at a time. Full multi-tenant SaaS tenancy is not required.

## D-047 — Launch platforms are Android apps plus admin web
**Status:** Accepted

Initial launch targets:

- Buyer app — Android
- Vendor app — Android
- Rider app — Android
- Admin platform — web

Native iOS support is Optional / Growth after launch.

## D-048 — GST/invoice compliance is mandatory but deferred to a dedicated specification
**Status:** Accepted

The platform will need to support proper GST-compliant invoicing and likely separate invoice responsibilities for vendor goods/services versus Duggu platform/delivery charges.

Exact invoice ownership, GST treatment, tax calculation, document numbering, and compliance flows must be resolved in a dedicated later tax/invoicing specification before production release. They must not be guessed during current scope planning.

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
- Exact commission percentage and fee values
- Exact vendor weekly settlement process and payout mechanism
- Exact rider base fee and per-kilometer amount
- Exact COD remittance/deposit mechanism and reconciliation controls
- Exact automatic rider-offer timeout and number of retry attempts before admin fallback
- Exact vendor price-change limit
- Exact store-to-customer routing/distance provider and calculation rules
- Exact failed-delivery wait duration and support escalation sequence
- Exact support-ticket categories, priorities, SLA, and escalation permissions
- Exact GST/tax/invoice ownership and compliance implementation
- Exact customer/rider masked-calling provider or fallback model
- Exact basic restaurant modifier model and grocery variant representation after Enatega audit
- Exact admin role catalog and permissions
- Exact Hisar service boundary/geofence
- White-label deployment/config packaging beyond the single-client MVP

These should be resolved through focused planning, not assumed from earlier discussion.
