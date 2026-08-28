# Duggu — Payment and Refund Lifecycle Workflow

## Status

**Planning status:** Draft canonical workflow. It operationalizes accepted decisions and does not select a payment provider or tax treatment.

## 1. Purpose and Authority

This workflow establishes business treatment for online payment, COD selection, refunds, and payment visibility. It is governed by D-015, D-020, D-021, D-050, D-051, D-053, and D-060. COD operations are detailed in `cod-reconciliation.md`.

## 2. Payment Paths

| Path | Checkout rule | Completion rule |
|---|---|---|
| Online/prepaid | Charge the customer at checkout (D-020) | Payment remains linked to the order and is eligible for the applicable automatic refund routes |
| COD | Record COD as the payment method at checkout (D-015) | Rider collects cash at successful delivery; liability/remittance is handled in the COD workflow |

At product level, a prepaid attempt is `Pending`, `Succeeded`, or `Failed`; only a successful attempt makes the order eligible for Vendor response. A failed attempt may be retried safely, while a pending attempt must be reconciled before another charge attempt for the same amount. Payment-provider choice, payment-intent architecture, exact idempotency mechanism, retry limit, recovery UI, and tax calculation are intentionally deferred technical/compliance work (D-060).

## 3. Required Refund Routes

| Event | Prepaid result | COD result |
|---|---|---|
| Vendor rejects order | Automatic refund where technically possible, with admin visibility/fallback | No collection/refund needed |
| Buyer cancels before vendor acceptance | Applicable refund | No collection/refund needed |
| Vendor does not respond and order auto-cancels | Automatic refund | No collection/refund needed |
| Vendor cancels accepted order | Full automatic refund | No collection/refund needed |
| Post-order grocery item unavailable | Refund the corresponding item amount; remaining order continues | Reduce the amount due according to the resulting order total |
| No Rider secured at T+15 after Vendor acceptance | Automatic refund after the no-rider terminal route | No collection/refund needed |
| Buyer cancels after vendor acceptance | No refund by default; exceptional support/admin intervention remains possible | No collection/refund by default |

Automatic refund means the system should process it where technically possible, expose status to admin, and provide a controlled manual fallback (D-020).

## 4. Payment Record and Audit Minimum

The order/payment timeline must record checkout payment basis, online charge outcome or COD selection, each refund trigger and status, any admin fallback action, and a link to the affected order/item. Keep this in the permanent audit history under D-045.

## 5. Notifications

The Buyer receives material payment/refund outcome updates. Admin receives visibility for automatic failures/fallback. Vendor/Rider notifications are limited to the operational information they need; finance detail is not exposed by default.

## 6. Explicit Boundaries

- This workflow does not infer GST/invoice ownership or tax-document format (D-048).
- It does not automate vendor/rider payout or COD offsets.
- It does not expose a Buyer to direct rider personal contact.

## 7. Acceptance Checks

1. A prepaid order records charge at checkout and a COD order records COD selection.
2. Each required refund trigger creates a visible, auditable refund result or manual-fallback task.
3. An unavailable grocery item refunds only its affected prepaid amount while keeping the rest of the order active.
4. Post-acceptance Buyer cancellation does not automatically refund.
5. A failed prepaid attempt can be retried without duplicate charge/order creation; a pending attempt cannot progress the order or start a second charge until reconciled.
