# Duggu — Scope

## Status

**Planning status:** Draft MVP scope baseline.

This document translates `docs/01-PRODUCT-VISION.md` into explicit delivery layers:

- **MVP** — required for the first commercially usable release
- **Optional / Growth** — useful additions that should not block MVP launch
- **Future / Scale** — architecture-aware capabilities that should not be built in V1 unless separately approved

This document intentionally separates **scope classification** from **decision approval**.

Where a V1-defining choice has not yet been formally accepted, this document gives a recommended baseline and labels it as a **Decision Gate**. Those choices should be recorded in `docs/DECISION-LOG.md` once accepted.

---

## 1. Scope Objective

The MVP must support one complete, reliable marketplace delivery lifecycle across:

1. Buyer / Customer
2. Vendor / Store
3. Rider / Delivery Partner
4. Admin / Platform Operations

The first release should be capable of handling real restaurant and local-store orders from discovery through completion, including the operational states, controls, payment consequences, notifications, and exception handling required to run the marketplace.

The MVP should not attempt to reproduce every feature of mature food-delivery or quick-commerce products.

---

# 2. Recommended V1 Baseline

The following baseline is recommended because it provides a commercially complete launch without introducing disproportionate complexity.

## DG-001 — Cart and Checkout Model

**Recommended MVP:** Single-store cart and single-store checkout.

A buyer may browse many stores but an individual cart/order contains items from one store only.

### Why

- keeps fulfillment ownership unambiguous
- keeps delivery pricing and assignment simpler
- avoids cross-vendor payment splitting inside one checkout
- avoids partial vendor acceptance complexity
- avoids multiple preparation timelines inside one order
- matches the simplest reliable marketplace operating model

### Growth option

Multi-store checkout can be added later by treating each vendor fulfillment as an independent child order under a parent checkout/payment context.

**Decision status:** Open — recommendation only.

---

## DG-002 — Grocery Inventory Depth

**Recommended MVP:** Store-managed availability with practical stock quantity support, not warehouse-grade inventory.

MVP should support:

- in stock / out of stock
- optional available quantity where useful
- product active/inactive state
- variants/pack sizes where required
- MRP
- selling price
- vendor-side quantity updates
- order-time stock validation where quantity tracking is enabled

MVP should not require:

- purchase orders
- supplier management
- warehouse bins
- batch/lot management
- replenishment planning
- multi-location allocation
- inventory forecasting

**Decision status:** Open — recommendation only.

---

## DG-003 — Rider Assignment

**Recommended MVP:** Operationally safe assignment with admin/manual control as the guaranteed fallback.

The product should be designed so assignment can later become increasingly automated.

Minimum MVP requirement:

- identify eligible available riders
- assign a rider to a delivery
- notify the rider
- allow defined accept/reject or acknowledgment behavior
- permit admin reassignment
- preserve assignment history

A simple automated assignment rule may be added if low-risk during implementation, but advanced dispatch optimization is not an MVP requirement.

**Decision status:** Open — recommendation only.

---

## DG-004 — Scheduled Delivery

**Recommended MVP:** Exclude customer-selected scheduled delivery from the core MVP unless the launch business specifically depends on it.

The MVP should focus on ASAP/on-demand marketplace orders.

Architecture should not prevent scheduled orders later.

**Decision status:** Open — recommendation only.

---

## DG-005 — Vendor Self-Delivery

**Recommended MVP:** Platform-managed rider delivery is the primary model. Vendor self-delivery should be Optional / Growth unless a launch merchant category requires it.

Supporting both models from day one increases delivery-state and responsibility branching.

**Decision status:** Open — recommendation only.

---

## DG-006 — Cash on Delivery

**Recommended MVP:** Support COD only if it is commercially required for the launch market; otherwise launch online-payment-first.

If COD is included, the MVP must also define:

- who collects cash
- rider cash liability
- vendor/platform reconciliation
- failed delivery handling
- cash settlement workflow
- admin discrepancy handling

COD is not merely a checkout toggle; it creates an operational cash-control workflow.

**Decision status:** Open — recommendation only.

---

## DG-007 — Cancellation and Refunds

**Recommended MVP principle:** Cancellation permissions depend on order stage and responsible actor.

The detailed state matrix belongs in `docs/workflows/cancellation-refund.md`.

MVP must support at least:

- buyer cancellation before a defined fulfillment threshold
- vendor rejection/cancellation under defined reasons
- admin cancellation/intervention
- payment refund state when prepaid
- non-refundable or partially refundable states where later business rules require them
- audit trail of actor, reason, timestamp, and financial result

**Decision status:** Policy details open.

---

