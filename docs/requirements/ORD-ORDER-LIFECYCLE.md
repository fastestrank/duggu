# Duggu — Order Lifecycle Requirements

## Status

**Planning status:** Approved requirement catalog derived from accepted product decisions.

This catalog makes the approved order lifecycle testable without approving implementation, selecting providers, or defining the detailed requirements of payment, delivery, COD, settlement, support, or other workflows.

## 1. Purpose and Authority

This catalog translates the logical lifecycle in [`docs/workflows/order-lifecycle.md`](../workflows/order-lifecycle.md) into stable, traceable MVP requirements.

It is governed by the approved scope in [`docs/02-SCOPE.md`](../02-SCOPE.md), the approved exclusions in [`docs/03-NON-GOALS.md`](../03-NON-GOALS.md), and D-012, D-015 through D-021, D-023, D-024, D-030 through D-034, D-039 through D-045, D-049 through D-059, D-060 through D-064, and D-068 in [`docs/DECISION-LOG.md`](../DECISION-LOG.md). If a later document conflicts with an accepted decision, the decision log controls.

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
→ Accepted
→ Vendor preparation
→ Ready for Pickup
→ Picked Up
→ Out for delivery
→ Delivered

Terminal outcomes: Rejected | Cancelled | Failed
Item-level outcome: Unavailable item cancelled/refunded; eligible remainder continues
```

After Vendor acceptance, Vendor preparation/readiness and Rider assignment are distinct tracks. Delivery assignment begins from the accepted order at the approved approximate time; `Rider assigned` must not imply `Ready for Pickup` or `Picked Up`. `Ready for Pickup` records Vendor-declared readiness, while `Picked Up` records actual Rider collection. Normally readiness precedes pickup, but pickup is the authoritative physical handover event and must remain recordable through an auditable exception path if readiness was not previously recorded. Readiness and Rider assignment may occur in either order.

An order must not progress to a non-terminal fulfillment state after it reaches Rejected, Cancelled, Failed, or Delivered. An item-level cancellation must not cancel the remaining order unless another approved lifecycle rule requires the whole order to end. A terminal fulfillment outcome does not force payment/refund or support sub-processes to be terminal at the same time: each retains its own pending and terminal outcomes without reactivating fulfillment.

## 4. MVP Requirements

All requirements in this catalog are **P0 / MVP** unless an accepted decision changes the scope.

| ID | Requirement | Source | Acceptance criteria |
|---|---|---|---|
| ORD-001 | The system shall allow only an immediate/on-demand, single-store order to proceed from checkout after the Buyer has a serviceable delivery context, the store is open, item availability is validated, and configured price/fee/minimum-order checks pass. | D-012, D-016, D-017, D-030, D-031 | A cart with items from two stores cannot produce one order; a scheduled-order selection is unavailable; checkout identifies an unmet precondition before order creation. |
| ORD-002 | The system shall record the selected payment basis at checkout: online/prepaid is charged at checkout, or COD is selected for collection on successful delivery. | D-015, D-020 | A prepaid order records the checkout charge basis; a COD order records COD; neither path requires a payment-provider choice in this catalog. |
| ORD-003 | After a valid checkout path, the system shall create an order awaiting Vendor response and record the order, customer/store context, payment/COD basis, pricing outcome, initiating actor/system, and creation time in the audit timeline. | D-019, D-020, D-045 | A newly placed order is visible to the Buyer and Vendor with an auditable creation event and has no implied auto-acceptance. |
| ORD-004 | The Vendor shall explicitly accept or reject every new order before vendor fulfillment progresses. | D-019 | An order cannot move into vendor fulfillment without a Vendor acceptance event; a Vendor rejection ends the order and exposes the applicable payment consequence to the payment lifecycle. |
| ORD-005 | If a Vendor has not accepted or rejected an order within 10 minutes, the system shall alert Admin. If no resolution is recorded during the following 10 minutes, the system shall auto-cancel the order and initiate the applicable prepaid refund outcome. | D-032 | Test time may be controlled. At 10 minutes, an Admin alert exists; at 20 minutes with no resolution, the order is cancelled, a prepaid refund outcome is recorded, and relevant actors are notified. |
| ORD-006 | On Vendor acceptance, the system shall record the accepted state, enable distinct Vendor preparation and `Ready for Pickup` progression, and preserve the accepted time as the basis for the delivery-assignment handoff. | D-019, D-034, D-045 | Acceptance creates a traceable event and enables Vendor preparation; `Ready for Pickup` is separately recorded and acceptance does not immediately mark the order ready, picked up, or delivered. |
| ORD-007 | If a grocery item becomes unavailable after order placement, the system shall cancel that unavailable item, initiate the corresponding prepaid refund outcome where applicable, and continue eligible remaining items without a substitution workflow. If no fulfillable items remain, it shall cancel the entire order and initiate a full prepaid refund outcome where applicable. | D-017, D-018, D-058 | An unavailable item has a distinct item-level cancellation/audit result; remaining available items retain the order; the Buyer is not offered a substitution-selection flow. When no fulfillable item remains, the order is terminally cancelled and the full applicable prepaid amount has a refund outcome. |
| ORD-008 | The system shall hand an accepted order into delivery assignment approximately five minutes after Vendor acceptance. Order lifecycle behavior shall expose the assignment handoff and `Rider assigned` result without specifying rider-offer mechanics in this catalog. | D-014, D-033, D-034 | The order audit records the handoff at the configured approximate five-minute point. `Rider assigned` is distinct from Vendor readiness and does not mark the order `Ready for Pickup` or `Picked Up`; Rider/Operations assignment detail remains owned by the delivery lifecycle. |
| ORD-009 | The system shall reflect distinct fulfillment and delivery milestones—Vendor preparation, `Ready for Pickup`, `Rider assigned`, `Picked Up`, out for delivery, delivered, failed, or cancelled—on the order timeline when supplied by the relevant owner. A delivery is complete only with the approved customer-OTP proof outcome. | D-040, D-041, D-045, D-059 | The Buyer and Admin can distinguish readiness, assignment, and actual pickup in the order history. A pickup recorded without earlier Vendor-declared readiness is explicitly auditable as an exception rather than blocked or silently inferred. A delivered outcome includes the required delivery-proof result or reference. |
| ORD-010 | The Buyer shall be able to cancel freely until Vendor acceptance. For a prepaid order, the system shall initiate the applicable refund outcome and end the order. | D-021 | A Buyer cancellation before acceptance ends the order, does not require Vendor approval, records the actor/time/reason where captured, and records the applicable prepaid refund outcome. |
| ORD-011 | After Vendor acceptance and before Rider pickup, the Buyer may directly cancel the order under the accepted MVP policy; the order shall terminate as `Cancelled` and receive no refund by default. Once the order reaches `Picked Up` or `Out for delivery`, direct in-app self-service cancellation is disabled and cancellation must be requested through Duggu Support; a post-pickup cancellation managed by Support receives no refund by default and follows supervised exception handling with return to Vendor where practical. | D-021, D-040, D-050, D-064 | A Buyer can directly complete a post-acceptance pre-pickup cancellation; the fulfillment state becomes `Cancelled` without an automatic refund; post-pickup cancellation routes via Support with return-to-Vendor-where-practical instructions; the timeline makes clear that any exceptional Support/Admin intervention was accountable. |
| ORD-012 | If a Vendor cancels an accepted order, the system shall require a cancellation reason, end the order, and initiate a full automatic prepaid refund outcome. | D-051 | An accepted-order Vendor cancellation cannot complete without a recorded reason; a prepaid order has a full refund outcome; no automated Vendor penalty is inferred. |
| ORD-013 | If automated rider assignment and Admin intervention cannot secure a Rider, the order shall not remain active indefinitely. The system shall notify Admin, Vendor, and Buyer, then auto-cancel at T+15 minutes after Vendor acceptance and initiate the applicable prepaid refund outcome. | D-033, D-049 | With controlled time, a no-rider order remains active through the approved recovery window and, at T+15 after Vendor acceptance, records the terminal cancellation, required notifications, and prepaid refund outcome. |
| ORD-014 | A failed delivery outcome shall be represented on the order timeline only through the approved delivery-exception workflow, with the responsible actor/system, reason/outcome, and any support/admin intervention retained. | D-040, D-045, D-052 | An order cannot be silently marked failed; the audit timeline identifies the failure path and responsible actor/system. This requirement does not define delivery-recovery mechanics. |
| ORD-015 | The system shall notify the relevant Buyer, Vendor, Rider, and/or Admin for each material order lifecycle event, using the approved channel policy and avoiding direct exposure of Buyer/Rider personal phone numbers. | D-024, D-042, D-056 | Placement, response, timeout, acceptance, assignment result, terminal outcome, and applicable refund outcome have defined intended recipients; notification records do not reveal personal phone numbers between Buyer and Rider. |
| ORD-016 | The system shall retain a chronological, permanently retained audit timeline for each order, including material order, payment/COD, refund, delivery, and Admin events, with actor/system attribution. | D-045 | An Admin can inspect each required lifecycle event in chronological order and identify whether Buyer, Vendor, Rider, Admin, or the system performed it. |
| ORD-017 | On a confirmed delivered outcome, the order shall expose the completion event required by the settlement lifecycle without calculating vendor/rider settlement or COD reconciliation inside the order lifecycle. | D-023, D-054, D-055 | A completed delivery has an auditable completion event available to the relevant downstream calculation; no payout, COD offset, or settlement formula is implemented by this requirement. |
| ORD-018 | The system shall treat fulfillment, payment/refund, and support as related but independently terminal sub-processes. A terminal fulfillment outcome shall not be reopened because its prepaid refund is pending/completed or its support case remains open. | D-020, D-021, D-024, D-045, D-050, D-051, D-058 | A terminally cancelled prepaid order can show a pending or completed refund outcome and an open or resolved support record while its fulfillment state remains `Cancelled`; the audit timeline links the outcomes without reactivating fulfillment. |

## 5. Business Rules and Negative Constraints

1. One order belongs to one store; the system must not merge checkout, vendor acceptance, payment, fulfillment, delivery, or settlement behavior across stores (D-012).
2. Customer-selected scheduling, multi-store checkout, substitution selection, and exact-stock reservation are not alternate paths in this lifecycle (D-012, D-016 through D-018).
3. Vendor acceptance is mandatory. Auto-accept is not a fallback (D-019).
4. A 10-minute Vendor alert and a further 10-minute unresolved auto-cancel are fixed MVP policy; if no Rider is secured, the no-rider route auto-cancels at T+15 minutes after Vendor acceptance (D-032, D-049).
5. Customer cancellation changes at Vendor acceptance: before acceptance, it is refundable as applicable; after acceptance and before pickup, it has no refund by default; post-pickup direct in-app cancellation is disabled and requires Support contact with zero refund by default and return to Vendor where practical (D-021, D-040, D-050, D-064).
6. Where post-order item unavailability leaves no fulfillable item, the entire order is cancelled and the applicable prepaid amount receives a full refund outcome (D-058).
7. Vendor cancellation of an accepted prepaid order has a full automatic refund outcome. Automated penalty logic is not part of this catalog (D-051).
8. Customer delivery fee, Rider earnings, COD liability, Vendor settlement, and Rider settlement are distinct concerns. This catalog only creates the lifecycle events required by their owning workflows (D-039, D-053 through D-055).
9. `Ready for Pickup` is Vendor-declared readiness, not an inferred state. It normally precedes `Picked Up`; however, an actual pickup with no earlier readiness record is permitted only through an auditable exception path and must not be represented as a normal readiness event (D-059).
10. Exact database state names, API contracts, providers, tax/invoice treatment, detailed service boundaries, and delivery/COD/support mechanics remain outside this catalog.

## 6. Traceability and Dependencies

| Requirement group | Depends on / hands off to | Out of scope here |
|---|---|---|
| ORD-001–003 | Identity, serviceability, catalog/cart, checkout, payment | Auth provider, map provider, UI/API design |
| ORD-004–009 | Vendor operations and delivery lifecycle | Vendor screen behavior, rider-offer algorithm, routing |
| ORD-007 | Catalog/inventory and payment lifecycle | Exact inventory or substitution rules |
| ORD-009, ORD-013–014 | Delivery lifecycle | Failure recovery, OTP implementation, assignment implementation |
| ORD-010–012 | Cancellation/refund and payment lifecycle | Refund-provider execution, support policy detail |
| ORD-015–016, ORD-018 | Notifications, support, audit/observability | Channel provider, ticket SLA, storage design |
| ORD-017 | COD and settlements workflows | COD evidence, formula/ledger/tax/payout detail |

## 7. QA Coverage Baseline

QA coverage for this catalog must verify the following order-level scenarios. The listed downstream systems are observed only through their order-level outcome; this does not start their own requirement catalogs.

| Coverage area | Required scenarios |
|---|---|
| Checkout and creation | Valid immediate single-store COD/prepaid order; rejection before order creation for multi-store, scheduled, unavailable, closed, non-serviceable, or failed configured checkout conditions. |
| Vendor response | Vendor acceptance, rejection, 10-minute Admin alert, and 20-minute unresolved terminal cancellation/refund outcome. |
| Fulfillment-state separation | Vendor preparation, `Ready for Pickup`, `Rider assigned`, and `Picked Up` are individually visible and auditable; Rider assignment alone cannot mark readiness or pickup; normal readiness-before-pickup and the auditable missing-readiness pickup exception are both covered. |
| Post-order availability | One unavailable item with a continuing remainder; zero fulfillable items with whole-order cancellation and full applicable prepaid refund outcome; no substitution-selection path. |
| Cancellation | Buyer direct cancellation before acceptance; Buyer direct cancellation after acceptance (pre-pickup) with no refund by default; post-pickup Support-routed cancellation with no refund by default and return-to-Vendor instruction; Vendor accepted-order cancellation with reason and full prepaid refund outcome. |
| Delivery handoff and terminal outcomes | Assignment handoff timing, no-rider auto-cancel at T+15 minutes after Vendor acceptance, delivered proof outcome, and failed-delivery audit outcome. |
| Independent sub-process terminality | A terminal order with pending/completed refund and/or open/resolved support record remains terminal in fulfillment while every linked outcome is auditable. |
| Notifications and audit | Required recipient coverage and chronological actor/system attribution for material order, payment/COD, refund, delivery, and Admin events. |

## 8. Requirement-Catalog Acceptance Gate

This catalog is ready to move from Draft only when every ORD requirement has source traceability, completed business-rule review, documented edge cases, testable acceptance criteria, and defined QA coverage. Implementation-issue linkage occurs later during architecture and implementation planning; it is not a prerequisite for catalog approval. Approval of this catalog does not approve any other workflow requirement catalog or permit implementation before all applicable AGENTS.md preconditions are met.
