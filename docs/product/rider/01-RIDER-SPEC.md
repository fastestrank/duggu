# Duggu — Rider Product-Area Specification

## Status

**Planning status:** Approved canonical product-area specification aligned with canonical requirement catalogs `docs/requirements/DEL-DELIVERY-LIFECYCLE.md`, `docs/requirements/COD-COD-RECONCILIATION.md`, `docs/requirements/SET-SETTLEMENTS.md`, `docs/requirements/SUP-SUPPORT-TICKETS.md`, `docs/requirements/AUTH-AUTHENTICATION.md`, `docs/requirements/SVC-SERVICEABILITY.md`, and `docs/requirements/ORD-ORDER-LIFECYCLE.md`. Verified in `docs/audits/P0-ACTOR-REQUIREMENT-COVERAGE.md`.

This specification defines the Rider surface for Duggu-managed delivery. It is not a dispatch-optimization or fleet-management specification.

---

## 1. Objective

Enable an admin-managed delivery partner to accept an appropriate offer, collect the order, deliver it with OTP proof, handle COD transparently, and escalate exceptions safely.

---

## 2. Rider Capabilities

### Eligibility and assignment

- Admin manually creates, verifies, activates, and manages riders for MVP (`AUTH-005`, `AUTH-010`, D-026).
- Rider user authentication uses 10-digit mobile phone + SMS OTP (`AUTH-001` through `AUTH-006`, `AUTH-014`).
- The system attempts automated rider assignment first; admin can assign, override, or reassign (`DEL-002`, `DEL-005`, D-014).
- Automated assignment begins about five minutes after vendor acceptance (`DEL-002`, `ORD-008`, D-034).
- One rider receives each offer at a time, with 60 seconds to accept/reject. The system may try up to three riders before admin/manual fallback (`DEL-002`, `DEL-003`, `DEL-004`, D-033).
- If no Rider is secured, the order auto-cancels at T+15 minutes after Vendor acceptance; the normal Admin intervention window after automatic offers is approximately T+8 to T+15 (`DEL-010`, `ORD-013`, `CAN-008`, `PAY-014`, D-033, D-049).

### Delivery execution

- View an accepted offer and its necessary pickup/delivery information (`DEL-005`, `SVC-002`, `SVC-007`).
- Update the delivery lifecycle at arrival (`DEL-006`), physical pickup (`DEL-007`), and while out for delivery (`DEL-008`).
- Complete delivery strictly through customer 4-digit OTP proof (`DEL-008`, `ORD-009`, D-041).
- Customer personal phone numbers are strictly shielded from the Rider; in-app/support channels are used exclusively (`AUTH-011`, `DEL-009`, `SUP-006`, D-056).

### COD, earnings, and exceptions

- Collect COD cash for COD orders. Accrue running COD cash liability upon customer OTP delivery proof (`COD-001`, `COD-002`, D-015, D-066).
- View total cash owed, contributing COD orders breakdown, and deposit/remittance history (`COD-002`, `COD-004`, `COD-005`).
- Submit COD remittances via preferred UPI (with UTR), bank transfer, or cash deposit with Admin verification (`COD-004`, `COD-005`, `COD-006`, D-066). Partial remittance is supported (`COD-004`).
- Receive alert when running COD liability reaches the ₹1,000 threshold (`COD-003`, D-066).
- View earnings calculated from ₹10 per completed delivery plus ₹2/km of store-to-customer route distance at launch; rates remain configurable (`SET-003`, `SVC-010`, D-023).
- View weekly settlement status (Monday 00:00:00 to Sunday 23:59:59 IST); payout is manually controlled/recorded by Admin with UTR (`SET-001`, `SET-003`, `SET-004`, D-055).
- Unremitted COD liability may be recovered from eligible earnings during weekly settlement via distinct `COD Recovery from Rider Earnings` ledger entries (`COD-008`, `SET-008`, D-066). Admin may withhold payout for delinquent riders (`SET-009`).
- For unavailable customers, attempt contact and wait 15 minutes before escalating to support/admin (`DEL-011`, D-040). COD refusal/unavailability failure returns goods to the vendor where practical (`DEL-011`, `DEL-012`, D-040).
- Escalate to admin if unable to continue after pickup (e.g. vehicle breakdown). The Rider cannot independently abandon or fail a picked-up delivery (`DEL-013`, D-052).

---

## 3. Rider Boundaries

| Rider is responsible for | Rider does not control in MVP |
|---|---|
| Timely 60s offer decision, pickup/delivery status updates, customer OTP completion, COD cash collection & remittance, exception escalation | Vendor acceptance, order pricing, customer refund policy, direct settlement payout execution, advanced routing/batching, rider-to-rider unauthorized handoff, or direct customer personal contact details |

---

## 4. Cross-Platform Dependencies

| Rider activity | Canonical dependency |
|---|---|
| Onboarding, authentication, and phone privacy | `../../requirements/AUTH-AUTHENTICATION.md` |
| Store coordinates, customer drop-off address, and route km | `../../requirements/SVC-SERVICEABILITY.md` |
| Assignment, pickup, customer OTP proof, failure, recovery | `../../requirements/DEL-DELIVERY-LIFECYCLE.md` |
| Order status at handoff and delivery completion | `../../requirements/ORD-ORDER-LIFECYCLE.md` |
| COD liability balance, threshold alerts, and remittance | `../../requirements/COD-COD-RECONCILIATION.md` |
| Earnings and weekly settlement statements | `../../requirements/SET-SETTLEMENTS.md` |
| Customer delivery issues and breakdown escalation | `../../requirements/SUP-SUPPORT-TICKETS.md` |

---

## 5. Rider Acceptance Outcomes

The MVP requirements demonstrate that an activated rider can:

1. receive sequential assignment offers and accept/reject within the 60-second window (`DEL-002`, `DEL-003`);
2. receive an admin manual assignment/reassignment where the automatic flow fails (`DEL-005`);
3. update pickup and delivery progress (`DEL-006`, `DEL-007`);
4. complete delivery strictly with a valid 4-digit customer OTP (`DEL-008`);
5. follow the customer-unavailable 15m wait and escalation route (`DEL-011`);
6. see running COD liability, contributing COD orders, and submit remittances with verification tracking (`COD-001`, `COD-002`, `COD-004`, `COD-005`); and
7. see calculated weekly earnings, distance breakdown, COD recovery deductions, and settlement status (`SET-003`, `SET-008`).

---

## 6. Explicit Exclusions

Advanced multi-order batching, automated dynamic dispatch algorithms, automatic off-platform electronic fund payouts, direct customer calling, photo/signature proof requirements, autonomous post-pickup delivery abandonment, and automated food-loss penalties are outside MVP (`docs/03-NON-GOALS.md`).
