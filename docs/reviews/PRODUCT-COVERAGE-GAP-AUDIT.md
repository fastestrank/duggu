# Duggu — Product Coverage Gap Audit

## Status: Non-authoritative planning audit

**Date:** 2026-08-28
**Auditor:** Product Coverage Auditor (AI)
**Scope:** Everything outside the currently active Order/Delivery/Payment/Cancellation/COD/Settlement/Support lifecycle requirement catalogs
**Repository state:** All documents read as of 2026-08-28T18:39 IST

This document is **non-authoritative**. It does not create, approve, or modify requirements, decisions, or specifications. It identifies gaps so that planning can continue in the correct sequence.

---

## TASK 1 — PRODUCT COVERAGE MATRIX

### 1.1 Coverage Key

| Status | Meaning |
|---|---|
| **APPROVED** | Covered by an approved requirement catalog with stable IDs, acceptance criteria, and QA coverage |
| **DRAFT** | Covered by an authorized or existing draft requirement catalog undergoing review |
| **PARTIAL** | Mentioned in scope/decisions/actor specs/workflows but no dedicated requirement catalog or testable specification |
| **MISSING** | Required by approved scope but has no requirement specification, workflow detail, or testable criteria |

### 1.2 Lifecycle Workflow Capabilities (not this audit's scope — included for context only)

These are tracked by their owning catalogs and are NOT the focus of this audit:

| Capability | Status | Catalog |
|---|---|---|
| Order lifecycle | APPROVED | ORD-001–018 |
| Delivery lifecycle | APPROVED | DEL-001–015 |
| Payment lifecycle | APPROVED | PAY-001–019 |
| Cancellation/refund | DRAFT (authorized) | CAN-001–015 |
| COD reconciliation | DRAFT (see §1.4) | COD-001–011 |
| Settlements | PARTIAL | Workflow draft only; no requirement catalog |
| Support tickets | PARTIAL | Workflow draft only; no requirement catalog |

### 1.3 Non-Lifecycle MVP Capabilities

