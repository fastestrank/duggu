# Duggu — Vendor Product-Area Specification

## Status

**Planning status:** Draft for workflow and requirements validation.

This specification defines the Vendor surface inside the approved MVP. It does not authorize self-service onboarding, self-delivery, or catalog governance beyond the decision log.

## 1. Objective

Enable a curated independent restaurant or basic grocery vendor to receive, accept, fulfill, and hand off Duggu orders reliably while admin retains necessary launch controls.

## 2. Vendor Capabilities

### Onboarding and store availability

- Admin manually creates, verifies, activates, and manages vendor accounts for the Hisar launch (D-025).
- The vendor controls its store's open/closed status manually in the app (D-035).
- Duggu's operating policy is to close/stop accepting approximately 15 minutes before actual closing time; this is an operating expectation, not automated schedule logic.

### Catalog responsibility

- Admin creates the initial catalog/menu, new items/products, and product images (D-036).
- The vendor can maintain approved fields, notably item availability and permitted price changes.
- Direct vendor price changes are limited to ±10% of the current approved price, and must be auditable. A larger change requires admin action/approval (D-037).
- Grocery uses availability-only inventory. The Vendor marks items available/unavailable; precise stock, replenishment, supplier, and warehouse workflows are not MVP (D-017).

### Order fulfillment

- Receive every new order and accept or reject it. Vendor acceptance is required; auto-accept is not an MVP requirement (D-019).
- Progress accepted orders through the vendor fulfillment/ready handoff required by the order and delivery workflows.
- Report a post-order unavailable grocery item. The item is cancelled and its prepaid amount refunded where applicable; remaining items continue. No substitution workflow is implied (D-018).
- Coordinate exceptions with Duggu support/admin. An accepted-order vendor cancellation requires a recorded reason and full automatic prepaid refund (D-051).

### Time-bound escalation

If the Vendor has neither accepted nor rejected after 10 minutes, admin is alerted. If the following 10 minutes pass without resolution, the order auto-cancels and a prepaid order is refunded (D-032).

## 3. Vendor Boundaries

| Vendor is responsible for | Vendor does not control in MVP |
|---|---|
| Store open/closed status, timely accept/reject decision, fulfillment readiness, availability updates, price changes within the approved band, clear exception reporting | Account activation, initial catalog/product/image creation, larger price changes, rider selection, customer refunds contrary to policy, settlement payout, self-delivery, or platform support ownership |

## 4. Cross-Platform Dependencies

| Vendor activity | Canonical dependency |
|---|---|
| Accept/reject/ready and unavailable item | `../../workflows/order-lifecycle.md` |
| Rider handoff and delivery exception | `../../workflows/delivery-lifecycle.md` |
| Accepted-order cancellation/refund impact | `../../workflows/cancellation-refund.md` and `../../workflows/payment-lifecycle.md` |
| Weekly commercial settlement | `../../workflows/settlements.md` |
| Customer issue routed through Duggu | `../../workflows/support-tickets.md` |

## 5. Vendor Acceptance Outcomes

The MVP requirements must demonstrate that an activated vendor can:

1. open/close the store manually;
2. receive, accept, reject, and hand off an order;
3. trigger the required no-response escalation/auto-cancel path;
4. change availability and adjust a price within the permitted range with audit history;
5. report an unavailable grocery item while the remaining order continues;
6. see relevant operational notifications; and
7. see settlement status without performing payout.

## 6. Explicit Exclusions

Vendor self-service registration, vendor self-delivery, exact inventory, catalog/product/image creation, complex staff permissions, automated penalties, advanced POS/ERP integrations, and scheduled ordering are outside MVP unless later approved.
