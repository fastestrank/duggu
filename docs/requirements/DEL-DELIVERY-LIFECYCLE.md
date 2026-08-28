# Duggu — Delivery Lifecycle Requirements

## Status

**Planning status:** Approved requirement catalog derived from accepted product decisions.

This catalog makes the approved delivery lifecycle testable without approving implementation, selecting providers, or defining the detailed requirements of payment, COD reconciliation, settlement, cancellation/refund, support, or other workflows.

## 1. Purpose and Authority

This catalog translates [`docs/workflows/delivery-lifecycle.md`](../workflows/delivery-lifecycle.md) into stable, traceable MVP requirements for the handoff from an accepted order through delivery or a delivery-related terminal outcome.

It is governed by the approved scope in [`docs/02-SCOPE.md`](../02-SCOPE.md), the approved exclusions in [`docs/03-NON-GOALS.md`](../03-NON-GOALS.md), the approved order lifecycle in [`ORD-ORDER-LIFECYCLE.md`](ORD-ORDER-LIFECYCLE.md), and D-013 through D-016, D-019, D-023, D-033, D-034, D-040 through D-042, D-045, D-049, D-052, D-056, and D-059 in [`docs/DECISION-LOG.md`](../DECISION-LOG.md). If a later document conflicts with an accepted decision, the decision log controls.

## 2. Scope Boundary

### In scope

- Duggu-rider assignment after Vendor acceptance, including automatic offers, Operations Admin intervention, assignment/reassignment, and the no-rider terminal route.
- The distinction and permitted relationship between Vendor-declared readiness, Rider assignment, actual pickup, out-for-delivery, delivery proof, delivery completion, and delivery exceptions.
- Delivery-level notifications, privacy boundaries, audit evidence, and handoffs to the owning payment/COD/settlement/support processes.

### Out of scope

- Vendor acceptance or preparation rules, checkout, basket/price/inventory behavior, and the order-level cancellation/refund policy.
- Payment-provider behavior, refund execution, COD remittance/deposit evidence, earnings/settlement calculation or payout, tax/invoice treatment, and support-ticket SLA/routing detail.
- Exact rider-offer algorithm beyond the accepted one-at-a-time, 60-second, three-offer policy; routing, batching, live location/tracking, maps provider, masked calling, and UI/API/data-model design.
- Vendor self-delivery, scheduled delivery, automated penalties, and any multi-tenant SaaS behavior.

## 3. Logical Delivery Model

The following are product-level delivery states, events, and outcomes. Implementation may use different persisted/API names only if it preserves the business meaning, allowed transitions, notifications, and audit trail.

```text
Vendor accepted
→ delivery-assignment eligible
→ offer pending / Rider assigned
→ Picked Up
→ Out for delivery
→ Delivered (customer OTP proof)

Exception / terminal routes:
No Rider secured at T+15 → order cancelled and applicable prepaid refund outcome
Approved delivery exception → recovery/reassignment or Failed
```

Vendor readiness is a separate fulfillment signal. `Ready for Pickup` records Vendor-declared readiness; `Rider assigned` records the delivery assignment result; `Picked Up` records actual Rider collection and is the authoritative physical handover event. Normally readiness precedes pickup. If readiness was not recorded, pickup remains recordable only through an auditable exception path; it must not be blocked, silently inferred, or represented as ordinary readiness. Rider assignment must not imply readiness or pickup.

`Picked Up` must precede `Out for delivery`, and a delivery may be `Delivered` only with the approved customer-OTP proof outcome. The delivery process may terminate while a linked payment/refund, COD, settlement, or support process independently continues to its own terminal state; no such downstream state may reactivate delivery.

## 4. MVP Requirements

All requirements in this catalog are **P0 / MVP** unless an accepted decision changes the scope.

