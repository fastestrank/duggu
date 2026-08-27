# Duggu — Order Lifecycle Requirements

## Status

**Planning status:** Draft requirement catalog derived from accepted product decisions.

This is the only requirement catalog being advanced in this pass. It makes the approved order lifecycle testable without approving implementation, selecting providers, or progressing payment, delivery, COD, settlement, support, or other workflow requirements.

## 1. Purpose and Authority

This catalog translates the logical lifecycle in [`docs/workflows/order-lifecycle.md`](../workflows/order-lifecycle.md) into stable, traceable MVP requirements.

It is governed by the approved scope in [`docs/02-SCOPE.md`](../02-SCOPE.md), the approved exclusions in [`docs/03-NON-GOALS.md`](../03-NON-GOALS.md), and D-012, D-015 through D-021, D-030 through D-034, D-040 through D-045, D-049 through D-051, and D-054 through D-057 in [`docs/DECISION-LOG.md`](../DECISION-LOG.md). If a later document conflicts with an accepted decision, the decision log controls.

## 2. Scope Boundary

### In scope

- The immediate, single-store order journey from checkout validation through a terminal outcome.
- Order state progression, vendor response, cancellation routes, item-level out-of-stock treatment, lifecycle notifications, and audit traceability.
- The order-level handoffs to payment, delivery, COD, settlement, and support.

### Out of scope

- Payment-provider behavior, refund execution mechanics, and GST/invoice rules.
- Rider offer mechanics, routing, delivery-exception recovery, COD remittance evidence, settlement calculation, or ticket SLA.
- Exact data schema, API names, event infrastructure, and user-interface design.
- Scheduled orders, multi-store checkout, substitution workflows, exact grocery quantities, vendor self-delivery, ratings, coupons, and other non-goals.

## 3. Logical State Model

The following are product-level states and outcomes. Implementation may use different persisted/API names only if it preserves the business meaning, allowed transitions, notifications, and audit trail.

```text
Checkout validated
→ Placed / awaiting vendor response
→ Accepted / vendor fulfillment
→ Delivery-assignment handoff
→ Picked up
→ Out for delivery
→ Delivered

Terminal outcomes: Rejected | Cancelled | Failed
Item-level outcome: Unavailable item cancelled/refunded; eligible remainder continues
```

An order must not progress to a non-terminal state after it reaches Rejected, Cancelled, Failed, or Delivered. An item-level cancellation must not cancel the remaining order unless another approved lifecycle rule requires the whole order to end.

## 4. MVP Requirements

All requirements in this catalog are **P0 / MVP** unless an accepted decision changes the scope.

