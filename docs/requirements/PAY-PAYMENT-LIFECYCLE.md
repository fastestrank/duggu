# Duggu — Payment Lifecycle Requirements

## Status

**Planning status:** Approved requirement catalog derived from accepted product decisions.

This approved catalog makes accepted payment, COD-selection, refund, visibility, and recovery behavior testable without selecting a provider or defining COD reconciliation, settlement, cancellation/refund, support, or other workflow requirements.

## 1. Purpose and Authority

This catalog translates [`docs/workflows/payment-lifecycle.md`](../workflows/payment-lifecycle.md), the approved order catalog [`ORD-ORDER-LIFECYCLE.md`](ORD-ORDER-LIFECYCLE.md), and the approved delivery catalog [`DEL-DELIVERY-LIFECYCLE.md`](DEL-DELIVERY-LIFECYCLE.md) into stable, traceable MVP requirements.

It is governed by the approved scope in [`docs/02-SCOPE.md`](../02-SCOPE.md), the approved exclusions in [`docs/03-NON-GOALS.md`](../03-NON-GOALS.md), and D-015, D-018 through D-021, D-032, D-042, D-043, D-045, D-048 through D-051, D-053, D-058, D-060, and D-061 in [`docs/DECISION-LOG.md`](../DECISION-LOG.md). If a later document conflicts with an accepted decision, the decision log controls.

## 2. Scope Boundary

### In scope

- Online/prepaid charge at checkout, COD selection at checkout, and their relationship to order eligibility and delivery completion.
- Product-level payment and refund states, payment-attempt safety, retry/recovery behavior, successful-payment recovery when operational order creation/confirmation fails, payment/order/item linkage, and duplicate-payment protection expectations.
- The approved prepaid refund routes, refund visibility, notifications, permanent audit evidence, independently terminal order/refund states, and Admin fallback when automatic refund execution fails.

### Out of scope

- Payment-gateway/provider selection, processor contracts, payment-intent/token/idempotency implementation, retry limits, payment-method UI, API/database/event design, and card/UPI/bank-data handling.
- COD collection, Rider cash balance, deposit/remittance evidence, reconciliation, or any payout/settlement calculation.
- Cancellation permissions, Vendor fulfillment, delivery recovery, support-ticket SLA/routing, tax calculation, GST, invoice ownership/document format, and automated penalties.
- Multi-store checkout, scheduled orders, subscriptions, credit/loyalty balances, split tender, installment financing, wallet/BNPL behavior, and refunds outside the accepted order outcomes.

## 3. Logical Payment and Refund Model

Implementation may use different persisted/API names only if it preserves the following business meaning, allowed transitions, notifications, and audit trail.

```text
Online / prepaid
Checkout payment attempt initiated
→ Pending
→ Succeeded (charged)
  → operational order created/confirmed once and eligible for Vendor response
  or operational order cannot be created/confirmed
    → reconcile to exactly one valid order where safe
    or controlled exception/refund path without another Buyer charge
or Failed (safe retry allowed)

Refund for an approved prepaid route
→ Pending
→ Succeeded
or Failed / Admin fallback required

COD
COD selected at checkout
→ no prepaid charge
→ collection due only on confirmed Delivered outcome
```

`Pending` and `Failed` prepaid attempts do not make an order eligible for Vendor response or fulfillment. A succeeded payment can make only a valid, created/confirmed operational order eligible. A failed attempt may be retried safely. A pending attempt must be reconciled to a terminal payment outcome before another charge attempt for the same amount begins. If a succeeded payment cannot be associated with a created/confirmed operational order, it remains linked to its checkout/order context, recoverable, and auditable until it is safely reconciled to exactly one valid order or enters the controlled exception/refund path. A payment attempt, successful charge, and refund outcome must be linked to the relevant checkout/order context, and item-level refunds must also identify the affected item.

An order’s fulfillment state and its payment/refund state are related but independently terminal. For example, a cancelled order can retain a pending, succeeded, failed, or Admin-fallback refund outcome without reopening order fulfillment. COD selection is not a prepaid success or refund state; detailed cash collection/remittance remains owned by the future COD catalog.

## 4. MVP Requirements

All requirements in this catalog are **P0 / MVP** unless an accepted decision changes the scope.