| ID | Requirement | Source | Acceptance criteria |
|---|---|---|---|
| DEL-001 | The system shall use Duggu riders—not Vendor self-delivery—for MVP order delivery, and shall begin the delivery-assignment process only after Vendor acceptance. | D-013, D-014, D-019 | A Vendor cannot complete an order as self-delivery; an unaccepted order has no delivery-assignment process; an accepted order becomes eligible for the Duggu-rider delivery path. |
| DEL-002 | The system shall initiate automatic rider assignment approximately five minutes after Vendor acceptance and record the assignment-handoff time. | D-034, D-045 | With controlled time, the assignment process does not begin before the configured approximate five-minute point; the timeline records the handoff actor/system and time. |
| DEL-003 | The system shall make automatic Rider offers one Rider at a time, expire an unanswered offer after 60 seconds, and stop automatic offers after at most three attempts. | D-033 | A pending offer is not simultaneously exposed to another Rider; each unanswered offer expires at 60 seconds; after the third unsuccessful attempt, no fourth automatic offer is made. |
| DEL-004 | The system shall record Rider acceptance/rejection/timeout and successful Rider assignment as distinct, auditable outcomes. A Rider assignment shall not imply Vendor readiness or actual pickup. | D-033, D-045, D-059 | An accepted offer or Operations Admin assignment produces a `Rider assigned` outcome with actor/system and time; a rejected or expired offer does not produce it; assignment alone does not set `Ready for Pickup` or `Picked Up`. |
| DEL-005 | Operations Admin shall be able to assign, override, or reassign a Rider when operationally required, including after automatic assignment is exhausted and during approved recovery. | D-014, D-052, D-045 | An Operations Admin intervention creates a traceable assignment/override/reassignment event with the responsible Admin; it does not erase prior offer or Rider events. |
| DEL-006 | The system shall record Vendor-declared `Ready for Pickup` separately from actual `Picked Up`. Normally readiness precedes pickup; if it was not recorded, the actual pickup shall remain recordable only through an auditable exception path that preserves the missing-readiness condition and the pickup actor/system and time. | D-045, D-059 | In the normal path, Vendor readiness and Rider pickup appear as distinct events. In the missed-readiness path, an assigned Rider can record actual pickup without a synthetic readiness event; the timeline marks the exception and its actor/system and time. |
| DEL-007 | The assigned Rider shall confirm actual collection from the Vendor before the order is marked `Picked Up`; the system shall allow `Out for delivery` only after that pickup event. | D-013, D-045, D-059 | A Rider without a recorded assignment cannot record pickup; out-for-delivery cannot be recorded before pickup; pickup is retained as the physical-handover event rather than as a readiness inference. |
| DEL-008 | The system shall record delivery progress after pickup and require a customer OTP proof outcome before the order can be marked `Delivered`. | D-041, D-045 | An order can progress to out-for-delivery after pickup; an attempt to mark it delivered without a valid customer-OTP proof outcome is rejected; a delivered event retains its proof result or reference. |
| DEL-009 | The system shall provide the Buyer with delivery progress and material delivery notifications without exposing the Buyer’s or Rider’s personal telephone number for direct calling. | D-042, D-056 | The Buyer can see assignment/delivery progress and receives relevant notifications; no delivery view or notification exposes either party’s personal phone number for direct calling. |
| DEL-010 | If automatic assignment and Operations Admin intervention cannot secure a Rider, the system shall notify Admin, Vendor, and Buyer, then auto-cancel at T+15 minutes after Vendor acceptance and expose the applicable prepaid refund outcome to the owning process. | D-033, D-042, D-049 | With controlled time, the no-rider route remains available for the approved recovery window and, at T+15 after Vendor acceptance, records the terminal order cancellation, required notifications, and applicable prepaid refund handoff without defining refund execution. |
| DEL-011 | For a customer-unavailable delivery, the Rider shall attempt approved contact, wait 15 minutes, and escalate to Duggu Support/Admin rather than independently marking the delivery failed. For COD refusal or customer-unavailable failure, the approved failure route shall preserve the return-to-Vendor-where-practical outcome. | D-040, D-056 | Before escalation, the timeline records the contact/wait path or its controlled test equivalent; the Rider cannot silently fail the delivery; the supervised failure route records the outcome and return-to-Vendor instruction where practical without defining COD reconciliation. |
| DEL-012 | If a Rider cannot continue after pickup, the Rider shall escalate to Admin. The system shall preserve the delivery for Admin-managed recovery or reassignment; the Rider shall not independently abandon or fail the picked-up delivery. | D-052, D-045 | A post-pickup Rider escalation creates an auditable event; the assigned Rider cannot unilaterally close the delivery as failed; an Admin recovery/reassignment, if made, retains the history. |
| DEL-013 | Food loss and comparable post-pickup exceptions shall be handled manually by Duggu Support/Admin. The system shall record the exception and must not impose automated Rider, Vendor, or Buyer penalties in MVP. | D-040, D-045 | A food-loss exception is visible to the responsible operational actors with an audit event; no automatic penalty, deduction, or liability calculation is generated by this delivery requirement. |
| DEL-014 | The system shall retain a chronological delivery audit trail with actor/system attribution for each offer, response/timeout, assignment/override/reassignment, readiness declaration, pickup or missed-readiness exception, delivery progress, OTP outcome, escalation, notification, and terminal delivery result. | D-042, D-045, D-059 | An Admin can inspect the listed delivery events in order and identify the responsible Buyer, Vendor, Rider, Admin, or system. The normal and missed-readiness pickup paths remain distinguishable. |
| DEL-015 | On confirmed delivery, delivery failure, or no-rider cancellation, the system shall publish the corresponding auditable order-level result required by payment/refund, COD, settlement, and support processes without calculating, collecting, refunding, reconciling, or paying within this catalog. | D-015, D-023, D-040, D-045, D-049, D-053 through D-055 | Each delivery outcome exposes a linked, auditable handoff result to its owning process; the delivery catalog does not select a payment provider, execute a refund, record COD remittance evidence, calculate earnings/settlement, or resolve a support ticket. |

## 5. Business Rules and Negative Constraints