## DG-008 — Vendor Commission and Settlement

**Recommended MVP:** Percentage-based platform commission configurable at platform or vendor level, with settlement records calculated from completed orders.

MVP does not need a sophisticated finance ERP.

Minimum financial model should be able to represent:

- gross order value
- taxes/charges where applicable
- discounts and funding responsibility where applicable
- delivery fee
- platform commission
- vendor payable
- refunds/adjustments
- settlement status

**Decision status:** Exact commercial model open.

---

## DG-009 — Rider Earnings and Settlement

**Recommended MVP:** Per-delivery earning calculation with configurable rules, visible earning records, and admin-controlled settlement status.

Advanced incentive engines, surge systems, quests, and guaranteed earning schemes should not block MVP.

**Decision status:** Exact earning model open.

---

# 3. MVP — Buyer / Customer Scope

## 3.1 Account and Identity

MVP:

- sign up / sign in
- secure session handling
- profile basics
- phone/email identity according to final auth design
- saved delivery addresses
- logout
- account status enforcement

Optional / Growth:

- social login
- multiple profile personas
- family/shared accounts

Future / Scale:

- enterprise identity federation

---

## 3.2 Location and Serviceability

MVP:

- obtain or enter delivery location
- determine whether the location is serviceable
- display stores relevant to the selected location
- save/select delivery addresses
- validate delivery address during checkout

Optional / Growth:

- richer location labels and instructions
- map pin refinement
- saved places such as Home/Work

Future / Scale:

- complex multi-zone optimization
- dynamic serviceability based on warehouse capacity

---

## 3.3 Store Discovery

MVP:

- browse supported stores
- store type/category visibility
- basic search
- store status: open/closed/unavailable
- estimated operational information where defined later
- basic sorting/filtering sufficient for launch

Optional / Growth:

- advanced filters
- personalized ranking
- curated collections
- sponsored placements

Future / Scale:

- AI personalization
- demand-aware merchandising

---

## 3.4 Store Detail and Catalog/Menu

MVP:

- store identity and basic information
- categories/menu sections
- product/menu item list
- item detail
- price
- availability
- variants where required
- restaurant modifiers/add-ons where required
- grocery pack/size information where required
- quantity selection

Optional / Growth:

- rich nutrition/allergen structures
- advanced product comparison
- video/product media
- complex bundles

Future / Scale:

- AI-generated recommendations
- highly dynamic merchandising engines

---

## 3.5 Cart

MVP:

- add item
- remove item
- change quantity
- preserve valid modifier/variant choices
- calculate subtotal
- apply defined charges
- validate item/store availability before checkout
- enforce the approved single-store or multi-store cart rule

Recommended baseline: single-store cart.

Optional / Growth:

- saved carts
- repeat cart templates

Future / Scale:

- complex multi-vendor cart orchestration

---

## 3.6 Checkout

MVP:

- delivery address selection
- order summary
- price/charge breakdown
- supported payment method selection
- final availability validation
- final payable amount
- order placement
- duplicate submission protection
- clear success/failure result

Optional / Growth:

- scheduled delivery if later selected
- delivery preferences
- advanced tipping

---

## 3.7 Payments

MVP:

- at least one production-appropriate online payment path
- pending/success/failed payment states
- payment-order linkage
- payment retry/recovery rules
- server-verifiable payment confirmation
- refund tracking when applicable
- admin payment visibility

COD depends on DG-006.

Optional / Growth:

- wallet
- multiple gateways
- stored payment preferences where legally/provider-supported

Future / Scale:

- complex wallet ecosystems
- credit products

---

## 3.8 Order Tracking

MVP:

- order confirmation
- meaningful order status timeline
- vendor fulfillment states
- rider assignment state where applicable
- pickup state
- out-for-delivery state
- delivered/completed state
- cancelled/failed states
- near-real-time state refresh appropriate to implementation

Optional / Growth:

- richer live rider map tracking
- predictive ETA

Future / Scale:

- advanced ETA prediction using historical/traffic models

---

## 3.9 Order History and Support Basics

MVP:

- order history
- order details
- payment/refund status visibility
- cancellation action where allowed
- support/contact pathway

Optional / Growth:

- structured in-app support tickets
- chat support
- automated issue flows

Future / Scale:

- AI support automation

---

## 3.10 Ratings and Reviews

Recommended classification: **Optional / Growth** unless commercially required at launch.

MVP can launch without a sophisticated review system if this avoids distracting from operational completeness.

A minimal post-order store rating may be promoted into MVP later.

---

# 4. MVP — Vendor / Store Scope

## 4.1 Vendor Identity and Access

MVP:

- vendor/store account access
- role/status enforcement
- store selection if one vendor controls multiple stores, where supported
- admin approval/activation state

Optional / Growth:

- granular staff roles beyond essential permissions
- branch-level management hierarchy

---

## 4.2 Store Operations

MVP:

- store profile basics
- operating/open status
- temporary unavailable/paused state
- address/location
- fulfillment readiness settings required by later workflows

Optional / Growth:

- holiday calendars
- advanced shift schedules
- multiple fulfillment channels

---

## 4.3 Catalog/Menu Management

MVP:

- create/edit supported items
- category assignment
- item active/inactive state
- pricing
- restaurant modifiers/add-ons where required
- grocery pack/variant details where required
- basic stock/availability controls

Optional / Growth:

- bulk import
- catalog cloning
- advanced modifier logic
- complex bundles

Future / Scale:

- ERP/POS synchronization
- supplier catalogs

---

## 4.4 Incoming Orders

MVP:

- new order visibility
- notification of new order
- accept/reject according to workflow
- rejection reason
- preparation/fulfillment state updates
- mark ready for pickup
- view buyer/order information necessary for fulfillment
- clear payment method/status where operationally relevant

Optional / Growth:

- advanced kitchen display workflows
- printer routing
- item-level preparation stations

---

## 4.5 Vendor Order History

MVP:

- active orders
- completed orders
- cancelled/rejected orders
- order details
- financial summary sufficient to reconcile sales and settlements

Optional / Growth:

- advanced exports
- accounting integrations

---

## 4.6 Vendor Earnings / Settlement Visibility

MVP:

- gross order value visibility
- platform deductions/commission visibility
- vendor payable amount
- adjustment/refund visibility
- settlement status/history sufficient for reconciliation

Optional / Growth:

- invoices/statements automation
- tax document automation
- advanced payout preferences

---

# 5. MVP — Rider Scope

## 5.1 Rider Identity and Eligibility

MVP:

- rider account access
- active/inactive/blocked state
- admin approval state
- essential profile/contact details
- availability/online state if required by assignment model

Optional / Growth:

- richer onboarding workflow
- document expiry automation
- training modules

---

## 5.2 Delivery Assignment

MVP:

- receive assigned delivery
- see pickup location
- see drop-off location
- see order information necessary for delivery
- acceptance/acknowledgment if required
- assignment/reassignment support
- assignment history

Optional / Growth:

- automatic nearest-rider dispatch
- offer timers
- configurable assignment pools

Future / Scale:

- batch assignment
- multi-order route optimization
- predictive repositioning

---

## 5.3 Pickup Workflow

MVP:

- navigate/access pickup location details
- identify correct order
- confirm pickup according to later delivery workflow
- record pickup timestamp/state
- exception path if order is not ready or unavailable

Optional / Growth:

- pickup verification code
- richer vendor-rider communication

---

## 5.4 Delivery Workflow

MVP:

- access delivery address
- navigation handoff/map support
- update delivery state
- contact pathway consistent with privacy rules
- mark delivered using defined proof method
- record delivery timestamp
- failure/undeliverable reason pathway

Optional / Growth:

- photo proof
- OTP proof
- configurable proof types by order category

At least one reliable delivery confirmation method must be selected before implementation.

---

## 5.5 Rider Earnings

MVP:

- per-delivery earning record
- adjustment record where applicable
- total payable/settled visibility sufficient for reconciliation

Optional / Growth:

- incentives
- bonuses
- quests
- surge multipliers

---

# 6. MVP — Admin / Operations Scope

Admin capability is mandatory for operationally important MVP behavior.

## 6.1 Dashboard / Operational Overview

MVP:

- basic marketplace operating summary
- active order visibility
- order state visibility
- important exception visibility

Optional / Growth:

- rich KPI dashboards
- configurable widgets
- cohort analytics

---

## 6.2 Customer Management

MVP:

- search/view customers
- account status control
- view relevant orders
- support investigation visibility

Optional / Growth:

- customer segmentation
- marketing profiles

---

## 6.3 Vendor and Store Management

MVP:

- create/review/approve vendors as required
- activate/deactivate vendors/stores
- view store information
- control important store status
- review catalog information where required
- configure commercial rules at the selected scope level

Optional / Growth:

- sophisticated onboarding pipelines
- contract lifecycle management

---

## 6.4 Rider Management

MVP:

- create/review/approve riders as required
- activate/block rider
- view rider state
- assign/reassign delivery where allowed
- inspect delivery history
- inspect rider earning/settlement records

Optional / Growth:

- shift planning
- performance scoring
- workforce forecasting

---

