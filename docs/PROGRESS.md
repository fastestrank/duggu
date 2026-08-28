# Duggu — Progress

## Current Stage

Requirements-catalog checkpoint — the Order, Delivery, and Payment requirement catalogs are approved. The Cancellation and Refund catalog is the expressly authorized active draft; no other requirement catalog is authorized.

The repository is the persistent project brain for ChatGPT, Codex, and human contributors.

## Completed

- Repository role and contributor routing established in `README.md` and `AGENTS.md`.
- Project mental model and master planning map established.
- Product vision approved in `docs/01-PRODUCT-VISION.md`.
- Founder interview completed and accepted decisions recorded through D-057.
- MVP scope reconciled and approved in `docs/02-SCOPE.md`.
- Explicit MVP non-goals approved in `docs/03-NON-GOALS.md`.
- Dependency-led roadmap approved in `docs/04-ROADMAP.md`.
- Draft Buyer, Vendor, Rider, and Admin product-area specifications created.
- Draft order, delivery, payment, cancellation/refund, COD reconciliation, settlements, and support-ticket workflows created.
- Actor and workflow drafts validated against D-012 through D-061: their cited decisions resolve, their workflow links resolve, and no accepted MVP policy was changed.
- Master Plan clarified that exact grocery stock quantities and substitution rules/workflows are Future / Scale, not MVP capability; MVP remains availability-only with item cancellation/refund for post-order unavailability.
- Approved order-lifecycle requirement catalog in `docs/requirements/ORD-ORDER-LIFECYCLE.md` with stable IDs ORD-001 through ORD-018, business rules, negative constraints, traceability, testable acceptance criteria, and QA coverage.
- D-058 clarifies the terminal post-order unavailability case: when zero fulfillable items remain, the whole order is cancelled and the full applicable prepaid amount has a refund outcome.
- D-059 clarifies that `Ready for Pickup` is Vendor-declared readiness and `Picked Up` is the authoritative physical handover; a missed readiness event cannot block actual pickup and must use an auditable exception path.
- D-049 now fixes the no-rider terminal route: after Vendor acceptance, automatic assignment begins about T+5, up to three 60-second offers occupy about T+5 to T+8, Operations Admin intervenes through T+15, and an order with no secured Rider auto-cancels at T+15 with the applicable prepaid refund outcome.
- Approved delivery-lifecycle requirement catalog in `docs/requirements/DEL-DELIVERY-LIFECYCLE.md` with stable IDs DEL-001 through DEL-015, business rules, negative constraints, traceability, testable acceptance criteria, and QA coverage.
- D-060 fixes prepaid payment-attempt safety: payment attempts are pending/succeeded/failed, failed attempts may retry safely, pending attempts must reconcile before a further charge, and one order amount cannot receive duplicate successful payment.
- D-061 fixes successful-payment/order-confirmation recovery: a succeeded prepaid payment that cannot create or confirm its operational order remains linked, recoverable, and auditable; it is reconciled to exactly one valid order where safe or enters a controlled exception/refund path, without another Buyer charge.
- Approved payment-lifecycle requirement catalog in `docs/requirements/PAY-PAYMENT-LIFECYCLE.md` with stable IDs PAY-001 through PAY-019, including the explicit 20-minute Vendor non-response full-refund route and successful-payment/order-confirmation failure recovery.
- D-062 establishes cancellation/refund accountability evidence: human-initiated cancellations, rejections, and item-unavailability declarations plus Admin exceptional interventions retain a reason, while system cancellations retain their rule-based trigger.
- Draft cancellation/refund requirement catalog created in `docs/requirements/CAN-CANCELLATION-REFUND.md` with stable IDs CAN-001 through CAN-015, derived from the approved Order, Delivery, and Payment catalogs without selecting payment/refund execution mechanics.
- Order-lifecycle requirements distinguish Vendor preparation, `Ready for Pickup`, `Rider assigned`, and `Picked Up`; an order can be terminal while payment/refund or support sub-processes finish independently.

## Locked MVP Direction

The approved Hisar launch is a production-ready, one-city marketplace with:

- a small curated set of independent restaurants and basic grocery vendors;
- Android Buyer, Vendor, and Rider apps plus an Admin web platform;
- immediate, single-store ordering only;
- COD and online payment, with online payment charged at checkout;
- required vendor acceptance, including 10-minute admin alert and 20-minute unresolved auto-cancel/refund;
- availability-only grocery inventory and item-level out-of-stock cancellation/refund;
- Duggu rider delivery, automated-first assignment, manual admin fallback, one 60-second offer at a time, and at most three automatic offers;
- assignment beginning about five minutes after vendor acceptance, up to three 60-second Rider offers, Admin intervention through a T+15 no-rider auto-cancel cutoff, customer OTP delivery proof, and admin-managed delivery recovery;
- central Duggu support with built-in Normal/Urgent tickets and protected customer/rider personal numbers;
- 1% vendor commission, ₹10 + ₹2/km rider earnings, zero launch customer delivery fee, weekly system-calculated/manual vendor and rider settlements, and manual COD reconciliation visibility;
- admin-owned initial catalogs/product images, vendor availability controls, and ±10% auditable vendor price changes;
- permanent order audit history, configuration boundaries for later white-label reuse, and no multi-tenant SaaS requirement;
- mandatory future GST/invoice compliance specification before production release; and
- no `/enatega` product changes until the formal audit approves the affected area.

## Validated Drafts Requiring Requirements and Acceptance Definition

The following documents operationalize accepted policy and have passed foundation-policy validation. They remain drafts until stable requirements, edge cases, acceptance criteria, and QA coverage are defined:

- `docs/product/buyer/01-BUYER-SPEC.md`
- `docs/product/vendor/01-VENDOR-SPEC.md`
- `docs/product/rider/01-RIDER-SPEC.md`
- `docs/product/admin/01-ADMIN-SPEC.md`
- `docs/workflows/order-lifecycle.md`
- `docs/workflows/delivery-lifecycle.md`
- `docs/workflows/payment-lifecycle.md`
- `docs/workflows/cancellation-refund.md`
- `docs/workflows/cod-reconciliation.md`
- `docs/workflows/settlements.md`
- `docs/workflows/support-tickets.md`

## Requirement Catalog Status

- `docs/requirements/ORD-ORDER-LIFECYCLE.md` — Approved.
- `docs/requirements/DEL-DELIVERY-LIFECYCLE.md` — Approved.
- `docs/requirements/PAY-PAYMENT-LIFECYCLE.md` — Approved.
- `docs/requirements/CAN-CANCELLATION-REFUND.md` — Draft; source-review and approval validation are the only authorized requirements work.

Do not begin COD, settlement, support, or any other requirement catalog until expressly directed.

## Remaining Open Parameters — Not Foundation Blockers

- Detailed Hisar geofence/service boundary.
- Exact COD remittance evidence/verification rules.
- Exact GST/tax/invoice ownership and document flows.
- Exact modifier/variant representation after Enatega audit.
- Detailed support SLA/escalation rules.
- Payment, maps/routing, authentication, hosting, backend/database/API technical choices.
- Exact Enatega REUSE/MODIFY/REPLACE/DISCARD classifications.
- White-label deployment/configuration packaging beyond one client/deployment.

## Next Recommended Planning Sequence

1. Review and validate `docs/requirements/CAN-CANCELLATION-REFUND.md` against source traceability, business rules, edge cases, testable acceptance criteria, and QA coverage. Implementation-issue linkage occurs later during architecture and implementation planning.
2. Do not begin requirements for COD, settlements, support, or other workflows until expressly directed.
3. Perform the formal Enatega audit and pin/classify the exact frontend areas before any `/enatega` product change.
4. Proceed to owned-backend technical architecture only after the relevant product workflows and requirements are authoritative.

## Session Handover Rule

At the end of every meaningful planning or implementation session:

1. Update the canonical document(s) affected.
2. Record newly accepted decisions.
3. Update this file with completed work, unresolved questions, and the next recommended task.
4. Update `docs/MASTER-PLAN.md` if the overall project direction or planning sequence changes.

A new session should begin with `AGENTS.md`, `docs/MASTER-PLAN.md`, `docs/00-START-HERE.md`, this file, `docs/DECISION-LOG.md`, and the documents relevant to its bounded task.