| # | Capability | Buyer | Vendor | Rider | Admin | Source Document | Decision Refs | Coverage | Missing Artifact | Dependencies | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | **Authentication / OTP identity** | Primary user | Receives account | Receives account | Creates accounts | Buyer spec §2; D-027 | D-027 | MISSING | AUTH requirement catalog; OTP behavior rules; session/token product rules | All surfaces; payment checkout; delivery proof | D-027 accepted product direction but no behavioral spec exists. Provider is deferred but product rules (session expiry, re-auth triggers, multi-device) are unspecified. |
| 2 | **Buyer account / profile** | Manages own profile | — | — | Views buyer context | Buyer spec §2 | D-027 | MISSING | Account/profile requirement spec | AUTH; address | No spec defines what buyer profile fields exist, edit rules, or deactivation behavior. |
| 3 | **Vendor account lifecycle** | — | Receives managed account | — | Creates/manages/suspends | Vendor spec §2; Admin spec §3 | D-025 | MISSING | Vendor account requirement spec | AUTH; catalog; order | Admin-managed onboarding is accepted policy but no testable requirements exist for create/verify/activate/suspend/reactivate. |
| 4 | **Rider account lifecycle** | — | — | Receives managed account | Creates/manages/suspends | Rider spec §2; Admin spec §3 | D-026 | MISSING | Rider account requirement spec | AUTH; delivery | Same gap as vendor accounts. No testable onboarding requirements. |
| 5 | **Delivery address management** | Adds/selects/edits addresses | — | Receives drop-off | Views in order context | Buyer spec §2; 02-SCOPE §4 | D-031 | MISSING | ADR/address requirement spec | Serviceability; maps/geocoding (deferred tech) | No spec defines address CRUD, validation, format, or default-address behavior. |
| 6 | **Serviceability / geofence** | Sees serviceable stores | Store visibility affected | Delivery area context | Configures service area | Buyer spec §2; 02-SCOPE §3.1 | D-010, D-031 | MISSING | Serviceability requirement spec | Address; store; maps provider (deferred tech) | D-031 accepts "broad city coverage" but no rules exist for boundary evaluation, out-of-service UX, or edge-of-boundary behavior. |
| 7 | **Store discovery / search** | Browses/searches stores | Store appears in results | — | Manages store visibility | Buyer spec §2; 01-PRODUCT-VISION §2 | D-003, D-035 | MISSING | Discovery/search requirement spec | Serviceability; store open/close; catalog | No spec defines how stores are listed, sorted, filtered, or searched. Open/close affects visibility but rules are unstated. |
| 8 | **Store open/close control** | Sees store availability | Controls open/close manually | — | Views/manages store status | Vendor spec §2; 02-SCOPE §5 | D-035 | PARTIAL | Store-operations requirement spec | Serviceability; order intake | D-035 accepted. Vendor/Admin specs mention it. No testable requirements exist for toggle behavior, timing, impact on in-flight orders, or display rules. |
| 9 | **Catalog / menu structure** | Browses categories/items | Maintains approved fields | — | Creates initial catalog | Vendor spec §2; Admin spec §3; 02-SCOPE §§4–5 | D-003, D-036, D-038 | MISSING | CAT catalog requirement spec | Store type; Enatega audit (modifiers) | No spec defines product/item data model, categories, restaurant vs grocery representation, image rules, or admin creation workflow. |
| 10 | **Product / item detail** | Views price, description, availability | Maintains availability, ±10% price | — | Creates items/products/images | Vendor spec §2; Admin spec §3 | D-036, D-037 | MISSING | Part of CAT requirement spec | Catalog; pricing | No testable requirements for item fields, price display, availability indicators, or image handling. |
| 11 | **Restaurant modifiers / add-ons** | Selects add-ons at cart | — | — | May manage via catalog | Buyer spec §2; 02-SCOPE §4 | D-038 | MISSING | Part of CAT requirement spec | Enatega audit (representation) | D-038 accepts "basic" modifiers. No specification of modifier model, pricing, required/optional, min/max, or display. Blocked on Enatega audit for exact representation. |
| 12 | **Grocery availability toggle** | Sees available/unavailable | Toggles item availability | — | Overrides if needed | Vendor spec §2; 02-SCOPE §5 | D-017 | PARTIAL | Part of CAT requirement spec | Catalog; order item-cancel flow | D-017 accepted. Workflow references exist but no catalog-level testable requirements. |
| 13 | **Vendor ±10% price changes** | Sees updated price | Changes within band; audit | — | Approves over-band changes | Vendor spec §2; Admin spec §3 | D-037 | PARTIAL | Part of CAT or VEN requirement spec | Catalog; audit | D-037 accepted. Actor specs mention it. No testable spec for: what "current approved price" means, audit trail format, over-band approval workflow, or effective-date behavior. |
| 14 | **Cart** | Creates/edits/removes items | — | — | — | Buyer spec §2; 02-SCOPE §4 | D-012 | MISSING | CART requirement spec | Catalog; pricing; serviceability; modifiers | No spec defines cart lifecycle: creation, editing, persistence, clearing, single-store enforcement, price-change handling, or availability-change handling while in cart. |
| 15 | **Checkout / order preparation** | Reviews totals, selects payment | — | — | — | Buyer spec §2; order-lifecycle §3 | D-012, D-015, D-020, D-030 | MISSING | CART/checkout requirement spec | Cart; pricing; delivery fee; min-order; payment | No spec defines checkout validation rules, pricing breakdown, fee display, minimum-order enforcement, or the transition from cart to order. |
| 16 | **Pricing / fee calculation** | Sees transparent pricing | — | — | Configures fees | Buyer spec §2; 02-SCOPE §§4, 8.3 | D-022, D-023, D-030, D-039 | MISSING | Pricing requirement spec or part of CART | Cart; catalog; delivery fee; commission | No spec defines how item price + delivery fee + any future tax = total. D-030 accepts configurable delivery fee (zero at launch). No calculation rules. |
| 17 | **Minimum order enforcement** | Blocked if below minimum | — | — | Configures minimum | 02-SCOPE §4; D-030 | D-030 | MISSING | Part of CART/checkout requirement spec | Cart; store config | Mentioned in scope but no behavioral specification. |
| 18 | **Buyer order notes** | Adds notes to order/items | Sees notes | — | Sees notes | 02-SCOPE §4; D-038 | D-038 | MISSING | Part of CART or order spec | Cart; order | D-038 accepted. No spec for note length, per-item vs per-order, display, or storage. |
| 19 | **Notifications** | Receives push/SMS/email | Receives push | Receives push | Receives alerts | 02-SCOPE §8.4; All workflows | D-042 | PARTIAL | NOT notification requirement spec | All capabilities; provider (deferred tech) | D-042 accepted channel policy. Workflows mention notification points. No dedicated spec defines which events trigger which channels, recipient matrix, retry, or opt-out. |
| 20 | **Admin roles / RBAC** | — | — | — | Super/Ops/Support/Catalog/Finance | Admin spec §2 | D-043 | MISSING | ADM admin-roles requirement spec | All admin capabilities | D-043 accepted role structure. No testable spec for permission boundaries per role, capability matrix, or role-assignment rules. |
| 21 | **Admin catalog management** | — | — | — | Creates catalog/items/images | Admin spec §3 | D-036 | MISSING | Part of CAT requirement spec | Catalog; store | No testable requirements for the admin catalog creation workflow. |
| 22 | **Admin vendor/rider management** | — | — | — | CRUD vendor/rider accounts | Admin spec §3 | D-025, D-026 | MISSING | Part of VEN/RID account requirement spec | AUTH; vendor/rider onboarding | No testable requirements for account management lifecycle. |
| 23 | **Order audit timeline** | — | — | — | Inspects full timeline | Admin spec §3; all workflows | D-045 | PARTIAL | Audit requirement spec or part of each catalog | All order/delivery/payment events | D-045 accepted. ORD-016 requires it. But no specification defines the exact audit event taxonomy, storage semantics, or admin query/filter behavior. |
| 24 | **White-label / configuration** | Sees branded experience | — | — | Manages config | 02-SCOPE §3.1 | D-029, D-046 | MISSING | CFG configuration requirement spec | All surfaces | D-046 accepted configurable items. No spec defines config schema, change propagation, or deployment behavior. |
| 25 | **Vendor settlement visibility** | — | Views settlement status | — | Calculates/records payout | Vendor spec §5; settlements workflow | D-022, D-054 | PARTIAL | Part of settlements requirement catalog | Order completion; commission | Workflow draft exists. No requirement catalog. |
| 26 | **Rider earnings visibility** | — | — | Views earnings/settlement | Calculates/records payout | Rider spec §2; settlements workflow | D-023, D-055 | PARTIAL | Part of settlements requirement catalog | Delivery completion; distance | Workflow draft exists. No requirement catalog. |
| 27 | **Rider availability / online status** | — | — | Goes online/offline | Views rider status | Rider spec (implied) | D-014, D-033 | MISSING | Part of RID rider-ops requirement spec | Delivery assignment | No spec addresses how a rider becomes eligible for offers. Must the rider be "online"? What controls availability? |
| 28 | **Vendor business info / profile** | Sees store info | Manages basic info | — | Manages store info | 01-PRODUCT-VISION §3.2 | D-025 | MISSING | Part of VEN requirement spec | Vendor account; catalog | No spec defines vendor business profile fields, edit permissions, or display rules. |
| 29 | **GST / tax / invoicing** | Sees tax in pricing | Tax on settlement | — | Compliance responsibility | 02-SCOPE §7; D-048 | D-048 | MISSING (mandatory pre-release) | TAX/invoice compliance spec | Settlements; payments; pricing | D-048 explicitly defers to a dedicated spec. Mandatory before production. |
| 30 | **Ratings / reviews** | — | — | — | — | 03-NON-GOALS §6 | — | DEFERRED | Not MVP | — | Explicitly excluded from MVP in non-goals. |