| ID | Requirement | Source | Acceptance criteria |
|---|---|---|---|
| ORD-001 | The system shall allow only an immediate/on-demand, single-store order to proceed from checkout after the Buyer has a serviceable delivery context, the store is open, item availability is validated, and configured price/fee/minimum-order checks pass. | D-012, D-016, D-017, D-030, D-031 | A cart with items from two stores cannot produce one order; a scheduled-order selection is unavailable; checkout identifies an unmet precondition before order creation. |
| ORD-002 | The system shall record the selected payment basis at checkout: online/prepaid is charged at checkout, or COD is selected for collection on successful delivery. | D-015, D-020 | A prepaid order records the checkout charge basis; a COD order records COD; neither path requires a payment-provider choice in this catalog. |
| ORD-003 | After a valid checkout path, the system shall create an order awaiting Vendor response and record the order, customer/store context, payment/COD basis, pricing outcome, initiating actor/system, and creation time in the audit timeline. | D-019, D-020, D-045 | A newly placed order is visible to the Buyer and Vendor with an auditable creation event and has no implied auto-acceptance. |
| ORD-004 | The Vendor shall explicitly accept or reject every new order before vendor fulfillment progresses. | D-019 | An order cannot move into vendor fulfillment without a Vendor acceptance event; a Vendor rejection ends the order and exposes the applicable payment consequence to the payment lifecycle. |
| ORD-005 | If a Vendor has not accepted or rejected an order within 10 minutes, the system shall alert Admin. If no resolution is recorded during the following 10 minutes, the system shall auto-cancel the order and initiate the applicable prepaid refund outcome. | D-032 | Test time may be controlled. At 10 minutes, an Admin alert exists; at 20 minutes with no resolution, the order is cancelled, a prepaid refund outcome is recorded, and relevant actors are notified. |
| ORD-006 | On Vendor acceptance, the system shall record the accepted state, enable Vendor fulfillment/ready progression, and preserve the accepted time as the basis for the delivery-assignment handoff. | D-019, D-034, D-045 | Acceptance creates a traceable event, enables fulfillment progression, and does not immediately change the order to picked up or delivered. |
| ORD-007 | If a grocery item becomes unavailable after order placement, the system shall cancel only that unavailable item, initiate the corresponding prepaid refund outcome where applicable, and continue eligible remaining items without a substitution workflow. | D-017, D-018 | An unavailable item has a distinct item-level cancellation/audit result; remaining available items retain the order; the Buyer is not offered a substitution-selection flow. |
| ORD-008 | The system shall hand an accepted order into delivery assignment approximately five minutes after Vendor acceptance. Order lifecycle behavior shall expose the assignment handoff and subsequent result without specifying rider-offer mechanics in this catalog. | D-014, D-033, D-034 | The order audit records the handoff at the configured approximate five-minute point; Rider/Operations assignment detail remains owned by the delivery lifecycle. |
| ORD-009 | The system shall reflect the approved delivery milestones—rider assigned, picked up, out for delivery, delivered, failed, or cancelled—on the order timeline when supplied by the delivery lifecycle. A delivery is complete only with the approved customer-OTP proof outcome. | D-040, D-041, D-045 | The Buyer and Admin can distinguish each material delivery outcome in the order history; a delivered outcome includes the required delivery-proof result or reference. |
| ORD-010 | The Buyer shall be able to cancel freely until Vendor acceptance. For a prepaid order, the system shall initiate the applicable refund outcome and end the order. | D-021 | A Buyer cancellation before acceptance ends the order, does not require Vendor approval, records the actor/time/reason where captured, and records the applicable prepaid refund outcome. |
| ORD-011 | After Vendor acceptance, a Buyer cancellation request shall receive no refund by default. The system shall retain the request/outcome and allow only the approved support/admin exception path to intervene. | D-021, D-050 | The default post-acceptance cancellation result does not create an automatic refund; the timeline makes clear that any exception was an accountable support/admin action. |
| ORD-012 | If a Vendor cancels an accepted order, the system shall require a cancellation reason, end the order, and initiate a full automatic prepaid refund outcome. | D-051 | An accepted-order Vendor cancellation cannot complete without a recorded reason; a prepaid order has a full refund outcome; no automated Vendor penalty is inferred. |
| ORD-013 | If automated rider assignment and Admin intervention cannot secure a rider, the order shall not remain active indefinitely. The system shall notify Admin, Vendor, and Buyer, then auto-cancel at the configured no-rider timeout and initiate the applicable prepaid refund outcome. | D-033, D-049 | A no-rider case exposes the configured timeout without hard-coding an unapproved value; on expiry, the terminal outcome, notifications, and prepaid refund outcome are all auditable. |
| ORD-014 | A failed delivery outcome shall be represented on the order timeline only through the approved delivery-exception workflow, with the responsible actor/system, reason/outcome, and any support/admin intervention retained. | D-040, D-045, D-052 | An order cannot be silently marked failed; the audit timeline identifies the failure path and responsible actor/system. This requirement does not define delivery-recovery mechanics. |
| ORD-015 | The system shall notify the relevant Buyer, Vendor, Rider, and/or Admin for each material order lifecycle event, using the approved channel policy and avoiding direct exposure of Buyer/Rider personal phone numbers. | D-024, D-042, D-056 | Placement, response, timeout, acceptance, assignment result, terminal outcome, and applicable refund outcome have defined intended recipients; notification records do not reveal personal phone numbers between Buyer and Rider. |
| ORD-016 | The system shall retain a chronological, permanently retained audit timeline for each order, including material order, payment/COD, refund, delivery, and Admin events, with actor/system attribution. | D-045 | An Admin can inspect each required lifecycle event in chronological order and identify whether Buyer, Vendor, Rider, Admin, or the system performed it. |
| ORD-017 | On a confirmed delivered outcome, the order shall expose the completion event required by the settlement lifecycle without calculating vendor/rider settlement or COD reconciliation inside the order lifecycle. | D-023, D-054, D-055 | A completed delivery has an auditable completion event available to the relevant downstream calculation; no payout, COD offset, or settlement formula is implemented by this requirement. |

## 5. Business Rules and Negative Constraints

1. One order belongs to one store; the system must not merge checkout, vendor acceptance, payment, fulfillment, delivery, or settlement behavior across stores (D-012).
2. Customer-selected scheduling, multi-store checkout, substitution selection, and exact-stock reservation are not alternate paths in this lifecycle (D-012, D-016 through D-018).
3. Vendor acceptance is mandatory. Auto-accept is not a fallback (D-019).
4. A 10-minute Vendor alert and a further 10-minute unresolved auto-cancel are fixed MVP policy; the no-rider timeout is configurable and deliberately not fixed here (D-032, D-049).
5. Customer cancellation changes at Vendor acceptance: before acceptance, it is refundable as applicable; after acceptance, it has no refund by default (D-021, D-050).
6. Vendor cancellation of an accepted prepaid order has a full automatic refund outcome. Automated penalty logic is not part of this catalog (D-051).
7. Customer delivery fee, Rider earnings, COD liability, Vendor settlement, and Rider settlement are distinct concerns. This catalog only creates the lifecycle events required by their owning workflows (D-039, D-053 through D-055).
8. Exact database state names, API contracts, providers, tax/invoice treatment, detailed service boundaries, and delivery/COD/support mechanics remain outside this catalog.

## 6. Traceability and Dependencies

| Requirement group | Depends on / hands off to | Out of scope here |
|---|---|---|
| ORD-001–003 | Identity, serviceability, catalog/cart, checkout, payment | Auth provider, map provider, UI/API design |
| ORD-004–008 | Vendor operations and delivery lifecycle | Vendor screen behavior, rider-offer algorithm, routing |
| ORD-007 | Catalog/inventory and payment lifecycle | Exact inventory or substitution rules |
| ORD-009, ORD-013–014 | Delivery lifecycle | Failure recovery, OTP implementation, no-rider timeout value |
| ORD-010–012 | Cancellation/refund and payment lifecycle | Refund-provider execution, support policy detail |
| ORD-015–016 | Notifications, support, audit/observability | Channel provider, ticket SLA, storage design |
| ORD-017 | COD and settlements workflows | COD evidence, formula/ledger/tax/payout detail |

## 7. Requirement-Catalog Acceptance Gate

This catalog is ready to move from Draft only when each ORD requirement has a linked implementation issue, QA case, and evidence of review against its cited decision(s). Approval of this catalog does not approve any other workflow requirement catalog or permit implementation before all applicable AGENTS.md preconditions are met.
