# Duggu — Product Vision

## Status

**Planning status:** Approved foundation specification unless superseded by a later recorded decision.

This document defines what Duggu is intended to become, who it serves, the operating model it is designed around, and the principles that should guide MVP scope decisions.

It does **not** freeze detailed feature scope, technical stack, commercial rules, settlement rules, or Enatega reuse decisions. Those remain governed by later specifications and the decision log.

---

## 1. Product Statement

Duggu is a multi-vendor local commerce and delivery platform that allows customers to discover and order from nearby restaurants, grocery stores, and other supported local merchants through one consistent marketplace experience.

The platform connects four operational sides:

1. Buyer / Customer
2. Vendor / Store
3. Rider / Delivery Partner
4. Admin / Platform Operations

Duggu should provide the reliability and clarity expected from a food-delivery marketplace while supporting product-based local commerce without requiring a dark-store operating model in the first release.

---

## 2. Problem Being Solved

Local commerce is fragmented across restaurants, grocery stores, general merchants, delivery staff, phone/WhatsApp ordering, marketplace apps, and manual operational processes.

Duggu aims to provide one owned platform for the complete order journey:

Discovery
→ Store selection
→ Catalog/menu browsing
→ Cart
→ Checkout
→ Payment
→ Vendor fulfillment
→ Rider delivery
→ Customer completion
→ Platform settlement and reporting

The platform should make this flow manageable for all four operational actors without forcing restaurant and grocery businesses into separate systems.

---

## 3. Primary Users

### 3.1 Buyer / Customer

A customer who wants to discover nearby stores, evaluate products or menu items, place an order, pay, track fulfillment, receive delivery, and resolve basic order issues.

The buyer experience should minimize friction and make order state, pricing, delivery expectations, and support outcomes clear.

### 3.2 Vendor / Store

A restaurant, grocery store, bakery, general store, or future supported merchant that needs to:

- operate a storefront on Duggu
- manage its catalog/menu and availability
- receive and process orders
- communicate fulfillment readiness through system states
- manage basic business information
- understand sales, fees, and settlement status

Different store types may expose different capabilities while remaining part of one shared platform.

### 3.3 Rider / Delivery Partner

A delivery partner responsible for accepting or receiving delivery work, navigating pickup and drop-off, updating delivery states, and completing proof-of-delivery requirements defined by later workflow specifications.

The rider experience should prioritize operational clarity, low interaction cost, location accuracy, and unambiguous delivery state transitions.

### 3.4 Admin / Platform Operations

The operator of the Duggu marketplace.

Admin capabilities will eventually include control over users, vendors, stores, riders, orders, catalog governance, payments, commissions, delivery operations, disputes, promotions, reporting, configuration, and system oversight according to approved scope.

The admin platform is the operational control layer of the marketplace.

---

## 4. Marketplace Model

Duggu is a **multi-vendor marketplace**, but individual order/cart behavior remains a separate MVP scope decision.

The product should support multiple independent vendors/stores on the platform and allow buyers to discover and order from them.

The marketplace should not assume that every vendor operates identically.

A shared commerce model should support store-specific capabilities such as:

### Restaurant-oriented capabilities

- preparation time
- item customization
- add-ons/modifiers
- menu availability
- meal/category structures

### Grocery/product-oriented capabilities

- SKU or merchant item code where needed
- pack size
- quantity
- MRP and selling price
- stock/availability
- product variants where needed
- substitution behavior if later approved

These differences should be expressed through capabilities and business rules, not separate incompatible commerce platforms.

---

## 5. Operating Model

The initial operating model is a marketplace-based local delivery system.

The expected default flow is:

1. A vendor operates an existing local store, restaurant, kitchen, or merchant location.
2. The vendor publishes eligible inventory/menu items on Duggu.
3. A buyer places an order through Duggu.
4. The vendor accepts and fulfills the order according to the relevant workflow.
5. A rider performs pickup and last-mile delivery when delivery is required.
6. Duggu coordinates order state, payment state, delivery state, notifications, operational visibility, and later settlement.

Duggu V1 is **not** planned around Duggu-owned dark stores, warehouses, picker/packer teams, or complex fulfillment centers.

The architecture should leave room for such models later without treating them as current requirements.

---

## 6. Initial Launch Assumptions

These assumptions guide planning but do not replace formal scope decisions.

### Assumption A — Local geographic launch

The first launch should be capable of operating within a bounded service geography such as one city or defined delivery zones before scaling to many regions.

The exact launch geography is a commercial/deployment decision and is not frozen here.

### Assumption B — Existing merchants fulfill their own products

Restaurants and stores are responsible for preparing, packing, or otherwise making ordered goods ready for pickup.

### Assumption C — Duggu coordinates delivery

Duggu should support platform-managed delivery operations through riders. Vendor self-delivery may be considered separately if required by MVP scope.

### Assumption D — Shared platform, capability-specific behavior

Restaurant and grocery/general commerce should use shared platform infrastructure wherever practical while allowing different catalog and fulfillment rules.

### Assumption E — Operational simplicity before optimization

The first release should favor clear, controllable workflows over advanced automation whose value has not yet been proven.

---

## 7. Product Principles

### P-001 — One commerce platform

Do not build independent food and grocery systems when shared commerce primitives can support both.

### P-002 — Operational completeness over feature count

A smaller feature set that reliably supports the complete order lifecycle is preferable to a large feature list with broken operational gaps.

### P-003 — Explicit state and ownership

At every meaningful point in an order, the platform should be able to determine:

- current state
- responsible actor
- allowed next actions
- payment impact
- delivery impact
- cancellation/refund implications where applicable

### P-004 — Admin control is a core product requirement

Features are not operationally complete unless the platform operator has the visibility and controls needed to manage them.

### P-005 — Mobile operational flows should minimize friction

Buyer, vendor, and rider flows should minimize unnecessary steps, especially during time-sensitive ordering and delivery operations.

### P-006 — Business rules belong to Duggu

Third-party frontend references, including Enatega, must adapt to Duggu business rules rather than defining them.

### P-007 — Build for extension, not speculative complexity

Architecture should allow future growth but should not implement advanced quick-commerce systems before they are commercially required.

### P-008 — Important behavior must be specified

Critical product rules should not remain implicit in UI screens or code. They should be represented in canonical requirements, workflows, or decisions.

### P-009 — One source of truth

The repository is authoritative for accepted product and architecture knowledge.

### P-010 — Measure launch success through completed commerce

The product exists to reliably move real orders from customer intent to successful fulfillment, not merely to reproduce familiar marketplace screens.

---

## 8. V1 Success Definition

V1 should be considered product-successful when the platform can reliably support a complete real-world marketplace order lifecycle across its four operational surfaces.

At minimum, the approved MVP should eventually demonstrate that:

- a buyer can discover an eligible store and its available offerings
- a buyer can create and submit a valid order
- pricing and payment state are clear
- a vendor can receive and process the order
- delivery responsibility can be established
- a rider can complete the required pickup/drop-off workflow when applicable
- buyer, vendor, rider, and admin see consistent order states
- the platform can handle defined failure, cancellation, and exception cases
- admin can intervene where the operating model requires intervention
- financial outcomes can be reconciled according to the later-approved commission/refund/settlement rules
- core actions are auditable enough to support customer service and operational investigation

V1 success is not defined by matching every feature offered by Swiggy, Zomato, Blinkit, Zepto, Instamart, or Enatega.

---

## 9. V1 Boundary: Marketplace Delivery vs Quick Commerce

Duggu should borrow useful customer-experience patterns from food delivery and quick commerce without assuming the operational infrastructure of a mature dark-store network.

### Marketplace delivery belongs in the V1 direction

Examples include:

- merchant/store discovery
- menu/product catalog browsing
- cart and checkout
- online payment capabilities
- vendor acceptance/fulfillment
- rider pickup and delivery
- order tracking and status updates
- notifications
- platform administration
- basic catalog/menu management
- basic merchant inventory/availability appropriate to approved grocery scope

### Advanced quick-commerce operations are Future / Scale unless separately approved

Examples include:

- Duggu-owned dark stores
- warehouse management systems
- picker/packer workforce management
- bin/shelf/location management
- automated replenishment
- multi-warehouse allocation
- sophisticated demand forecasting
- rider batching
- advanced route optimization
- complex dispatch optimization
- enterprise inventory orchestration

The presence of grocery ordering in Duggu does not automatically imply that these systems belong in MVP.

---

## 10. What Duggu Is Not Trying to Become in V1

Duggu V1 is not intended to be:

- a complete dark-store management platform
- a warehouse ERP
- a logistics optimization research platform
- a restaurant ERP/POS replacement
- a grocery enterprise resource planning system
- a nationwide logistics network from day one
- an AI-first recommendation product
- a loyalty/subscription platform whose core value depends on memberships
- a feature-for-feature clone of any competitor
- a frontend wrapper around Enatega's proprietary backend

These exclusions protect focus; they do not prohibit future expansion.

---

## 11. Product Quality Standard

Duggu should be planned and built as a production product, not a visual prototype.

Important flows should account for:

- permissions
- validation
- state transitions
- concurrency where relevant
- retries and recoverability
- payment consequences
- notification consequences
- admin visibility
- failure states
- auditability
- operational support
- acceptance criteria

Visual completeness without operational correctness is insufficient.

---

## 12. Relationship to Enatega

Enatega remains the preferred product/UI reference and potential reusable frontend foundation.

Its role is to accelerate understanding and possibly implementation of suitable frontend areas.

It is not the source of truth for:

- Duggu feature scope
- Duggu backend contracts
- Duggu database design
- Duggu business rules
- Duggu order state machine
- Duggu financial rules
- Duggu delivery rules

No product implementation changes should be made inside `/enatega` until the formal audit classifies the relevant area as `REUSE`, `MODIFY`, `REPLACE`, or `DISCARD`.

---

## 13. Decisions Intentionally Deferred

This document does not decide:

- single-vendor vs multi-vendor cart/checkout for MVP
- exact grocery inventory depth
- manual vs automatic rider assignment
- scheduled delivery inclusion
- cancellation/refund policy
- vendor commission model
- vendor settlement frequency/rules
- rider earning/settlement model
- vendor self-delivery behavior
- cash-on-delivery inclusion
- final payment provider
- final maps provider
- exact geographic launch model
- backend framework
- database/ORM implementation
- REST vs GraphQL boundaries
- exact Enatega code reuse depth

These should be resolved in the appropriate scope, workflow, commercial, or architecture planning documents.

---

## 14. Next Planning Step

The next canonical task is to define the formal MVP scope boundary.

Recommended next document:

`docs/02-SCOPE.md`

That document should convert this vision into explicit:

- MVP capabilities
- Optional / Growth capabilities
- Future / Scale capabilities
- actor-level scope
- cross-platform scope
- unresolved product decisions requiring selection
- dependencies between features
- exclusions that must remain outside V1

No implementation should begin merely because a feature appears conceptually in this product vision.
