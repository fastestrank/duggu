# Duggu — Order Lifecycle Workflow

## Status

**Planning status:** Draft canonical workflow. It operationalizes accepted decisions and introduces no new product policy.

## 1. Purpose and Authority

This workflow is the cross-platform reference for an immediate, single-store order from checkout to a terminal outcome. Scope is governed by `docs/02-SCOPE.md`; policy is governed by D-012, D-016 through D-021, D-032 through D-045, D-050, D-051, D-058, D-059, D-063, D-064, and D-068.

## 2. Logical Lifecycle

```text
Checkout validated
→ Order placed (prepaid charged or COD selected)
→ Awaiting vendor response
→ Vendor accepted
→ Vendor fulfillment / rider-assignment preparation
→ Rider assigned
→ Picked up
→ Out for delivery
→ Delivered

Terminal alternatives: rejected | cancelled | failed
Item-level alternative: unavailable grocery item cancelled/refunded; order continues
```

These are logical business states. Final database/API names are later architecture work, but their business meaning and chronological audit trail must remain intact.

## 3. Preconditions

- Buyer identity and delivery address are available to the approved serviceability rule.
- Store is open and item availability has been validated.
- The cart belongs to one store only (D-012).
- Checkout shows the applicable price, fee, and minimum-order validation.
- The Buyer selects COD or completes the online-payment checkout path (D-015, D-020).

## 4. Main Flow

| Step | Actor/system | Required outcome |
|---|---|---|
| 1 | Buyer | Reviews a valid single-store cart and initiates immediate checkout. |
| 2 | Payment/COD path | Online payment is charged at checkout; or the order records COD selected (D-015, D-020). |
| 3 | System | Creates the order, records its payment/COD basis, writes audit events, and notifies the Buyer and Vendor. |
| 4 | Vendor | Accepts or rejects; auto-accept is not required (D-019). |
| 5 | System/Admin | If unanswered at 10 minutes, alerts admin. If unresolved during the next 10 minutes, auto-cancels and refunds prepaid payment (D-032). |
| 6 | Vendor | On acceptance, fulfills/prepares the order and communicates readiness through the workflow. |
| 7 | System/Admin/Rider | Starts the delivery-assignment flow approximately five minutes after acceptance; assignment is governed by the delivery lifecycle (D-034). |
| 8 | Rider | Picks up, delivers, and obtains customer OTP proof. |
| 9 | System | Marks a confirmed delivery complete, notifies relevant parties, retains audit history, and makes relevant settlement calculation possible. |

## 5. Exceptions and Terminal Routes

| Trigger | Required business result | Governing decision/workflow |
|---|---|---|
| Vendor rejects before acceptance | Order ends; prepaid refund is processed | D-020; payment workflow |
| Buyer cancels before acceptance | Order ends; applicable prepaid refund is processed | D-021; cancellation/refund workflow |
| Buyer cancels after acceptance (pre-pickup) | Order ends; no refund by default; Support/Admin handles justified exception | D-021, D-050; cancellation/refund workflow |
| Buyer requests cancellation post-pickup | In-app cancel disabled; routed to Support; no refund by default; return to Vendor where practical | D-040, D-050, D-064; cancellation/refund workflow |
| Vendor cancels accepted order | Order ends; full automatic prepaid refund and reason record | D-051 |
| Grocery item unavailable after placement | That item is cancelled/refunded; other items continue; no substitution | D-018 |
| No rider after automatic/admin process | Notify Admin, Vendor, Buyer; auto-cancel at T+15 minutes after Vendor acceptance and expose the applicable prepaid refund outcome | D-033, D-049; delivery workflow |
| Delivery fails | Follow the delivery exception policy and retain the outcome/audit | D-040; delivery workflow |

## 6. Notification and Audit Minimum

The system must notify the relevant Buyer, Vendor, Rider, and/or Admin of material state changes. Push is the core channel; SMS, essential WhatsApp, and email follow D-042. The audit timeline must attribute order placement, payment/COD selection, vendor response, assignment, pickup, delivery, cancellation/failure, refunds, and admin interventions (D-045).

## 7. Open Parameters

This workflow does not decide provider implementation, detailed service geofence, final tax calculation, or final state-code names. Each must be defined by its owning later specification without changing this order policy. The no-rider terminal cutoff is fixed by D-049 at T+15 minutes after Vendor acceptance.

## 8. Workflow Acceptance Checks

1. A valid single-store COD and prepaid order reaches vendor response.
2. A 10-minute vendor non-response alert and 20-minute unresolved auto-cancel/refund path are observable.
3. Vendor rejection, buyer pre-acceptance cancellation, vendor accepted-order cancellation, item-level out-of-stock, no-rider, delivery completion, and delivery-failure routes are distinguishable and auditable.
4. A completed order produces the required events for payment, delivery, support, COD, and settlement workflows.
