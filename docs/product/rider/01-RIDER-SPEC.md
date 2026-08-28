# Duggu — Rider Product-Area Specification

## Status

**Planning status:** Draft for workflow and requirements validation.

This specification defines the Rider surface for Duggu-managed delivery. It is not a dispatch-optimization or fleet-management specification.

## 1. Objective

Enable an admin-managed delivery partner to accept an appropriate offer, collect the order, deliver it with OTP proof, handle COD transparently, and escalate exceptions safely.

## 2. Rider Capabilities

### Eligibility and assignment

- Admin manually creates, verifies, activates, and manages riders for MVP (D-026).
- The system attempts rider assignment first; admin can assign, override, or reassign (D-014).
- Automated assignment begins about five minutes after vendor acceptance (D-034).
- One rider receives each offer at a time, with 60 seconds to accept/reject. The system may try up to three riders before admin/manual fallback (D-033).
- If no Rider is secured, the order auto-cancels at T+15 minutes after Vendor acceptance; the normal Admin intervention window after automatic offers is approximately T+8 to T+15 (D-033, D-049).

### Delivery execution

- View an accepted offer and its necessary pickup/delivery information.
- Update the delivery lifecycle at pickup and while out for delivery.
- Complete delivery through customer OTP proof (D-041).
- Use approved app/support channels rather than exposing direct customer/rider personal numbers (D-056).

### COD, earnings, and exceptions

- Collect COD cash for COD orders and view total cash owed, contributing orders, and deposit/remittance history (D-015, D-053).
- View earnings calculated from ₹10 per completed delivery plus ₹2/km of store-to-customer route distance at launch; rates remain configurable (D-023).
- View weekly settlement status; payout is manually controlled/recorded by admin (D-055).
- For unavailable customers, attempt contact and wait 15 minutes before escalating to support/admin. COD refusal/unavailability failure returns goods to the vendor where practical (D-040).
- Escalate to admin if unable to continue after pickup. The Rider cannot independently abandon/fail a picked-up delivery (D-052).

## 3. Rider Boundaries

| Rider is responsible for | Rider does not control in MVP |
|---|---|
| Timely offer decision, pickup/delivery status, OTP completion, COD collection/remittance visibility, exception escalation | Vendor acceptance, order pricing, customer refund policy, settlement payout, advanced routing/batching, rider-to-rider handoff, or direct customer personal contact details |

## 4. Cross-Platform Dependencies

| Rider activity | Canonical dependency |
|---|---|
| Assignment, pickup, proof, failure, recovery | `../../workflows/delivery-lifecycle.md` |
| Order status at handoff | `../../workflows/order-lifecycle.md` |
| COD balance and deposit | `../../workflows/cod-reconciliation.md` |
| Earnings and weekly settlement | `../../workflows/settlements.md` |
| Customer issue/escalation | `../../workflows/support-tickets.md` |

## 5. Rider Acceptance Outcomes

MVP requirements must demonstrate that a rider can:

1. receive one assignment offer and accept/reject it within the configured offer window;
2. receive an admin reassignment where the automatic flow fails;
3. update pickup and delivery progress;
4. complete delivery only with a valid customer OTP;
5. follow the customer-unavailable wait/escalation route;
6. see COD liability, contributing COD orders, and remittance history; and
7. see calculated weekly earnings/settlement status.

## 6. Explicit Exclusions

Advanced routing, batch deliveries, automatic COD offsets, direct customer calling, photo/signature proof dependency, autonomous post-pickup abandonment, and automated food-loss penalties are outside MVP.