1. Delivery is an immediate Duggu-rider fulfillment path after Vendor acceptance. It must not be substituted with Vendor self-delivery or customer-selected scheduling (D-013, D-016, D-019).
2. The automatic assignment sequence is one Rider at a time, 60 seconds per offer, and no more than three automatic offers. Operations Admin retains manual control; the normal automatic-offer window is approximately T+5 to T+8 and the no-rider terminal cutoff is T+15 minutes after Vendor acceptance (D-014, D-033, D-049).
3. Vendor readiness, Rider assignment, and actual pickup are separate facts. Assignment may occur before or after readiness. Readiness normally precedes pickup, but a missed readiness event cannot prevent recording actual pickup through the required auditable exception (D-059).
4. `Out for delivery` requires actual pickup, and `Delivered` requires the customer-OTP proof outcome. A Rider cannot manufacture a delivered outcome by assignment, readiness, or pickup alone (D-041, D-045).
5. A no-rider case ends through the order-level cancellation route at T+15 minutes after Vendor acceptance, not an indefinitely pending delivery. Applicable prepaid-refund execution remains the payment/refund owner’s concern (D-049).
6. Customer-unavailable, COD-refusal, Rider post-pickup inability, and food-loss paths require oversight or manual handling as defined by the accepted decisions. Automated penalties are not an MVP fallback (D-040, D-052).
7. Personal Buyer/Rider numbers must not be exposed for direct calling. Supported contact follows approved app/support channels (D-056).
8. Exact routing, batching, live tracking, maps, OTP delivery mechanism, payment/COD providers, support SLA, schema, APIs, and user-interface designs are not defined by this catalog.

## 6. Traceability and Dependencies

| Requirement group | Depends on / hands off to | Out of scope here |
|---|---|---|
| DEL-001–002 | Accepted order and Vendor acceptance from `ORD-ORDER-LIFECYCLE.md` | Checkout, Vendor acceptance, scheduling rules |
| DEL-003–005 | Rider operations and Admin operations | Assignment scoring/algorithm and UI/API design |
| DEL-006–008 | Vendor readiness, Rider execution, Buyer OTP interaction | Vendor preparation, OTP provider/implementation |
| DEL-009, DEL-014 | Notification and audit capabilities | Channel provider, retained-data implementation, support ticket workflow |
| DEL-010–013 | Order cancellation/refund, support/admin exception handling, COD | Refund execution, ticket SLA, COD reconciliation, penalties |
| DEL-015 | Payment/refund, COD reconciliation, vendor/rider settlement, support | Provider choice, remittance evidence, formulas, payout, case resolution |

## 7. QA Coverage Baseline

QA coverage for this catalog must verify the following delivery-level scenarios. Linked processes are observed only through their delivery handoff outcome; this does not start their own requirement catalogs.

| Coverage area | Required scenarios |
|---|---|
| Assignment entry and timing | An accepted order becomes eligible approximately five minutes after Vendor acceptance; an unaccepted order does not enter assignment; Vendor self-delivery and scheduled delivery are unavailable. |
| Automatic offers | One concurrent offer, 60-second expiry, acceptance/rejection/timeout recording, at most three automatic offers, and escalation to Operations Admin. |
| Manual operations | Admin assignment, override, and reassignment preserve all prior history and do not imply Vendor readiness or Rider pickup. |
| Readiness and pickup | Normal Vendor-declared readiness followed by pickup; assignment before readiness; assignment after readiness; missed readiness with an explicit auditable pickup exception; no synthetic readiness event. |
| Physical delivery progress | Pickup precedes out-for-delivery; delivered status is blocked without customer OTP and succeeds with the required proof result/reference. |
| No-rider route | T+0 Vendor acceptance; automatic assignment about T+5; up to three sequential 60-second offers about T+5 to T+8; Admin recovery through T+15; required Admin/Vendor/Buyer notifications; T+15 auditable order cancellation and observed prepaid-refund handoff without refund mechanics. |
| Delivery exceptions | Customer-unavailable 15-minute contact/wait/escalation path; COD refusal/customer-unavailable supervised failure and return-to-Vendor-where-practical outcome; post-pickup Rider escalation/recovery; manual food-loss handling with no automatic penalties. |
| Privacy, notification, and audit | Material notification recipients and channels follow policy; no direct personal-number exposure; chronology and actor/system attribution exist for all listed delivery events and outcomes. |
| Downstream handoffs | Delivered, failed, and no-rider outcomes remain auditable while linked payment/refund, COD, settlement, or support processes continue independently. |

## 8. Requirement-Catalog Acceptance Gate

This catalog is ready to move from Draft only when every DEL requirement has source traceability, completed business-rule review, documented edge cases, testable acceptance criteria, and defined QA coverage. Implementation-issue linkage occurs later during architecture and implementation planning; it is not a prerequisite for catalog approval. Approval of this catalog does not approve any other workflow requirement catalog or permit implementation before all applicable AGENTS.md preconditions are met.