## 6.5 Order Management

MVP:

- search/filter orders
- view complete order state
- view buyer/vendor/rider linkage
- view payment status
- view delivery status
- cancellation/intervention permissions according to workflow
- reason capture
- audit trail

Optional / Growth:

- bulk operational actions
- advanced SLA alerts

---

## 6.6 Payment and Refund Oversight

MVP:

- payment state visibility
- gateway/reference identifiers where appropriate
- refund state visibility
- trigger/record administrative refund actions according to provider architecture and permissions
- exception investigation

Optional / Growth:

- automated reconciliation dashboards
- multiple gateway routing

---

## 6.7 Commission and Settlement Administration

MVP:

- configure the approved basic commission rule
- calculate/store vendor payable amounts
- calculate/store rider payable amounts
- inspect settlement records
- mark/process settlement states according to later financial workflow
- record adjustments with auditability

Optional / Growth:

- automated payout integration
- complex commission slabs
- category commissions
- promotional commission holidays

---

## 6.8 Configuration

MVP should provide admin-controlled configuration for business rules that are expected to vary operationally instead of requiring code changes.

Candidate MVP configuration includes:

- supported store categories/types
- serviceability controls
- basic platform charges
- commission values
- cancellation reasons
- rider/store status controls
- notification templates/settings where practical

The exact configuration catalog belongs in detailed specifications.

---

# 7. MVP — Shared Platform Capabilities

## 7.1 Authentication and Authorization

MVP:

- secure authentication
- actor-aware authorization
- account status checks
- role/permission enforcement
- protected admin functions

---

## 7.2 Users / Actors

MVP:

- customer identity
- vendor identity
- store identity
- rider identity
- admin identity
- relationships between actors and operational entities

---

## 7.3 Catalog

MVP:

- shared product/menu primitive
- store-specific catalog
- categories
- pricing
- availability
- variants/add-ons capability as appropriate to store type

---

## 7.4 Inventory / Availability

MVP recommended baseline:

- item availability
- stock quantity where enabled
- order-time validation
- stock decrement/reservation behavior to be specified later if quantity tracking is used

No warehouse management.

---

## 7.5 Search

MVP:

- store search
- catalog/menu search at a useful launch level

Optional / Growth:

- typo tolerance improvements
- ranking signals
- advanced filters

Future / Scale:

- vector/semantic personalization

---

## 7.6 Pricing and Charges

MVP must be capable of consistently representing the approved pricing model, including applicable:

- item subtotal
- discounts if promotions are included
- delivery fee
- platform/service charge if used
- taxes where required
- final payable amount

All four relevant surfaces must derive compatible totals from the same backend rules.

---

## 7.7 Orders

MVP:

- authoritative order record
- state machine
- line items
- pricing snapshot
- buyer/store linkage
- payment linkage
- delivery linkage where required
- cancellation/refund references
- timestamps
- state/event auditability

---

## 7.8 Delivery

MVP:

- delivery record linked to order
- assignment state
- rider linkage
- pickup state
- delivery state
- failure/exception state
- proof/completion data as later specified

---

## 7.9 Notifications

MVP:

- operational notifications for critical events
- buyer order-state notifications
- vendor new-order/state notifications
- rider assignment/state notifications
- admin alerts where operationally essential

Channel selection will be specified later.

Optional / Growth:

- marketing notifications
- complex segmentation
- campaign automation

---

## 7.10 Audit / Event History

MVP:

Important operational and financial actions should record enough history to answer:

- what changed
- when
- from which state
- to which state
- by which actor/system process where applicable
- reason where required

This is particularly important for:

- order status
- cancellation
- refund
- rider assignment
- settlement adjustment
- account blocking/status changes

---

## 7.11 Reporting

MVP:

Operationally useful basic reporting/visibility only.

Examples:

- order counts
- sales totals
- vendor payable totals
- rider earning/payable totals
- cancellation visibility

Optional / Growth:

- deep analytics
- cohorts
- attribution
- profitability modeling
- custom report builder

---

# 8. Optional / Growth Capability Catalog

The following capabilities are useful but should generally not block V1 unless later promoted through an accepted decision:

- multi-store checkout
- scheduled delivery
- vendor self-delivery
- ratings/reviews beyond a minimal implementation
- coupons and promotions engine
- referral program
- loyalty points
- customer wallet
- rider incentives/quests
- advanced automatic rider dispatch
- live rider-map enhancements
- advanced search/filtering
- merchandising collections
- sponsored store/product placements
- advanced vendor analytics
- advanced admin analytics
- accounting exports/integrations
- POS integration
- chat/support ticket system
- automated payout integration
- richer proof-of-delivery methods
- vendor staff roles
- bulk catalog import
- marketing automation