| ID | Requirement | Source | Acceptance criteria |
|---|---|---|---|
| PAY-001 | At checkout, the system shall record either online/prepaid or COD as the payment basis for an immediate, single-store order. | D-015, D-020; ORD-001–002 | A Buyer can complete an eligible checkout with prepaid or COD; the resulting order context records exactly one selected payment basis and does not offer unsupported split tender or scheduled payment. |
| PAY-002 | For online/prepaid checkout, the Buyer shall be charged at checkout and the system shall record a succeeded payment outcome before a valid, created/confirmed operational order becomes eligible for Vendor response. | D-019, D-020, D-045, D-060, D-061; ORD-002–003 | A successful prepaid checkout records the charge outcome and, where order creation/confirmation succeeds, creates/continues one order into Vendor response; a pending or failed attempt does not expose an operational order to Vendor fulfillment. |
| PAY-003 | For COD checkout, the system shall record COD selection without a prepaid charge. COD collection becomes due only on a confirmed delivered outcome and is handed off to the owning COD process. | D-015, D-041, D-053; ORD-002, ORD-017; DEL-008, DEL-015 | A COD order records COD at checkout, has no online charge/refund outcome, and does not become cash-collected merely by acceptance, assignment, pickup, or out-for-delivery. |
| PAY-004 | The system shall expose product-level online/prepaid attempt states of `Pending`, `Succeeded`, and `Failed`, preserving their business meaning in the order/payment audit history. | D-045, D-060 | A new attempt is pending until resolved; each resulting success or failure is visible with actor/system and time; only succeeded permits Vendor response. |
| PAY-005 | The system shall protect the payable order amount from duplicate successful prepaid payment and shall not create duplicate operational orders through payment retry or recovery. | D-020, D-045, D-060 | Repeated delivery/recovery of one payment outcome, or a retry after a prior success, leaves one succeeded payment applied to the payable amount and one operational order; attempted duplicates are recorded without a second charge/order outcome. |
| PAY-006 | The system shall allow the Buyer to retry a failed prepaid attempt safely. It shall require a pending attempt to reconcile to succeeded or failed before another charge attempt for the same amount begins. | D-042, D-045, D-060 | A failed attempt exposes a retry path and retains failure history; a pending attempt blocks a parallel second charge attempt and exposes a pending/recovery status until reconciled; a reconciled failure can be retried without duplicate charge/order creation. |
| PAY-007 | The system shall retain a payment/order linkage for each payment attempt, successful charge, refund trigger/outcome, and applicable item-level refund. | D-020, D-045, D-060; ORD-007, ORD-016 | Admin can identify the checkout/order context for every payment/refund record, distinguish attempts from succeeded charges, and identify the affected item for a partial refund. |
| PAY-008 | If a Vendor rejects an eligible prepaid order, the system shall initiate the applicable automatic refund outcome and make its progress visible to Buyer and Admin. | D-019, D-020, D-042, D-045; ORD-004 | Vendor rejection produces an auditable terminal order result and a linked prepaid refund outcome; a COD order has neither collection nor refund in this route. |
| PAY-018 | If Vendor response remains unresolved at the approved 20-minute cutoff, the system shall auto-cancel the prepaid order and initiate the applicable full refund outcome. A COD order shall have no collection or refund in this route. | D-020, D-032, D-045; ORD-005 | With controlled time and no acceptance, rejection, or recorded Admin resolution, an Admin alert exists at 10 minutes and the prepaid order auto-cancels at 20 minutes with a linked full refund outcome; a COD order auto-cancels with no collection/refund. |
| PAY-019 | If a prepaid payment succeeds but its corresponding operational order cannot be created or confirmed, the system shall retain the successful payment linked, recoverable, and auditable. It shall reconcile the payment to exactly one valid order where safely possible; otherwise it shall enter a controlled exception/refund path. The Buyer shall not be charged again merely because order confirmation failed. | D-020, D-045, D-060, D-061 | A controlled successful-charge/order-confirmation failure creates a visible recovery record with the payment, checkout/order context, actor/system, and time. Recovery produces exactly one valid order without a second charge, or a linked exception/refund path without Vendor fulfillment; retry/recovery creates neither a second charge nor a duplicate operational order. |
| PAY-009 | If a Buyer cancels before Vendor acceptance, the system shall initiate the applicable prepaid refund outcome; COD has no collection/refund in this route. | D-020, D-021, D-042, D-045; ORD-010 | A pre-acceptance Buyer cancellation ends the order, records the actor/time, and creates the applicable prepaid refund outcome or COD no-collection result. |
| PAY-010 | If a Buyer cancels after Vendor acceptance, the system shall record no automatic refund by default. Exceptional Support/Admin intervention remains accountable and must not be inferred as an automatic refund. | D-021, D-050, D-045; ORD-011 | A direct post-acceptance Buyer cancellation has no automatically initiated refund outcome; any exceptional intervention is separately attributable in the audit history. |
| PAY-011 | If a Vendor cancels an accepted prepaid order, the system shall initiate a full automatic refund outcome and retain the Vendor cancellation reason. | D-021, D-051, D-045; ORD-012 | An accepted-order Vendor cancellation records its reason and produces a full linked prepaid refund outcome; no automated Vendor penalty is created. |
| PAY-012 | If one post-order grocery item becomes unavailable while eligible items remain, the system shall initiate a refund outcome only for the affected prepaid item amount and retain the continuing order. | D-018, D-020, D-045; ORD-007 | The unavailable item has a linked partial refund outcome; remaining eligible items and the order continue; no substitution-selection or whole-order refund is inferred. |
| PAY-013 | If post-order item unavailability leaves zero fulfillable items, the system shall initiate a full applicable prepaid refund outcome for the terminally cancelled order. | D-018, D-058, D-045; ORD-007 | The item-level and whole-order cancellation evidence are linked; the full applicable prepaid refund outcome is visible; COD has no collection/refund in this route. |
| PAY-014 | If no Rider is secured at T+15 minutes after Vendor acceptance, the system shall expose the applicable automatic prepaid refund outcome for the terminal no-rider cancellation. | D-049, D-042, D-045; ORD-013, DEL-010 | With controlled time, the T+15 terminal cancellation has linked Buyer/Vendor/Admin notifications and an auditable prepaid refund outcome; COD has no collection/refund in this route. |
| PAY-015 | The system shall expose refund states and material refund outcome notifications to the Buyer and relevant Admins, including `Pending`, `Succeeded`, `Failed`, and Admin-fallback-required meaning. | D-020, D-042, D-043, D-045 | Buyer sees the applicable refund state without internal finance data; the responsible Admin sees automatic failure/fallback visibility; notifications and audit events identify the trigger and current outcome. |
| PAY-016 | The system shall preserve the independent terminality of order fulfillment and payment/refund processes. A refund state change shall not reopen a rejected, cancelled, failed, or delivered order. | D-020, D-021, D-045, D-050, D-051, D-058; ORD-018, DEL-015 | A terminal order can show a pending, succeeded, failed, or Admin-fallback refund outcome while its fulfillment state remains terminal; the audit trail links the processes without reactivating order or delivery. |
| PAY-017 | If automatic refund execution cannot complete, the system shall record a failed/fallback-required refund outcome, provide responsible Admin visibility, and preserve a controlled Admin recovery action without changing the governing refund rule. | D-020, D-043, D-045 | An automatic refund failure is visible to Admin with its linked order/trigger; an Admin recovery action is attributable and can update the refund outcome; the system does not silently treat the refund as succeeded or reopen fulfillment. |