### 1.4 Authorization Discrepancy Finding

> **COD-COD-RECONCILIATION.md exists as a Draft but its authorization is unclear.**
>
> `PROGRESS.md` line 76 states: "Do not begin COD, settlement, support, or any other requirement catalog until expressly directed."
> `MASTER-PLAN.md` line 426 states: "Do not begin requirement catalogs for COD, settlements, support, or any other workflow until expressly directed."
>
> Yet `docs/requirements/COD-COD-RECONCILIATION.md` exists with stable IDs COD-001 through COD-011.
>
> **Neither PROGRESS.md nor MASTER-PLAN.md record authorization for this catalog.** The DECISION-LOG.md does not contain a decision authorizing the COD catalog.
>
> This audit does not delete or modify the file. The founder should either:
> 1. Record an authorization decision and update PROGRESS.md/MASTER-PLAN.md, or
> 2. Remove the unauthorized draft and preserve the content for later use.

---

## TASK 2 — MISSING REQUIREMENT DOMAINS

### 2.1 Recommended Domain Split

Based on the coverage matrix, the following requirement catalogs are needed. The split minimizes document count while avoiding a single giant spec.

| Domain ID | Purpose | Owning Actor(s) | Inputs / Dependencies | Must NOT Duplicate | Priority |
|---|---|---|---|---|---|
| **AUTH** — Authentication and Account | Mobile OTP identity, session rules, account lifecycle for all actors, admin account management | All four surfaces | D-027, D-025, D-026, D-043 | No payment/checkout execution from PAY; no delivery assignment from DEL | **P0** — blocks all surfaces |
| **CAT** — Catalog, Menu, and Product | Product/item data model, categories, restaurant modifiers, grocery availability, images, admin creation, vendor maintenance, ±10% pricing rules | Vendor, Admin, Buyer (read) | D-003, D-017, D-036, D-037, D-038; Enatega audit (modifier representation) | No order lifecycle from ORD; no payment rules from PAY | **P0** — blocks cart, checkout, order creation |
| **CART** — Cart and Checkout | Cart lifecycle, single-store enforcement, pricing calculation, delivery fee, minimum-order, buyer notes, modifiers in cart, checkout validation, transition to order placement | Buyer, Admin (config) | D-012, D-015, D-020, D-030, D-038, D-039; CAT catalog | No order state machine from ORD; no payment execution from PAY; no delivery from DEL | **P0** — blocks the primary buyer journey |
| **SVC** — Serviceability and Address | Delivery address CRUD, serviceability evaluation, geofence/boundary rules, store-eligibility filtering, out-of-service behavior | Buyer, Admin (config) | D-010, D-031; maps/geocoding provider (deferred tech) | No store catalog data from CAT; no delivery routing from DEL | **P0** — blocks store discovery, cart validation, checkout |
| **VEN** — Vendor Operations | Store open/close, vendor profile, operational notifications, vendor-side order list/detail, vendor acceptance UX preconditions, settlement visibility (read-only reference to settlements workflow) | Vendor, Admin | D-025, D-035; ORD requirements; CAT catalog; settlements workflow | No order state machine from ORD; no delivery assignment from DEL; no settlement calculation from settlements catalog | **P1** — before implementation |
| **RID** — Rider Operations | Rider availability/online status, offer receipt UX, navigation/pickup/delivery UX preconditions, earnings visibility, COD collection UX preconditions | Rider, Admin | D-026, D-033, D-034; DEL requirements; COD workflow | No delivery lifecycle from DEL; no COD reconciliation from COD catalog; no settlement from settlements catalog | **P1** — before implementation |
| **NOT** — Notifications | Event-to-channel mapping, recipient matrix per lifecycle event, push/SMS/email/WhatsApp channel rules, retry/fallback, privacy constraints | All surfaces | D-042, D-056; all lifecycle catalogs | No lifecycle state definitions from ORD/DEL/PAY/CAN | **P1** — before implementation; can begin once lifecycle events are stable |
| **ADM** — Admin Operations and Roles | RBAC permission matrix, admin account management, operational intervention rules, config management | Admin | D-043, D-046; all lifecycle catalogs; AUTH | No lifecycle rules from ORD/DEL/PAY/CAN; no settlement calculation | **P1** — before implementation |
| **TAX** — GST, Invoice, and Tax Compliance | Invoice ownership, GST treatment, tax calculation, document numbering, compliance flows | All (settlement/pricing impact) | D-048; settlements workflow; pricing | No settlement calculation or payout rules | **P0** — mandatory pre-release per D-048; can be P1 for architecture start but must resolve before production |
| **CFG** — White-Label and Configuration | Configurable branding, fees, rates, city/service, deployment packaging | Admin | D-029, D-046 | No multi-tenant SaaS architecture | **P2** — can be defined closer to implementation |
| **AUD** — Audit and Observability | Audit event taxonomy, storage/retention semantics, admin query behavior, cross-process audit linking | Admin | D-045, D-062; all lifecycle catalogs | No lifecycle rules | **P2** — the audit requirement is embedded in each catalog; a dedicated spec adds query/filter/retention rules |