Growth scope must still be specified before implementation; being listed here does not make it approved work.

---

# 9. Future / Scale Capability Catalog

The following should influence extensibility decisions but remain outside V1 unless explicitly promoted:

- Duggu-operated dark stores
- warehouse management
- picker/packer applications
- bin/shelf inventory locations
- supplier/procurement management
- automated replenishment
- multi-warehouse inventory allocation
- enterprise inventory orchestration
- rider batching
- advanced multi-stop route optimization
- demand forecasting
- predictive rider positioning
- AI recommendations
- sophisticated personalization
- dynamic pricing engines
- large-scale loyalty/subscription systems
- enterprise ERP integration
- complex franchise hierarchy
- multi-country tax/compliance abstraction
- advanced fraud/risk engine
- data warehouse/business intelligence platform
- event-driven microservice decomposition solely for scale

---

# 10. Explicit MVP Exclusions

Unless a later recorded decision changes the scope, MVP should not include:

- warehouse ERP functionality
- dark-store operations
- picker/packer workforce management
- supplier purchasing/procurement
- advanced route optimization
- rider batching
- AI recommendation systems
- advanced subscription memberships
- sophisticated loyalty ecosystem
- enterprise POS/ERP integrations
- complex multi-store checkout
- complex automated finance/payout infrastructure
- nationwide multi-region operational complexity as a launch requirement

A dedicated `docs/03-NON-GOALS.md` should turn the approved exclusions into a stronger implementation guardrail after the decision gates in this document are settled.

---

# 11. Cross-Platform MVP Completion Rule

A capability is not truly MVP-ready simply because one app has a screen for it.

For every core capability, planning must account for all affected surfaces.

Example: cancellation may affect:

- buyer action
- vendor state
- rider delivery state
- admin control
- payment/refund
- notification
- settlement
- audit log

Therefore core features should be specified as workflows and domain rules before coding.

---

# 12. Feature Dependency Map

## Ordering dependency chain

Authentication / Location
→ Store serviceability
→ Store/catalog availability
→ Cart
→ Pricing
→ Checkout
→ Payment or approved offline method
→ Order creation
→ Vendor fulfillment
→ Delivery assignment
→ Pickup
→ Delivery completion
→ Settlement eligibility

## Cancellation dependency chain

Order state
→ actor permission
→ cancellation reason
→ vendor/rider consequence
→ payment/refund consequence
→ commission/earning consequence
→ notification
→ audit history

## Grocery inventory dependency chain

Catalog item
→ availability/quantity rule
→ cart validation
→ checkout revalidation
→ order commitment
→ stock update/release behavior
→ cancellation behavior

These dependencies must be reflected in later workflow and module specifications.

---

# 13. MVP Decision Gates Requiring Formal Acceptance

Before this scope can be marked **Approved**, the following should be explicitly accepted or changed and then recorded in `docs/DECISION-LOG.md`:

1. **DG-001:** Single-store cart/checkout recommended for MVP.
2. **DG-002:** Basic store-level availability/stock, not warehouse inventory.
3. **DG-003:** Simple rider assignment with guaranteed admin/manual fallback; no advanced dispatch requirement.
4. **DG-004:** Scheduled delivery excluded from core MVP.
5. **DG-005:** Vendor self-delivery classified Optional / Growth.
6. **DG-006:** COD included only if launch-market requirements justify the additional cash workflow.
7. **DG-007:** Stage-based cancellation/refund model; exact matrix deferred to workflow specification.
8. **DG-008:** Basic configurable percentage commission and settlement ledger recommended.
9. **DG-009:** Basic per-delivery rider earning and settlement ledger recommended.

The detailed workflow documents may refine these rules without silently changing the approved product boundary.

---

# 14. Planning Outputs Unlocked by Scope Approval

Once this scope and the decision gates are accepted, the next foundation documents should be:

1. `docs/03-NON-GOALS.md`
2. `docs/04-ROADMAP.md`

Then proceed into detailed platform specifications:

- Buyer
- Vendor
- Rider
- Admin
- Shared modules

After those are sufficiently clear, specify the cross-platform workflows before final technical architecture decisions.

---

# 15. Implementation Guardrail

This document is a product scope specification, not permission to implement every listed capability immediately.

Before implementation of an important feature, confirm:

1. it is approved for the target release layer
2. business rules are sufficiently defined
3. dependencies are understood
4. workflow/state behavior is defined
5. acceptance criteria exist
6. relevant open decisions have been resolved
7. if the work touches `/enatega`, its audit classification permits the modification
