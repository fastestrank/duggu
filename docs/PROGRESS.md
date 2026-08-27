# Duggu — Progress

## Current Stage
Foundation planning — founder interview complete; MVP scope reconciliation is next.

The repository is the persistent project brain for ChatGPT, Codex, and human contributors.

## Completed

- Repository role defined in `README.md`
- AI/contributor routing defined in `AGENTS.md`
- Project mental model documented in `docs/00-START-HERE.md`
- Master project planning map created in `docs/MASTER-PLAN.md`
- Product vision and V1 direction defined in `docs/01-PRODUCT-VISION.md`
- Draft MVP / Growth / Future scope boundary created in `docs/02-SCOPE.md`
- Founder interview rounds completed for foundation-level MVP business and operating decisions
- Accepted decisions recorded through D-056 in `docs/DECISION-LOG.md`

## Locked MVP Direction

The current accepted foundation includes:

- Hisar, Haryana as the initial one-city launch market
- small curated set of restaurants and basic grocery vendors
- existing independent vendors only
- Buyer Android app
- Vendor Android app
- Rider Android app
- Admin web platform
- iOS later
- single-store cart/checkout
- immediate/on-demand ordering only; no scheduled ordering in MVP
- vendor acceptance required
- vendor unanswered order: admin escalation at 10 minutes, auto-cancel at 20 minutes
- COD + online payment
- online payment charged at checkout
- customer cancellation before vendor acceptance is refundable
- customer cancellation after vendor acceptance has no refund by default
- vendor cancellation triggers full automatic refund for prepaid orders
- grocery availability-only inventory
- out-of-stock item cancellation with partial refund while remaining order continues
- Duggu rider delivery only
- automatic-first rider assignment with admin override
- rider assignment starts five minutes after vendor acceptance
- one rider offer at a time
- 60-second rider offer timeout
- up to three automatic rider attempts before admin fallback
- no-rider case eventually auto-cancels after notifications; exact final timeout remains workflow-configurable
- rider cancellation after pickup is admin-managed
- customer waits/availability failure path includes a 15-minute rider wait before support/admin escalation
- customer OTP as delivery proof
- COD failure returns goods to vendor where practical
- food-loss exceptions handled manually in MVP
- admin/manual vendor onboarding
- admin/manual rider onboarding
- admin creates initial catalogs
- new product creation and product image management are admin-only in MVP
- vendors may maintain permitted catalog fields
- vendor price changes limited to ±10%
- buyer order notes enabled
- basic restaurant modifiers only
- customer delivery fee configurable but zero at launch
- minimum order configurable
- vendor commission launch default: 1%
- configurable vendor fee components retained, with non-percentage fees allowed to be zero/discounted at launch
- vendor settlements weekly; system calculates, admin pays/marks manually
- rider earning launch default: ₹10 base + ₹2/km using store-to-customer route distance
- rider settlements weekly; system calculates, admin pays/marks manually
- COD rider balance, contributing orders, and deposit history visible
- COD remittance can be cash, UPI, or bank transfer; admin reconciles manually
- customer-facing support centralized through Duggu
- built-in support tickets
- ticket categories: Order, Payment/Refund, Delivery, Product/Food, Account, Other
- ticket priorities: Normal, Urgent
- support handled by Support Admin + Super Admin
- admin roles: Super Admin, Operations Admin, Support Admin, Catalog Admin, Finance Admin
- mandatory chronological order audit trail
- audit retention permanent unless later compliance rules require otherwise
- customer/rider direct personal-number calling excluded from MVP; app/support communication instead
- push notifications as core; essential SMS/WhatsApp and relevant email supported
- white-label configuration boundaries preserved without multi-tenant SaaS architecture
- GST/tax/invoice compliance mandatory but deferred to a dedicated pre-release specification

## Scope Reconciliation Required

`docs/02-SCOPE.md` was written before the founder interview and still contains outdated recommendations.

It must now be reconciled against `docs/DECISION-LOG.md` and marked Approved.

Key corrections include:

1. Scheduled ordering is OUT of MVP.
2. COD is required.
3. Grocery inventory is availability-only.
4. Rider assignment is automatic-first with admin fallback.
5. Rider offer timeout is 60 seconds and up to three automatic attempts are allowed.
6. Rider assignment starts five minutes after vendor acceptance.
7. Vendor timeout path is 10-minute admin escalation, then auto-cancel after another 10 minutes.
8. Customer delivery fee is zero at launch but configurable.
9. Vendor launch commission is 1%.
10. Rider earning launch default is ₹10 + ₹2/km.
11. Vendor and rider settlements are weekly, system-calculated, manually paid/marked.
12. Support tickets are MVP.
13. Ratings and coupons are outside MVP.
14. Catalog creation/images are admin-owned in MVP.
15. Vendor price changes are limited to ±10%.
16. Customer OTP is primary proof of delivery.
17. Android apps + Admin web are launch surfaces; iOS is Growth.
18. Direct customer-rider phone-number calling is outside MVP.

## Remaining Open Parameters — Not Foundation Blockers

These remain intentionally open and should be resolved in the appropriate detailed specification:

- exact no-rider auto-cancel timeout after admin/customer/vendor notification
- exact Hisar geofence/service boundary
- exact GST/tax/invoice ownership and document flows
- exact COD deposit evidence/verification rules
- exact modifier/variant representation after Enatega audit
- detailed support SLA/escalation rules
- payment provider
- maps/routing provider
- auth provider/technical implementation
- hosting/cloud
- backend/database/API technical architecture
- exact Enatega reuse/modify/replace/discard decisions

These do not justify continuing broad founder interviews at the foundation stage.

## Next Recommended Planning Sequence

1. Reconcile and approve `docs/02-SCOPE.md`.
2. Create `docs/03-NON-GOALS.md`.
3. Create `docs/04-ROADMAP.md`.
4. Create detailed Buyer, Vendor, Rider, and Admin product-area specifications.
5. Create authoritative order, delivery, payment, cancellation/refund, COD, settlement, and support workflows.
6. Perform the formal Enatega reuse/gap audit.
7. Proceed to technical architecture only after product workflows are authoritative.

## Session Handover Rule

At the end of every meaningful planning or implementation session:

1. Update the canonical document(s) affected.
2. Record newly accepted decisions.
3. Update this file with completed work, unresolved questions, and the next recommended task.
4. Update `docs/MASTER-PLAN.md` if the overall project direction or planning sequence changes.

A new ChatGPT or Codex session should continue by reading `AGENTS.md`, `docs/MASTER-PLAN.md`, `docs/00-START-HERE.md`, `docs/PROGRESS.md`, `docs/DECISION-LOG.md`, `docs/01-PRODUCT-VISION.md`, and `docs/02-SCOPE.md`.