### 2.2 Domain Dependency Graph

```text
AUTH ──────────┬──────────────────────────────────────────────┐
               │                                              │
          SVC ─┤                                         ADM ─┤
               │                                              │
          CAT ─┤                                         NOT ─┤
               │                                              │
         CART ─┘                                         CFG  │
               │                                              │
      [ORD/DEL/PAY/CAN lifecycle — already approved/drafted]  │
               │                                              │
         VEN ──┘                                         RID ─┘
               │                                              │
              TAX ──── mandatory before production release
```

### 2.3 Recommended Sequence

1. **AUTH** and **SVC** (can run in parallel) — P0
2. **CAT** (depends on AUTH for vendor/admin identity; partially blocked by Enatega audit for modifier representation) — P0
3. **CART** (depends on CAT) — P0
4. **TAX** (can begin in parallel with CAT/CART but must complete before production) — P0/pre-release
5. **NOT**, **ADM**, **VEN**, **RID** (can run in parallel once lifecycle catalogs are stable) — P1
6. **CFG**, **AUD** — P2

---

## TASK 3 — ACTOR SPEC AUDIT

### 3.1 Buyer Spec (`docs/product/buyer/01-BUYER-SPEC.md`)

| Finding | Type | Detail |
|---|---|---|
| No authentication behavioral detail | Missing MVP capability | §2 mentions "mobile-based buyer identity with OTP" (D-027) but defines no session, re-auth, multi-device, or logout behavior. |
| No address management detail | Missing MVP capability | §2 mentions "add/select a delivery address" but defines no address CRUD, format, validation, edit, or delete behavior. |
| No store discovery/search rules | Missing MVP capability | §2 says "browse available restaurants and basic grocery vendors" but defines no search, filter, sort, or ranking behavior. |
| No cart lifecycle detail | Missing MVP capability | §2 mentions cart creation but not persistence, editing, clearing, price-change-while-in-cart, or availability-change-while-in-cart behavior. |
| No pricing/fee breakdown detail | Missing MVP capability | §2 mentions "taxes/charges when defined, delivery fee" but gives no calculation or display rules. |
| "taxes/charges when defined" is premature | Unresolved dependency | The phrase in §2 implies a tax display, but D-048 explicitly defers tax rules. The buyer spec should not imply tax presentation rules exist. |
| Cross-platform dependency links use relative paths | Stale statement (minor) | §4 uses `../../workflows/` paths. These resolve correctly from the file's location but could break if the file moves. Not a policy issue. |
| No notification detail | Missing MVP capability | §2 mentions "receive relevant notifications" but no event/channel mapping exists. |
| No duplicate of lifecycle policy | Clean | The spec correctly defers to workflows for order/payment/delivery/cancellation rules. |
| Exclusions reference correct non-goals | Clean | §6 cites the correct exclusions without re-listing lifecycle rules. |

### 3.2 Vendor Spec (`docs/product/vendor/01-VENDOR-SPEC.md`)

