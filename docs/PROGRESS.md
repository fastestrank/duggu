# Duggu — Progress

## Current Stage
Foundation planning — MVP scope validation through founder interview.

The repository is the persistent project brain for ChatGPT, Codex, and human contributors.

## Completed

- Repository role defined in `README.md`
- AI/contributor routing defined in `AGENTS.md`
- Project mental model documented in `docs/00-START-HERE.md`
- Master project planning map created in `docs/MASTER-PLAN.md`
- Product vision and V1 direction defined in `docs/01-PRODUCT-VISION.md`
- Draft MVP / Growth / Future scope boundary created in `docs/02-SCOPE.md`
- Buyer, vendor, rider, admin, and shared-platform MVP capability boundaries mapped at foundation level
- Founder interview Round 1 completed for business model and MVP boundaries
- Founder interview Round 2 completed for operating rules, fees, COD, cancellations, settlements, delivery proof, and launch simplification
- Accepted outcomes recorded in `docs/DECISION-LOG.md`
- Hisar, Haryana confirmed as the initial one-city launch market
- Small curated set of restaurants and basic grocery suppliers confirmed for launch
- Existing independent vendors only confirmed for MVP
- Single-store cart/checkout confirmed
- Duggu rider delivery confirmed as the MVP delivery model
- Hybrid automatic rider assignment with admin override confirmed
- Cash on delivery confirmed for launch
- Scheduled ordering removed from MVP after Round 2 simplification
- Grocery inventory simplified to available/unavailable only
- Out-of-stock post-order items cancelled individually with partial prepaid refund
- Vendor acceptance required, with a 10-minute acceptance window
- Online payment charged at checkout
- Customer cancellation before acceptance refundable; post-acceptance cancellation allowed without refund in MVP
- Vendor cancellation after acceptance allowed with reason; penalties deferred
- Automatic rule-based refunds selected
- Vendor commercial model supports percentage commission plus configurable fixed/monthly/onboarding fees; launch values may be zero
- One common vendor commission rate selected for launch
- Vendor settlements weekly
- Rider earnings changed to fixed base plus per-kilometer amount
- Rider settlements weekly
- COD cash collected by rider and deposited with Duggu; wallet/netting complexity excluded
- Delivery fee and minimum order designed as admin-configurable business settings
- Broad Hisar serviceability objective confirmed
- Customer-facing support centralized through Duggu
- Vendor and rider onboarding confirmed as admin/manual for initial launch
- Mobile OTP confirmed as the preferred buyer authentication baseline
- Customer OTP selected as primary delivery proof
- Privacy-preserving customer/rider communication required; provider remains open
- Ratings/reviews excluded from MVP
- Coupons/promotional codes excluded from MVP
- Vendors can pause whole store and individual items
- Restaurant prep time uses a fixed default in MVP
- GST/invoice architecture explicitly deferred to a dedicated compliance design rather than guessed
- Duggu confirmed as the client's brand, while the underlying platform should remain cleanly reusable/white-labelable for future clients
- Enatega selected as the current frontend/product reference, subject to a deeper reuse/gap audit
- Decision recorded to build and own the backend rather than depend on Enatega's proprietary backend
- Decision recorded to keep full dark-store/quick-commerce operations outside V1 unless explicitly added
- Enatega directory frozen from product implementation changes until a formal reuse audit is completed

## Important Scope Corrections From Interview

`docs/02-SCOPE.md` must be reconciled before being marked Approved.

Important changes from the original draft include:

1. Scheduled ordering is now excluded from MVP.
2. COD is mandatory for launch.
3. Grocery inventory is availability-only.
4. Rider assignment is automatic-first with admin override.
5. Vendor and rider onboarding are manual/admin-created.
6. Mobile OTP is the buyer identity baseline.
7. Customer-facing support is centralized through Duggu.
8. Launch is specifically Hisar with a small curated vendor set.
9. Reusability/white-label readiness is a design constraint, without requiring multi-tenant SaaS in MVP.
10. Customer post-acceptance cancellation is allowed without refund in MVP.
11. Vendor acceptance timeout is 10 minutes.
12. Vendor cancellation is allowed with reason; penalties are deferred.
13. Partial grocery item cancellation leads to partial refund, not whole-order cancellation.
14. Vendor settlement is weekly.
15. Rider settlement is weekly.
16. Rider earnings are fixed base + per-kilometer amount.
17. Ratings and coupons are outside MVP.
18. OTP is the primary delivery proof.
19. GST/invoice treatment requires dedicated compliance design.

## Not Yet Done

- Reconcile `docs/02-SCOPE.md` with the accepted founder-interview decisions and mark it Approved
- Define exact delivery-fee formula and values
- Define deterministic Hisar serviceability rule
- Define minimum-order configuration scope
- Define exact vendor commission/fee values
- Define exact rider base amount, per-km rate, and distance measurement rule
- Define COD deposit/reconciliation mechanics
- Define GST/tax/invoice structure after compliance review
- Define customer-rider communication provider
- Define OTP fallback / failed-delivery proof rules
- Define payment/refund provider behavior
- Define support tooling and escalation workflow
- Define exact white-label configuration boundary
- `docs/03-NON-GOALS.md`
- `docs/04-ROADMAP.md`
- Full pinned Enatega source snapshot import
- Detailed Buyer responsibilities and workflows
- Detailed Vendor responsibilities and workflows
- Detailed Rider responsibilities and workflows
- Detailed Admin responsibilities and workflows
- Shared module specifications
- Order lifecycle
- Payment/refund lifecycle
- Delivery lifecycle
- Enatega code/reuse gap analysis
- Backend domain model
- Technical stack decision
- API contract strategy
- Database architecture
- Security model
- QA and acceptance criteria
- Delivery phases and engineering estimate

## Current Planning Priority

Continue the founder interview only on decisions that can materially change workflows, architecture, cost, or launch readiness.

The next interview round should focus on:

- order/rider dispatch edge cases
- payment gateway and COD reconciliation expectations
- serviceability and distance calculation behavior
- support/admin permissions
- catalog/menu structure
- vendor operating-hour behavior
- notification channels
- cancellation/failure edge cases
- white-label configuration boundary
- technical preferences that materially constrain architecture

After these are sufficiently resolved:

1. reconcile and approve `docs/02-SCOPE.md`
2. create `docs/03-NON-GOALS.md`
3. create `docs/04-ROADMAP.md`
4. proceed to detailed platform-area specifications

Do not dive into screen-level implementation or technical architecture before the MVP business rules are sufficiently clear.

## Session Handover Rule

At the end of every meaningful planning or implementation session:

1. Update the canonical document(s) affected.
2. Record newly accepted decisions.
3. Update this file with completed work, unresolved questions, and the next recommended task.
4. Update `docs/MASTER-PLAN.md` if the overall project direction or planning sequence changes.

A new ChatGPT or Codex session should continue by reading `AGENTS.md`, `docs/MASTER-PLAN.md`, `docs/00-START-HERE.md`, `docs/PROGRESS.md`, and `docs/DECISION-LOG.md`.
