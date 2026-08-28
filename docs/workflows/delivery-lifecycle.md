# Duggu — Delivery Lifecycle Workflow

## Status

**Planning status:** Draft canonical workflow. It operationalizes accepted decisions and introduces no new product policy.

## 1. Purpose and Authority

This workflow controls Duggu-rider delivery from vendor acceptance through assignment, pickup, delivery proof, recovery, or a terminal failure. It is governed by D-013, D-014, D-033, D-034, D-040, D-041, D-049, D-052, and D-056.

## 2. Delivery Flow

```text
Vendor accepted (T+0)
→ automatic assignment begins approximately T+5
→ up to 3 sequential Rider offers (60 seconds each; approximately T+5 to T+8)
→ Admin/manual assignment or recovery if needed (approximately T+8 to T+15)
→ Rider secured → pickup → out for delivery → customer OTP verification → delivered
→ no Rider secured at T+15 → order auto-cancel and applicable prepaid refund outcome
```

## 3. Assignment Rules

- MVP delivery uses Duggu riders, not vendor self-delivery (D-013).
- The system attempts assignment first; Operations Admin can assign, override, or reassign at any appropriate point (D-014).
- Automatic assignment begins approximately five minutes after vendor acceptance (D-034).
- Only one rider receives an offer at a time. Each offer expires after 60 seconds if not accepted/rejected (D-033).
- The system may make up to three automatic offers, then escalates to admin/manual assignment (D-033).
- If no Rider is secured after automatic and Admin intervention, the order auto-cancels at T+15 minutes after Vendor acceptance. In the normal path, automatic offers occupy approximately T+5 to T+8 and Admin recovery occupies approximately T+8 to T+15 (D-049).

## 4. Pickup and Delivery Rules

| Stage | Rider responsibility | System/Admin responsibility |
|---|---|---|
| Assigned | Respond to offer or assignment and view necessary delivery task information | Record offer/assignment events and notify affected parties |
| Pickup | Confirm collection of the order from Vendor | Preserve handoff/audit event |
| Out for delivery | Progress delivery and use approved communication/support path | Provide material status visibility/notifications |
| Delivered | Obtain and record customer OTP proof | Record delivered outcome and trigger downstream visibility/settlement eligibility |

Customer/rider personal numbers are not exposed for direct calling (D-056). Any supported in-app or support-mediated communication must respect that boundary.

## 5. Delivery Exceptions

| Exception | Required response |
|---|---|
| Customer unavailable | Rider attempts contact, waits 15 minutes, then escalates to support/admin (D-040). |
| COD refusal or customer-unavailable failure | Mark the operational failure only with required oversight; return goods to Vendor where practical (D-040). |
| Rider cannot continue after pickup | Rider escalates; Admin manages recovery/reassignment. Rider cannot independently abandon the delivery (D-052). |
| No rider available | Notify Admin, Vendor, and Buyer; auto-cancel at T+15 minutes after Vendor acceptance and expose the applicable prepaid refund outcome (D-049). |
| Food loss or comparable post-pickup exception | Duggu support/admin handles it manually; automated penalty logic is excluded (D-040). |

## 6. Notifications and Audit

Record the offer, response/timeout, assignment/override/reassignment, pickup, delivery progress, OTP completion, escalation, and terminal delivery result. Notify the relevant actors of material changes under D-042. The order audit timeline remains the cross-platform customer-service reference (D-045).

## 7. Acceptance Checks

1. Assignment begins approximately five minutes after vendor acceptance.
2. The system offers one rider at a time for 60 seconds and stops automatic offers after the third attempt.
3. Admin can assign/override/reassign and all interventions are auditable.
4. Delivery cannot be completed without customer OTP.
5. The customer-unavailable, no-rider (T+15 after Vendor acceptance), and post-pickup rider-escalation paths retain correct notification and audit evidence.