| Finding | Type | Detail |
|---|---|---|
| No vendor account creation detail | Missing MVP capability | §2 mentions admin creates accounts (D-025) but no testable onboarding workflow exists. |
| No store profile management detail | Missing MVP capability | No specification of what vendor business info fields exist or how they are edited. |
| No catalog creation/maintenance detail | Missing MVP capability | §2 mentions "maintain approved fields" but no catalog data model, item fields, category structure, or image rules are defined. |
| Open/close toggle lacks behavioral spec | Missing MVP capability | §2 describes the policy (D-035) but not toggle UX, impact on in-flight orders, or interaction with order intake. |
| ±10% price change lacks operational detail | Missing MVP capability | §2 cites D-037 but no spec defines "current approved price" baseline, audit format, or over-band approval workflow. |
| Settlement visibility mentioned but undefined | Unresolved dependency | §5 outcome 7 requires seeing settlement status, but no settlement requirement catalog exists. |
| No duplicate of lifecycle policy | Clean | Correctly defers to workflows. |
| Exclusion list is accurate | Clean | §6 matches non-goals. |

### 3.3 Rider Spec (`docs/product/rider/01-RIDER-SPEC.md`)

| Finding | Type | Detail |
|---|---|---|
| No rider availability/online-status concept | Missing MVP capability | The spec describes receiving offers but never defines how a rider becomes eligible. No online/offline toggle or shift concept exists. |
| No rider account creation detail | Missing MVP capability | §2 mentions admin creates riders (D-026) but no testable requirements. |
| No navigation/pickup UX detail | Missing MVP capability | §2 says "view an accepted offer and its necessary pickup/delivery information" but defines no information fields or map/navigation behavior. |
| No COD collection UX precondition | Missing MVP capability | §2 mentions COD collection but no spec defines when/how the rider records cash receipt. |
| Earnings formula is stated correctly | Clean | §2 accurately states the D-023 formula. |
| No duplicate of lifecycle policy | Clean | Correctly defers to delivery workflow. |
| Exclusion list is accurate | Clean | §6 matches non-goals. |

### 3.4 Admin Spec (`docs/product/admin/01-ADMIN-SPEC.md`)

| Finding | Type | Detail |
|---|---|---|
| Role permission boundaries undefined | Missing MVP capability | §2 lists five roles (D-043) but no capability/permission matrix exists. The spec says "exact permission matrices belong to later requirements/auth-RBAC work." |
| No vendor/rider account management workflow | Missing MVP capability | §3 says "create, verify, activate, suspend, and manage" but no requirements define the states, transitions, or verification steps. |
| No catalog creation workflow | Missing MVP capability | §3 says "create initial vendor catalogs, products, and images" but no spec defines the creation process, validation, or image handling. |
| Configuration management undefined | Missing MVP capability | §3 mentions "configure permitted launch parameters" but no spec defines which parameters, change propagation, or validation rules. |
| "Configuration boundaries for later white-label reuse" | Implementation detail risk | This is an architecture boundary, not an operational capability. The admin spec correctly notes it but it could be misread as an admin-facing feature. |
| Audit timeline admin UX undefined | Missing MVP capability | §3 mentions "inspect a permanent chronological order audit timeline" but no query/filter/search spec exists. |
| GST/invoice correctly deferred | Clean | §3 correctly says "exact GST/invoice responsibilities are a mandatory pre-release compliance specification, not an assumption." |
| No duplicate of lifecycle policy | Clean | Correctly defers to workflows. |

---

## TASK 4 — OPEN DECISION AUDIT

### 4.1 Decisions Requiring Founder/Product Input

These are decisions that **materially affect MVP behavior, architecture, compliance, or launch readiness** and are not yet resolved by any accepted decision D-001 through D-062.

