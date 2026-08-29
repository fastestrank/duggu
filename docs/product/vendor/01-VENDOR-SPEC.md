# Duggu — Vendor Product-Area Specification

## Status

**Planning status:** Approved canonical product-area specification aligned with canonical requirement catalogs `docs/requirements/CAT-CATALOG-DISCOVERY.md`, `docs/requirements/ORD-ORDER-LIFECYCLE.md`, `docs/requirements/DEL-DELIVERY-LIFECYCLE.md`, `docs/requirements/SET-SETTLEMENTS.md`, `docs/requirements/SUP-SUPPORT-TICKETS.md`, `docs/requirements/AUTH-AUTHENTICATION.md`, `docs/requirements/CAN-CANCELLATION-REFUND.md`, and `docs/requirements/PAY-PAYMENT-LIFECYCLE.md`. Verified in `docs/audits/P0-ACTOR-REQUIREMENT-COVERAGE.md`.

This specification defines the Vendor surface inside the approved MVP. It does not authorize self-service onboarding, self-delivery, or catalog governance beyond the decision log.

---

## 1. Objective

Enable a curated independent restaurant or basic grocery vendor to receive, accept, fulfill, and hand off Duggu orders reliably while admin retains necessary launch controls.

---

## 2. Vendor Capabilities

### Onboarding and store availability

- Admin manually creates, verifies, activates, and manages vendor accounts for the Hisar launch (`AUTH-005`, `AUTH-010`, D-025).
- The vendor controls its store's open/closed status manually in the app (`CAT-002`, `CAT-004`, D-035).
- Duggu's operating policy is to close/stop accepting approximately 15 minutes before actual closing time; this is an operating expectation, not automated schedule logic (`CAT-015`, D-035).
- Vendor user authentication uses 10-digit mobile phone + SMS OTP (`AUTH-001` through `AUTH-006`, `AUTH-014`).
- Customer and Rider personal phone numbers are strictly shielded from the Vendor (`AUTH-011`, `SUP-006`, D-056).

### Catalog responsibility

- Admin creates the initial catalog/menu, new items/products, and product images (`CAT-003`, `CAT-006`, `CAT-008`, D-036).
- The vendor can maintain approved fields, notably item availability and permitted price changes (`CAT-004`, `CAT-009`).
- Direct vendor price changes are limited to ±10% of the current approved price, and must be auditable. A larger change requires admin action/approval (`CAT-004`, `CAT-005`, `CAT-014`, D-037).
- Grocery uses availability-only inventory. The Vendor marks items available/unavailable; precise stock, replenishment, supplier, and warehouse workflows are not MVP (`CAT-008`, D-017).
- Restaurant menus support basic modifiers (single-select size variant + single-level optional add-ons) (`CAT-007`, D-038).

### Order fulfillment

- Receive every new order with loud audio ringing and persistent notification card (`ORD-003`, `ORD-015`, D-019).
- Accept or reject each incoming order. Vendor acceptance is required; auto-accept is not an MVP requirement (`ORD-004`, `ORD-006`, D-019).
- Order rejection requires a mandatory reason and triggers a full automatic prepaid refund (`ORD-006`, `CAN-004`, `PAY-011`, D-062).
- Progress accepted orders through kitchen preparation to `Ready for Pickup` (`ORD-008`, `DEL-006`, D-059). Missed readiness declaration does not block physical rider pickup (`DEL-006`).
- Report a post-order unavailable grocery item. The item is cancelled and its prepaid amount refunded where applicable; remaining items continue. No substitution workflow is implied (`ORD-007`, `CAN-006`, `PAY-012`, D-018). If zero items remain, the entire order auto-cancels with a full refund (`ORD-007`, `CAN-006`, D-058).
- Coordinate exceptions with Duggu support/admin. An accepted-order vendor cancellation requires a recorded reason and full automatic prepaid refund (`ORD-012`, `CAN-007`, `PAY-013`, D-051).
- Complete physical handover to assigned Duggu rider (`DEL-007`, D-059).

### Time-bound escalation

If the Vendor has neither accepted nor rejected after 10 minutes, admin is alerted (`ORD-005`, D-032). If the following 10 minutes pass without resolution (T+20), the order auto-cancels and a prepaid order is refunded (`ORD-005`, `CAN-005`, `PAY-011`, D-032).

### Commercials, Settlements & Support

- Vendor receives gross sales minus 1% platform commission (`SET-002`, D-022).
- Vendor views weekly settlement statements (Monday 00:00:00 to Sunday 23:59:59 IST) (`SET-001`, `SET-002`). Payouts are executed manually by Finance Admin with bank UTR evidence (`SET-004`, `SET-005`, D-054).
- Vendor coordinates operational or dispute issues through centralized support tickets (`SUP-001..006`, `SET-006`, D-024, D-068).

---

## 3. Vendor Boundaries

| Vendor is responsible for | Vendor does not control in MVP |
|---|---|
| Store open/closed status, timely accept/reject decision, fulfillment readiness, availability updates, price changes within the approved ±10% band, clear exception reporting | Account activation, initial catalog/product/image creation, larger price changes (>±10%), rider selection, customer refunds contrary to policy, direct settlement payout execution, self-delivery, or platform support ownership |

---

## 4. Cross-Platform Dependencies

| Vendor activity | Canonical dependency |
|---|---|
| Onboarding, authentication, and phone privacy | `../../requirements/AUTH-AUTHENTICATION.md` |
| Store open/close, availability toggles, and ±10% price guard | `../../requirements/CAT-CATALOG-DISCOVERY.md` |
| Accept/reject/ready and unavailable item | `../../requirements/ORD-ORDER-LIFECYCLE.md` |
| Rider handoff and delivery progress | `../../requirements/DEL-DELIVERY-LIFECYCLE.md` |
| Accepted-order cancellation and refund impact | `../../requirements/CAN-CANCELLATION-REFUND.md` and `../../requirements/PAY-PAYMENT-LIFECYCLE.md` |
| Weekly commercial settlement and dispute audit | `../../requirements/SET-SETTLEMENTS.md` |
| Customer and operational support coordination | `../../requirements/SUP-SUPPORT-TICKETS.md` |

---

## 5. Vendor Acceptance Outcomes

The MVP requirements demonstrate that an activated vendor can:

1. open/close the store manually (`CAT-002`);
2. receive incoming order audio alerts, accept, reject, mark ready, and hand off an order (`ORD-003`, `ORD-004`, `ORD-006`, `ORD-008`, `DEL-007`);
3. trigger the required 10m alert and 20m no-response auto-cancel path (`ORD-005`, `CAN-005`);
4. change availability and adjust a price within the permitted ±10% range with audit history (`CAT-004`, `CAT-005`, `CAT-014`);
5. report an unavailable grocery item while the remaining order continues (`ORD-007`, `CAN-006`);
6. see relevant operational notifications (`ORD-015`); and
7. see settlement status without performing payout (`SET-002`, `SET-005`).

---

## 6. Explicit Exclusions

Vendor self-service registration, vendor self-delivery, exact inventory quantities, catalog/product/image creation, complex staff permissions, automated penalties, advanced POS/ERP integrations, and scheduled ordering are outside MVP (`docs/03-NON-GOALS.md`).
