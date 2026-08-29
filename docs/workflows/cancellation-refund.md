# Duggu — Cancellation and Refund Workflow

## Status

**Planning status:** Approved canonical workflow. It operationalizes D-018, D-021, D-032, D-040, D-049 through D-051, D-058, D-062, D-063, D-064, and D-068 without adding penalty policy.

## 1. Purpose

Make cancellation rights, terminal order effects, prepaid refunds, COD consequences, notifications, and audit evidence consistent across Buyer, Vendor, Rider, and Admin surfaces.

## 2. Cancellation Matrix

| Trigger / timing | Actor or system | Order result | Prepaid result | COD result |
|---|---|---|---|---|
| Before vendor acceptance | Buyer | Cancel | Applicable automatic refund | No collection |
| Vendor rejects | Vendor | `Rejected` | Automatic refund | No collection |
| Vendor unanswered: 10 min alert + 10 min unresolved (or Admin cancel at T+10–T+20 per D-063) | System / Operations Admin | Auto-cancel | Full automatic refund | No collection |
| After vendor acceptance (pre-pickup) | Buyer | Direct cancel; no refund by default | No automatic refund | No collection |
| After Rider pickup | Buyer via Support (D-064) | Supervised exception / `Failed` | No automatic refund (D-050, D-064) | No collection; return goods to Vendor where practical (D-040) |
| Accepted order cancellation | Vendor | Cancel and record reason | Full automatic refund | No collection |
| Single grocery item unavailable | Vendor/System | Affected item cancelled; order continues | Refund affected item amount | Reduce amount due |
| Post-order unavailability leaves zero items | Vendor/System | Order `Cancelled` (D-058) | Full automatic refund | No collection |
| No Rider secured at T+15 after Vendor acceptance | System/Admin | Auto-cancel | Full automatic refund | No collection |
| Customer unavailable / COD refusal after pickup | Rider escalates; Admin controls outcome | Failed/recovery outcome | Manual operational handling as needed; no invented automatic penalty rule | Goods return to Vendor where practical |

## 3. Rules

- Buyer cancellation is free only before vendor acceptance (D-021).
- After acceptance and before pickup, direct in-app Buyer cancellation terminates the order with no refund by default. Support/admin may intervene where legally or exceptionally necessary, but there is no default automatic refund (D-050).
- Once an order reaches `Picked Up` or `Out for delivery`, direct in-app self-service cancellation is disabled; cancellation must be requested through Support and follows supervised exception handling with return to Vendor where practical (D-040, D-064).
- A Vendor cancellation after acceptance must capture a reason and triggers full prepaid refund; automated vendor penalties are out of MVP (D-051).
- Refund automation is required where technically possible, with admin visibility and a manual fallback (D-020).
- Zero fulfillable items remaining cancels the whole order with full prepaid refund (D-058).
- No cancellation path may leave an order active indefinitely after its defined failure condition.

## 4. Required Cross-Platform Actions

1. Identify actor/system, timing, and reason.
2. Validate the applicable rule from the matrix.
3. Stop or continue only the affected order/item activity.
4. Apply/refuse/referral-route the payment consequence.
5. Notify the affected actors.
6. Retain the complete action, reason, payment result, and intervention in the order audit timeline.
7. Pass only the defined settlement/COD consequences to their owning workflows; do not calculate undeclared penalties here.

## 5. Acceptance Checks

1. Buyer cancellation behaves differently before and after vendor acceptance.
2. Vendor cancellation after acceptance produces full prepaid refund and a reason record.
3. The vendor-timeout and no-rider routes auto-cancel/refund as required.
4. Partial grocery cancellation does not cancel eligible remaining items.
5. Every route attributes its action and payment outcome in the permanent audit timeline.