| # | Decision Question | Why It Matters | Affected Documents | Recommended Option | Alternatives | What Can Continue Without It | Latest Decision Point |
|---|---|---|---|---|---|---|---|
| OD-01 | **What session/identity rules apply to all four actors?** For example: session duration, re-auth triggers, multi-device policy, account deactivation/deletion, password-reset equivalent for OTP-only. | Blocks AUTH requirements, security architecture, and all surface implementations. | All actor specs; AUTH domain; architecture/auth-RBAC | Define minimal session rules: single active session per actor type, OTP re-verification for sensitive actions, admin-managed deactivation. | Allow multi-device; define session timeout per surface; defer deactivation to post-MVP. | Architecture domain modeling can proceed assuming OTP identity. AUTH catalog cannot be finalized. | Before AUTH requirement catalog. |
| OD-02 | **What constitutes a "serviceable" address and how is the boundary evaluated?** | Blocks SVC requirements, checkout validation, and store discovery. D-031 accepts "broad city coverage" but defines no boundary. | Buyer spec; SVC domain; checkout; store discovery | Admin-defined polygon/radius for Hisar; address validated by geocoding within polygon. | Pin-drop only; vendor-specific radius; no hard boundary (operational only). | Architecture can model the concept. Buyer/cart/checkout specs cannot finalize validation rules. | Before SVC requirement catalog. |
| OD-03 | **What is the admin intervention authority during the Vendor non-response 10–20 minute window?** | CAN-004 §9.1 explicitly flags this as unresolved. Can Admin accept on Vendor's behalf? Can Admin cancel early? | CAN catalog; order lifecycle; admin spec | Admin can cancel early but cannot accept on Vendor's behalf. Only the Vendor can accept. | Admin can accept on behalf; Admin can only alert/wait; Admin can reassign to another vendor (future). | CAN catalog review can complete by preserving the open policy blocker. Architecture must model the intervention as a distinct event type. | Before CAN catalog approval. |
| OD-04 | **What defines "rider eligibility" for receiving delivery offers?** Must a rider explicitly go online? Is there a shift model? Any location/distance criteria for offer targeting? | Blocks RID operational requirements and delivery assignment implementation. DEL requirements define the offer mechanics but not eligibility. | Rider spec; RID domain; DEL requirements; assignment implementation | Rider must be online (explicit toggle), within broad Hisar area, and not on an active delivery. | Always-available when account is active; admin-set availability; location-proximity scoring. | DEL catalog is approved; it correctly defers eligibility. Architecture can model a status flag. | Before RID requirement catalog. |
| OD-05 | **What happens to a buyer's cart if item prices or availability change while items are in the cart?** | Affects cart and checkout UX. No spec addresses stale-cart behavior. | Buyer spec; CART domain; CAT domain | Re-validate at checkout; show changed/unavailable items with clear messaging; do not silently charge a different price. | Block add-to-cart for unavailable; auto-remove stale items; lock prices at add-to-cart. | Architecture can model cart with version/freshness checking. CART catalog cannot finalize without this. | Before CART requirement catalog. |
| OD-06 | **What fields define a product/item in the catalog data model?** At minimum: name, description, price, image, category, availability, modifiers (restaurant), variants (grocery). What is required vs optional? | Blocks CAT requirements, Enatega audit scope, and database design. | CAT domain; Enatega audit; vendor spec; admin spec | Define a minimal shared item schema with restaurant/grocery capability flags. Defer exact modifier tree to Enatega audit for representation guidance. | Start from Enatega's data model and adapt; define from scratch without Enatega reference. | Architecture can model abstract product/item entities. CAT catalog cannot finalize fields. | Before CAT requirement catalog (partial — modifier representation waits for Enatega audit per D-038). |
| OD-07 | **What are the exact Admin-configurable parameters and their validation/change-propagation rules?** D-046 lists categories but not individual parameters or how changes propagate. | Blocks CFG requirements and admin implementation. | Admin spec; CFG domain; all surfaces | Define a minimal config registry: each parameter, data type, default, who can change it, and when changes take effect (immediate vs next order). | Hardcode defaults with env-var overrides; full admin UI from day one; defer non-essential config. | Architecture can model a config store. Implementation can start with code defaults. | Before implementation; can be P2 for planning. |
| OD-08 | **Is the COD requirement catalog authorized?** | `COD-COD-RECONCILIATION.md` exists but PROGRESS.md and MASTER-PLAN.md both state "do not begin COD … until expressly directed." | PROGRESS.md; MASTER-PLAN.md; COD catalog | Either record authorization or remove the draft. | Accept it retroactively; shelve the content. | Other planning can continue regardless. | Immediately — governance clarity. |
| OD-09 | **What is the notification recipient/channel matrix for each material event?** D-042 sets channel policy but no event-by-event mapping exists. | Blocks NOT requirements and notification implementation. | NOT domain; all lifecycle catalogs; all actor specs | Create a consolidated event-to-recipient-to-channel matrix as part of the NOT requirement catalog. | Embed notification rules in each lifecycle catalog (risk: duplication/inconsistency). | Architecture can model notification dispatch. Implementation needs the matrix. | Before NOT requirement catalog. |
| OD-10 | **What GST/tax/invoice rules apply?** D-048 mandates resolution before production but defers all detail. | Blocks TAX compliance specification. Mandatory pre-release. | TAX domain; settlements; pricing; checkout | Engage a tax/compliance advisor and produce a dedicated TAX specification covering: invoice ownership (platform vs vendor), GST classification (marketplace model), document format, and buyer-facing tax display. | Defer to architecture stage; hire a CA/tax firm during implementation. | Architecture can reserve tax/invoice extension points. Production release is blocked without it. | Before production release; should begin before architecture if possible. |

### 4.2 Verified Decision References

Every decision cited in this audit (D-001 through D-062) has been verified to exist in `docs/DECISION-LOG.md`. No phantom references.

---

## TASK 5 — ARCHITECTURE-READINESS GATE

### 5.1 Readiness Checklist