## 5. Business Rules and Negative Constraints

1. Online/prepaid payment is charged at checkout. A pending or failed payment attempt cannot create a Vendor-response/fulfillment-eligible order; only a succeeded charge linked to a valid, created/confirmed operational order can do so (D-019, D-020, D-060, D-061).
2. Each prepaid attempt has one checkout/order context. Exactly one successful prepaid payment may apply to the payable order amount. A failed attempt may retry; a pending attempt must reconcile before a further charge for that amount (D-060).
3. A succeeded payment whose operational order cannot be created or confirmed remains linked, recoverable, and auditable. It must reconcile to exactly one valid order where safely possible; otherwise it enters the controlled exception/refund path. An order-confirmation failure must not cause another Buyer charge (D-061).
4. COD is a selected payment basis, not a prepaid charge. It becomes due only on confirmed delivery, and this catalog does not define cash collection, remittance, or reconciliation (D-015, D-041, D-053).
5. Refund eligibility follows the accepted order outcome: Vendor rejection; unresolved Vendor response auto-cancellation at 20 minutes; Buyer pre-acceptance cancellation; Vendor accepted-order cancellation; post-order unavailable item; zero fulfillable items; and no-rider cancellation produce the applicable prepaid refund outcome. Buyer post-acceptance cancellation has no refund by default (D-020, D-021, D-032, D-049 through D-051, D-058).
6. The full/partial refund amount is the approved applicable prepaid amount for the triggering outcome. This catalog does not add tax, fee, penalty, goodwill, or compensation rules (D-018, D-020, D-032, D-051, D-058).
7. A refund may remain pending, succeed, or require Admin fallback after its order is terminal. Payment/refund recovery cannot reactivate fulfillment or delivery (D-020, D-045).
8. Automatic refund execution should occur where technically possible. When it fails, the controlled Admin fallback must be visible and auditable; it is not permission to change the underlying eligibility rule (D-020, D-043, D-045).
9. Provider choice, payment instruments/data, tokenization, idempotency implementation, retry limits, GST/invoice behavior, COD remittance, settlements, and support-case resolution remain outside this catalog.

