# Duggu — Progress

## Current Stage

Requirements-catalog checkpoint — the Order, Delivery, and Payment requirement catalogs are approved. The Cancellation and Refund, COD Reconciliation, Settlements, and Support Tickets catalogs are Drafts produced by a directed integration pass; none is approved while its stated material policy blockers remain open.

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
- Actor and workflow drafts validated against D-012 through D-062: their cited decisions resolve, their workflow links resolve, and no accepted MVP policy was changed.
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
- Draft cancellation/refund requirement catalog refined in `docs/requirements/CAN-CANCELLATION-REFUND.md` with stable IDs CAN-001 through CAN-015, source traceability, business rules, edge cases, testable acceptance criteria, and QA coverage; it remains blocked by unresolved cancellation operational-authority, exceptional-remedy, notification, and tax/invoice policy.
- Draft COD reconciliation requirement catalog created in `docs/requirements/COD-COD-RECONCILIATION.md` with stable IDs COD-001 through COD-011, source traceability, business rules, edge cases, testable acceptance criteria, and QA coverage; it remains blocked by cash-control, remittance-evidence, and compliance policy.
- Draft settlements requirement catalog created in `docs/requirements/SET-SETTLEMENTS.md` with stable IDs SET-001 through SET-012, source traceability, business rules, edge cases, testable acceptance criteria, and QA coverage; it remains blocked by settlement calculation, payout-control, and compliance policy.
- Draft support-ticket requirement catalog created in `docs/requirements/SUP-SUPPORT-TICKETS.md` with stable IDs SUP-001 through SUP-014, source traceability, business rules, edge cases, testable acceptance criteria, and QA coverage; it remains blocked by SLA/escalation, ticket-lifecycle, coordination-authority, and exceptional-remedy policy.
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
- `docs/requirements/CAN-CANCELLATION-REFUND.md` — Draft; approval blocked by unresolved cancellation operational authority, exceptional-remedy, notification, and tax/invoice policy.
- `docs/requirements/COD-COD-RECONCILIATION.md` — Draft; approval blocked by COD cash-control/remittance-evidence and compliance policy.
- `docs/requirements/SET-SETTLEMENTS.md` — Draft; approval blocked by settlement calculation/payout-control and compliance policy.
- `docs/requirements/SUP-SUPPORT-TICKETS.md` — Draft; approval blocked by SLA/escalation, ticket-lifecycle, coordination-authority, and exceptional-remedy policy.

## Remaining Open Parameters — Not Foundation Blockers

- Detailed Hisar geofence/service boundary.
- Exact COD remittance evidence/verification rules.
- Exact GST/tax/invoice ownership and document flows.
- Permitted Admin action during the Vendor non-response window and the Buyer-cancellation path after Rider pickup.
- Exceptional refund/remedy eligibility, authority, and amount for post-acceptance/post-pickup cases.
- Route-specific cancellation/refund notification recipients and timing outside the approved no-rider route.
- Weekly settlement cutoff/recalculation, qualifying outcomes/refund treatment, rate-effective-date, payout evidence/status, and any COD-liability interaction.
- Ticket lifecycle/closure, priority governance, internal coordination authority, and account-support rules.
- Exact modifier/variant representation after Enatega audit.
- Detailed support SLA/escalation rules.
- Payment, maps/routing, authentication, hosting, backend/database/API technical choices.
- Exact Enatega REUSE/MODIFY/REPLACE/DISCARD classifications.
- White-label deployment/configuration packaging beyond one client/deployment.

## Next Recommended Planning Sequence

1. Record founder policy for the permitted Admin intervention during Vendor non-response and the Buyer-cancellation route after Rider pickup; then re-run the CAN approval gate. This is the exact next canonical task.
2. Resolve COD remittance verification/evidence and cash-control policy before attempting COD catalog approval.
3. Resolve the settlement calculation/payout-control policy before attempting SET catalog approval, and resolve support SLA/escalation, lifecycle, and coordination authority before attempting SUP catalog approval.
4. Perform the formal Enatega audit and pin/classify the exact frontend areas before any `/enatega` product change.
5. Proceed to owned-backend technical architecture only after the relevant product workflows and requirements are authoritative.

## Session Handover Rule

At the end of every meaningful planning or implementation session:

1. Update the canonical document(s) affected.
2. Record newly accepted decisions.
3. Update this file with completed work, unresolved questions, and the next recommended task.
4. Update `docs/MASTER-PLAN.md` if the overall project direction or planning sequence changes.

A new session should begin with `AGENTS.md`, `docs/MASTER-PLAN.md`, `docs/00-START-HERE.md`, this file, `docs/DECISION-LOG.md`, and the documents relevant to its bounded task.