| # | Product Information Required | Current State | Readiness | Evidence / Gap |
|---|---|---|---|---|
| 1 | **Actor model (Buyer, Vendor, Rider, Admin)** | Four actor specs drafted; roles accepted in D-002, D-043 | PARTIALLY READY | Actor specs exist but lack testable requirements for account lifecycle, profiles, and permissions. |
| 2 | **Order state machine** | Approved: ORD-001–018 | READY | Logical states, transitions, terminal rules, and audit requirements are testable. |
| 3 | **Delivery state machine** | Approved: DEL-001–015 | READY | Assignment, pickup, delivery, exception, and no-rider routes are testable. |
| 4 | **Payment lifecycle** | Approved: PAY-001–019 | READY | Prepaid/COD paths, refund routes, attempt safety, and recovery are testable. |
| 5 | **Cancellation/refund policy** | Draft (authorized): CAN-001–015 | PARTIALLY READY | Policy is clear and traceable. Approval pending. Open policy blockers in §9 of the CAN catalog. |
| 6 | **COD reconciliation** | Draft (authorization unclear): COD-001–011 | PARTIALLY READY | Content is substantive but governance status is uncertain (see OD-08). |
| 7 | **Settlement calculation rules** | Workflow draft only; no requirement catalog | PARTIALLY READY | D-022, D-023, D-054, D-055 fix the formula and cadence. No testable catalog. Architecture can model the settlement entity. |
| 8 | **Support ticket lifecycle** | Workflow draft only; no requirement catalog | PARTIALLY READY | D-024, D-044 fix categories/priority. No testable catalog. Architecture can model tickets. |
| 9 | **Authentication / identity** | D-027 accepted direction; no specification | NOT READY | No session rules, account lifecycle, or RBAC boundaries. Architecture cannot safely design auth/RBAC without this. |
| 10 | **Catalog / product data model** | D-003, D-036, D-037, D-038 accepted; no specification | NOT READY | Architecture cannot design the product/item schema without field definitions and modifier/variant representation. |
| 11 | **Cart and checkout rules** | D-012, D-020, D-030 accepted; no specification | NOT READY | Architecture cannot design the cart service or checkout flow without validation rules, pricing calculation, and minimum-order enforcement spec. |
| 12 | **Serviceability / geofence** | D-010, D-031 accepted; no specification | NOT READY | Architecture cannot design the serviceability service without boundary rules. |
| 13 | **Notifications** | D-042 accepted channel policy; no event matrix | PARTIALLY READY | Architecture can model notification dispatch. Implementation needs the event-recipient-channel matrix. |
| 14 | **Admin RBAC / permissions** | D-043 accepted role structure; no permission matrix | NOT READY | Architecture cannot design the permission layer without knowing which roles can access which capabilities. |
| 15 | **GST / tax / invoicing** | D-048 defers entirely | NOT READY | Architecture can reserve extension points. Tax calculation, invoice entities, and compliance flows are undefined. Mandatory pre-release but can DEFER SAFELY for initial architecture if extension points are reserved. |
| 16 | **White-label / configuration** | D-029, D-046 accepted direction; no specification | DEFER SAFELY | Architecture can design a config store without the full parameter list. |
| 17 | **Audit event taxonomy** | D-045, D-062 fix requirements; embedded in lifecycle catalogs | PARTIALLY READY | Each catalog defines its audit events. A consolidated taxonomy would aid event infrastructure design but is not blocking. |
| 18 | **Enatega reuse classification** | Frozen until formal audit; no REUSE/MODIFY/REPLACE/DISCARD decisions | NOT READY | Architecture cannot determine frontend component boundaries, shared code, or migration scope without the audit. This is a hard gate per AGENTS.md and D-009. |
| 19 | **Compliance (beyond GST)** | No specification | DEFER SAFELY | Data privacy, consumer protection, and FSSAI considerations may arise but are not currently blocking architecture. |
| 20 | **Store discovery / search** | No specification | PARTIALLY READY | Architecture can model stores and basic listing/filtering. Advanced search/ranking is non-MVP. |

### 5.2 Summary Assessment

| Category | Count |
|---|---|
| READY | 3 (order, delivery, payment lifecycles) |
| PARTIALLY READY | 8 (CAN, COD, settlements, support, notifications, audit, actors, discovery) |
| NOT READY | 6 (auth, catalog, cart, serviceability, admin RBAC, Enatega audit) |
| DEFER SAFELY | 3 (white-label config, GST for initial architecture, non-GST compliance) |

**Conclusion:** Technical architecture can begin for the lifecycle domains (order, delivery, payment) but **cannot safely begin** for the buyer journey (auth → address → discovery → catalog → cart → checkout) or admin layer (RBAC, config, catalog management) without the P0 requirement catalogs identified in Task 2.

---

## FINAL ASSESSMENT

### 1. Planning Coverage Score

**38 / 100**

Rationale:
- Foundation documents (vision, scope, non-goals, roadmap): excellent — 100% complete
- Lifecycle workflows: strong — 7/7 drafted
- Lifecycle requirement catalogs: good — 3 approved, 1 authorized draft, 1 possibly unauthorized draft, 2 not started
- Actor specifications: adequate as drafts — 4/4 exist but lack depth
- Non-lifecycle product capabilities (auth, catalog, cart, serviceability, notifications, admin, config): **0 requirement catalogs exist**
- The primary buyer journey (identity → address → discovery → browse → cart → checkout) has **zero testable requirements**

### 2. Top 10 Remaining Planning Gaps