## 6. Edge Cases

1. If the Vendor accepts, rejects, or an Admin records a resolution before the 20-minute cutoff, the Vendor non-response auto-cancellation route must not run. If no such resolution exists at the cutoff, the order ends through the approved terminal route and payment follows PAY-018.
2. A succeeded prepaid payment with failed operational-order creation or confirmation must not be discarded, silently treated as a valid order, or exposed to Vendor fulfillment. It remains recoverable and auditable until reconciliation creates exactly one valid order where safe or the controlled exception/refund path takes ownership. A recovery retry must not charge the Buyer again or create a duplicate operational order.
3. A terminal order can retain a pending, failed, or Admin-fallback-required refund while fulfillment remains terminal. A refund/exception outcome cannot reactivate fulfillment or delivery.

## 7. Traceability and Dependencies

| Requirement group | Depends on / hands off to | Out of scope here |
|---|---|---|
| PAY-001–007 | Checkout and approved order lifecycle | Gateway/provider, UI/API/data model, retry-limit implementation |
| PAY-018 | Approved Vendor-response timeout and terminal order outcome | Vendor-response implementation, refund-provider execution |
| PAY-019 | Checkout and operational-order creation/confirmation, audit/observability, Admin exception/refund handoff | Provider reconciliation, API/database/event design, idempotency implementation |
| PAY-003 | Confirmed delivery and COD reconciliation | Rider cash collection, deposits, remittance evidence, reconciliation |
| PAY-008–014 | Approved order and delivery terminal outcomes | Cancellation permissions, delivery recovery, refund-provider execution |
| PAY-015–017 | Notifications, Admin operations, audit/observability, support as needed | Notification provider, ticket SLA, Admin UI/permissions, storage design |
| PAY-016 | Order and delivery lifecycle terminality | Reopening/compensation policy beyond accepted decisions |
| All PAY requirements | GST/invoice and settlement domains | Tax/invoice compliance, payout, commission and earnings calculations |

## 8. QA Coverage Baseline

QA coverage for this catalog must verify the following payment-level scenarios. Linked processes are observed only through their payment handoff outcome; this does not start their own requirement catalogs.

| Coverage area | Required scenarios |
|---|---|
| Payment-basis selection | Eligible prepaid checkout records a charge basis; eligible COD checkout records COD; no unsupported split tender or scheduled payment path. |
| Prepaid attempt states | Pending, succeeded, and failed outcomes are distinct and auditable; only success enables Vendor response; pending/failed cannot enter fulfillment. |
| Duplicate protection and recovery | Replayed success, retry after success, failed-attempt retry, unresolved pending attempt, reconciled pending failure, and successful payment with failed order creation/confirmation all preserve one successful charge and at most one operational order. |
| Successful-charge/order-confirmation failure | A successful payment that cannot create/confirm its operational order remains linked, recoverable, and auditable; safe recovery creates exactly one valid order without a second Buyer charge, while unsafe recovery enters a visible controlled exception/refund path with no Vendor fulfillment. |
| Payment/order linkage | Every attempt, charge, refund trigger/outcome, and item-level refund identifies its linked checkout/order; partial item refunds identify the affected item. |
| Refund triggers | Vendor rejection; unresolved Vendor response auto-cancellation at 20 minutes; Buyer cancellation before acceptance; Vendor accepted-order cancellation; one unavailable item; zero fulfillable items; and T+15 no-rider cancellation each produce the approved prepaid/COD result. |
| No-default-refund route | Buyer direct cancellation after Vendor acceptance creates no automatic refund, while an exceptional Support/Admin intervention remains separately attributable. |
| Refund state and fallback | Pending, succeeded, failed, and Admin-fallback-required refund meaning are visible to the right actors; automatic refund failure creates an auditable Admin recovery action rather than a false success. |
| Independent terminality | A terminal order/delivery remains terminal while a linked refund is pending, succeeded, failed, or under Admin fallback; no state change reopens fulfillment. |
| Notifications and audit | Buyer and Admin receive material payment/refund outcomes; the permanent timeline records basis, attempt/outcome, refund trigger/state, fallback, and actor/system attribution without exposing unnecessary finance data to Vendor/Rider. |

## 9. Requirement-Catalog Acceptance Gate

This catalog satisfies its acceptance gate: every PAY requirement has source traceability, completed business-rule review, documented edge cases, testable acceptance criteria, and defined QA coverage. Implementation-issue linkage occurs later during architecture and implementation planning; it is not a prerequisite for catalog approval. Approval of this catalog does not approve any other workflow requirement catalog or permit implementation before all applicable AGENTS.md preconditions are met.
