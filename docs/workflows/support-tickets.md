# Duggu — Support Ticket Workflow

## Status

**Planning status:** Draft canonical workflow. It operationalizes D-024 and D-044; detailed SLA/escalation timing remains open.

## 1. Purpose

Give the Buyer one accountable Duggu support path for order, product/food, delivery, payment/refund, account, and other issues, while enabling internal coordination with Vendors and Riders.

## 2. Intake and Ownership

- Buyer-facing support is centralized through Duggu; the Buyer is not required to resolve a problem directly with Vendor or Rider (D-024).
- Built-in ticket categories are: Order, Payment / Refund, Delivery, Product / Food, Account, and Other (D-044).
- Ticket priority is Normal or Urgent (D-044).
- Support Admin and Super Admin manage tickets in MVP. Operations, Catalog, or Finance Admin may supply internal operational information according to the issue type.

## 3. Workflow

```text
Buyer issue or operational escalation
→ ticket created and linked to relevant order/account where applicable
→ owned by Support Admin or Super Admin
→ internal investigation/co-ordination with responsible team, Vendor, or Rider
→ resolution communicated to Buyer
→ ticket outcome retained with linked audit history
```

Detailed states, SLA targets, escalation timing, attachments, and communication-provider mechanics are deferred to the support requirements specification (D-056). They must not be invented as launch policy here.

## 4. Handling Boundaries

| Issue | Support workflow responsibility | Owning operational rule |
|---|---|---|
| Order status/acceptance | Explain and coordinate escalation | Order lifecycle |
| Payment/refund | Surface payment result and coordinate fallback | Payment and cancellation/refund workflows |
| Delivery/failed delivery | Coordinate Rider/Operations intervention | Delivery lifecycle |
| Product/Food unavailable or quality concern | Coordinate Vendor/Admin | Order lifecycle and catalog rules |
| COD / settlement question | Route to Finance/Admin without exposing unrelated data | COD/settlement workflows |

Support does not override an approved refund or cancellation rule silently. Any exceptional intervention must be attributable in the order/ticket audit context.

## 5. Audit and Notifications

Tickets must retain their category, priority, relevant linked order/account, responsible support owner, material resolution/outcome, and related admin actions. Use approved notification channels under D-042. Customer and Rider personal numbers remain protected under D-056.

## 6. Acceptance Checks

1. A Buyer can create each approved ticket category with Normal or Urgent priority.
2. Support Admin/Super Admin can own, investigate, coordinate, and record an outcome for a ticket.
3. A ticket can link to its relevant order/refund/delivery context without exposing unnecessary financial or personal data.
4. A ticket-driven exceptional action is auditable rather than silently changing lifecycle history.