| Rank | Gap | Severity | Blocking |
|---|---|---|---|
| 1 | **No AUTH requirement catalog** — session, account lifecycle, OTP rules undefined | Critical | All surfaces; architecture auth/RBAC |
| 2 | **No CAT requirement catalog** — product data model, modifiers, images undefined | Critical | Cart, checkout, order creation, Enatega audit |
| 3 | **No CART requirement catalog** — cart lifecycle, pricing, checkout validation undefined | Critical | Primary buyer purchase journey |
| 4 | **No SVC requirement catalog** — address, serviceability, geofence undefined | Critical | Store discovery, checkout, delivery |
| 5 | **No Admin RBAC specification** — permission boundaries per role undefined | High | Admin implementation; multi-role safety |
| 6 | **Enatega audit not started** — no REUSE/MODIFY/REPLACE/DISCARD classification exists | High | Frontend implementation; CAT modifier representation |
| 7 | **No notification event-recipient-channel matrix** | High | All surface implementations |
| 8 | **No GST/tax/invoice specification** — mandatory pre-release per D-048 | High | Production release; settlement implementation |
| 9 | **COD catalog authorization unclear** — governance inconsistency with PROGRESS.md | Medium | Process integrity |
| 10 | **No settlement or support requirement catalogs** | Medium | Finance implementation; support implementation |

### 3. Recommended Requirement-Domain Sequence

```text
Phase A (P0 — before architecture can cover the buyer journey):
  1. AUTH — authentication and account
  2. SVC — serviceability and address        ← can run parallel with AUTH
  3. CAT — catalog, menu, and product        ← depends on AUTH; partially blocked by Enatega audit for modifiers
  4. CART — cart and checkout                 ← depends on CAT

Phase B (P1 — before implementation):
  5. NOT — notifications                     ← can begin once lifecycle events are stable
  6. ADM — admin operations and roles        ← can run parallel with NOT
  7. VEN — vendor operations                 ← can run parallel with NOT/ADM
  8. RID — rider operations                  ← can run parallel with NOT/ADM

Phase C (P0 pre-release / P2 planning):
  9. TAX — GST, invoice, tax compliance      ← can begin in parallel; must complete before production
  10. CFG — white-label and configuration    ← P2
  11. AUD — consolidated audit taxonomy      ← P2
```

### 4. Decisions Requiring Founder Input

1. **OD-01** — Session/identity rules for all actors
2. **OD-02** — Serviceability boundary definition
3. **OD-03** — Admin authority during vendor non-response window
4. **OD-04** — Rider eligibility/availability model
5. **OD-05** — Stale-cart behavior
6. **OD-06** — Product/item field schema
7. **OD-08** — COD catalog authorization
8. **OD-10** — GST/tax/invoice engagement (when to start)

OD-07 (admin config parameters) and OD-09 (notification matrix) can be resolved during their respective catalog work without dedicated founder decision sessions.

### 5. What Can Safely Run in Parallel

- AUTH and SVC catalogs
- NOT, ADM, VEN, and RID catalogs (once lifecycle catalogs are stable)
- TAX specification work (can begin at any time)
- CAN catalog review/approval (currently in progress)
- Enatega repository audit (independent of requirement catalogs)
- Architecture for lifecycle domains (ORD/DEL/PAY) can begin now

### 6. What Must Remain Sequential

- CAT depends on AUTH (for vendor/admin identity context)
- CART depends on CAT (for product/pricing/availability model)
- Enatega audit must precede CAT modifier representation (per D-038)
- Enatega audit must precede any `/enatega` implementation (per AGENTS.md)
- TAX specification must precede production release (per D-048)
- All P0 requirement catalogs must precede full technical architecture

### 7. Exact Conditions Required Before Enatega Audit

Per AGENTS.md, MASTER-PLAN.md §4, and D-004/D-009:

1. Product vision approved — done
2. MVP scope approved — done
3. Non-goals approved — done
4. Roadmap approved — done
5. Actor specifications drafted — done
6. Core lifecycle workflows drafted — done
7. ORD, DEL, PAY requirement catalogs approved — done
8. CAN catalog approved — pending (currently in authorized draft review)
9. The Enatega snapshot must be pinned to a known upstream commit — not verified
10. An Enatega audit plan must exist to classify each area as REUSE/MODIFY/REPLACE/DISCARD — not started

**Assessment:** The Enatega audit can begin once CAN is approved and the snapshot is pinned. The audit does not require AUTH/CAT/CART/SVC catalogs, but the CAT modifier representation depends on audit findings.

### 8. Exact Conditions Required Before Technical Architecture

Per MASTER-PLAN.md §5 and the planning sequence:

1. Product foundation (Stage 1) — complete
2. Actor specifications elevated from draft to authoritative (Stage 2) — pending requirement catalogs
3. Core lifecycle workflows and requirement catalogs complete (Stage 3) — 3 approved, 1 in draft, 3–4 not started
4. Enatega audit complete (Stage 4) — not started
5. P0 requirement catalogs (AUTH, CAT, CART, SVC) — not started
6. Admin RBAC permission boundaries — not started
7. Founder decisions OD-01 through OD-06 resolved — open

**Assessment:** Architecture for the lifecycle domains (order/delivery/payment state machines, settlement entities) can safely begin with accepted catalogs. Architecture for the buyer journey, catalog, admin, and frontend cannot safely begin until P0 gaps are filled and the Enatega audit provides frontend boundaries.

---

*End of audit. This document is non-authoritative and does not modify any other file.*
