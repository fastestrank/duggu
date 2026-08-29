# Duggu — Support Ticket Workflow

## Status

**Planning status:** Approved canonical workflow under D-024, D-043, D-044, and D-068.

## 1. Purpose

Give the Buyer one accountable Duggu support path for order, product/food, delivery, payment/refund, account, and other issues while preserving the authority and independent states of the order, delivery, payment/refund, cancellation, COD, and settlement workflows.

## 2. Intake, Context, and Ownership

- Buyer-facing support is centralized through Duggu; the Buyer is not required to resolve a problem directly with a Vendor or Rider (D-024).
- A Buyer can create a ticket from a specific order or from the account/help area.
- An order-linked ticket automatically carries the order ID, Buyer, Vendor, assigned Rider if any, payment context, delivery status, and applicable cancellation/refund status. The Buyer is not required to re-enter data already known by the system.
- Built-in ticket categories are Order, Payment / Refund, Delivery, Product / Food, Account, and Other. Ticket priority is Normal or Urgent (D-044).
- Support Admin owns and manages customer-facing tickets. Super Admin may intervene across all categories. Other Admin roles, Vendors, and Riders contribute only the information or domain action required for an internal escalation.

## 3. Ticket Lifecycle

```text
Ticket created
→ Open
→ In Progress
→ Waiting on Buyer ───────────────┐
→ Waiting on Vendor/Rider ────────┤→ In Progress
→ Resolved                        │
→ Closed                          │
   └─ valid unresolved issue ─────┘
```

1. A new ticket starts `Open`.
2. When Support claims the ticket and records an initial assessment or action, it moves to `In Progress`.
3. When Buyer information is required, it moves to `Waiting on Buyer`.
4. When Support is waiting for Vendor/Rider information or action, it moves to `Waiting on Vendor/Rider`.
5. When Support reaches and communicates an outcome, it moves to `Resolved`.
6. It moves to `Closed` after the outcome is acknowledged or operationally complete, or after any remaining work is clearly handed off to an independently tracked process.

A `Resolved` or `Closed` ticket may return to `In Progress` when the Buyer raises a valid unresolved issue or Support/Admin determines that the issue was not completed. Reopening retains the original ticket and chronology and records the actor, reason, and timestamp. The same unresolved issue should not be moved into a new ticket unless Support deliberately records why separate handling is required.

## 4. Priority and First-Review SLA

| Priority | Use | First Support review target |
|---|---|---|
| Urgent | Active delivery problem, payment taken with inconsistent order state, active delivery blocked, serious safety or immediate account-security concern, or another active order requiring rapid intervention | Within 10 elapsed minutes; active live-order escalation begins immediately after review |
| Normal | Completed-order complaint, general refund-status inquiry, product feedback, account question, or other non-live request | Within 4 business hours on the configured Support operating calendar |

A first Support review requires an attributable Support Admin or Super Admin to claim/open the case and record an initial assessment or action; an automated acknowledgement alone does not stop the SLA clock. SLA is tracked as `Within target`, `Approaching breach` once 75% of the applicable target has elapsed, and `Breached` at the target if no first review has occurred. The Support business-hours calendar must be configured before launch.

These are operational targets, not resolution promises or customer-compensation guarantees. An SLA breach alerts the managing Admins and remains auditable; it does not automatically create a refund, credit, coupon, wallet balance, or other remedy.

## 5. Escalation and Remedy Authority

| Role | Support-related authority |
|---|---|
| Support Admin | Own tickets, communicate with the Buyer, request information from Vendor/Rider, coordinate investigation, change ticket status, recommend remedies, escalate to Operations or Finance, and resolve/close normal cases |
| Operations Admin | Perform already-authorized operational interventions for active order state, Vendor non-response, Rider assignment/reassignment, delivery recovery/failure, and operational cancellation; must not accept an order for the Vendor |
| Finance Admin | Reconcile payment state, review and execute approved refunds, handle COD/settlement corrections, and retain financial evidence |
| Super Admin | Intervene across all categories and approve exceptional cross-domain action with complete attribution |

Support Admin does not silently modify order, delivery, payment, refund, COD, or settlement records. For an exceptional financial remedy, Support records a recommendation and escalates it. Finance Admin may approve and execute a refund only against the recorded payment and no greater than the captured amount for the affected order. Any additional monetary remedy requires Super Admin approval and a legal or operational justification. No automatic or default customer credit, coupon, wallet bonus, or compensation is introduced.

Every exceptional action records its reason, amount when financial, actor, timestamp, linked order/ticket, and resulting lifecycle or financial state. The owning ORD, DEL, PAY, CAN, COD, or SET rule remains authoritative for the actual domain transition.

## 6. Cross-Workflow Boundaries

| Issue | Support responsibility | Owning domain action |
|---|---|---|
| Order status/acceptance | Explain and escalate | ORD / Operations; Vendor acceptance remains Vendor-only |
| Payment/refund | Show the recorded state and coordinate | PAY/CAN / Finance Admin |
| Delivery/failed delivery | Coordinate Rider and Operations response | DEL / Operations Admin |
| Product/Food unavailable or quality concern | Coordinate Vendor/Admin and record outcome | ORD/CAN and later catalog rules |
| COD or settlement question | Route only relevant evidence and status | COD/SET / Finance Admin |

Ticket status and domain status remain separate. A ticket may be `Resolved` while a refund is `Pending` when Support has completed its part and payment processing continues in PAY. The Buyer-facing history must clearly show that the ticket outcome is resolved while the refund remains pending. Resolving, closing, or reopening a ticket never reactivates a terminal order or delivery and never changes a payment/refund state by implication.

## 7. Audit and Notifications

The ticket retains a permanent chronological history of creation, category, priority, SLA state, status changes, owner/assignment, Buyer responses, Vendor/Rider coordination, internal escalations, exceptional actions, resolution, closure, and reopening. Human actions retain actor, reason, and timestamp; system actions retain their rule trigger. Prior history is never silently overwritten.

Under D-042, notify the Buyer of meaningful events: ticket creation, a public Support response, a request for Buyer information, resolution, closure, and reopening where relevant. Internal coordination notes and confidential commercial/financial data remain hidden from the Buyer. Personal telephone numbers remain protected under D-056. Provider selection is deferred.

## 8. Acceptance Checks

1. A Buyer can create any approved category from an order or account/help area using Normal or Urgent priority; an order ticket receives the complete known context automatically.
2. The six states, waiting transitions, closure, and validity-based reopening preserve one chronological ticket history.
3. Controlled time verifies Urgent first review within 10 elapsed minutes, Normal first review within 4 configured business hours, and `Within target` / `Approaching breach` / `Breached` classification at the documented thresholds.
4. Support, Operations, Finance, and Super Admin permissions enforce the escalation table, including Vendor-only acceptance and Finance/Super Admin financial authority.
5. A ticket can be resolved while a linked refund remains pending, with both statuses visible and neither silently changing the other.
6. Exceptional actions and all meaningful ticket events remain attributable, auditable, privacy-safe, and notification-aware.
