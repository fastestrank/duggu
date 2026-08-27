# Duggu — Progress

## Current Stage
Foundation planning — MVP scope definition.

The repository is the persistent project brain for ChatGPT, Codex, and human contributors.

## Completed

- Repository role defined in `README.md`
- AI/contributor routing defined in `AGENTS.md`
- Project mental model documented in `docs/00-START-HERE.md`
- Master project planning map created in `docs/MASTER-PLAN.md`
- Initial accepted decisions recorded in `docs/DECISION-LOG.md`
- Product vision and V1 direction defined in `docs/01-PRODUCT-VISION.md`
- Draft MVP / Growth / Future scope boundary created in `docs/02-SCOPE.md`
- Buyer, vendor, rider, admin, and shared-platform MVP capability boundaries mapped at foundation level
- Nine V1 decision gates isolated in `docs/02-SCOPE.md` so they can be accepted explicitly rather than assumed
- Enatega selected as the current frontend/product reference, subject to a deeper reuse/gap audit
- Decision recorded to build and own the backend rather than depend on Enatega's proprietary backend
- Decision recorded to model food and grocery inside one shared platform
- Decision recorded to keep full dark-store/quick-commerce operations outside V1 unless explicitly added
- Automatic Enatega overwrite/import workflow removed
- Enatega directory frozen from product implementation changes until a formal reuse audit is completed
- Rule established that any Enatega snapshot must be pinned to an explicit upstream commit and not auto-synced over Duggu changes

## Current Scope Recommendations Awaiting Formal Acceptance

`docs/02-SCOPE.md` recommends the following MVP baseline:

1. Single-store cart and checkout
2. Basic store-level availability/stock rather than warehouse inventory
3. Simple rider assignment with guaranteed admin/manual fallback; no advanced dispatch requirement
4. Scheduled delivery excluded from core MVP
5. Vendor self-delivery classified Optional / Growth
6. COD included only if launch-market requirements justify the full cash-control workflow
7. Stage-based cancellation/refund behavior with exact matrix defined later
8. Basic configurable percentage vendor commission plus settlement ledger
9. Basic per-delivery rider earning plus settlement ledger

These are recommendations, not yet accepted decisions. Once accepted or changed, record them in `docs/DECISION-LOG.md` and mark the scope Approved.

## Not Yet Done

- Formal acceptance of the nine MVP decision gates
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
- Detailed grocery inventory behavior
- Enatega code/reuse gap analysis
- Backend domain model
- Technical stack decision
- API contract strategy
- Database architecture
- Security model
- QA and acceptance criteria
- Delivery phases and engineering estimate

## Current Decision Gates

See `docs/02-SCOPE.md`, section **MVP Decision Gates Requiring Formal Acceptance**.

The highest-priority gates are:

- cart/checkout model
- grocery inventory depth
- rider assignment strategy
- scheduled delivery
- vendor self-delivery
- COD
- cancellation/refund policy structure
- vendor commission/settlement baseline
- rider earning/settlement baseline

## Next Recommended Planning Task

Review and formally resolve the nine MVP decision gates in `docs/02-SCOPE.md`.

After they are accepted:

1. update `docs/DECISION-LOG.md`
2. mark `docs/02-SCOPE.md` Approved
3. create `docs/03-NON-GOALS.md`
4. create `docs/04-ROADMAP.md`
5. proceed to detailed platform-area specifications

Do not dive into screen-level implementation or technical architecture before the MVP boundary is approved.

The full Enatega snapshot can be imported as a separate pinned reference operation; it does not block product planning.

## Session Handover Rule

At the end of every meaningful planning or implementation session:

1. Update the canonical document(s) affected.
2. Record newly accepted decisions.
3. Update this file with completed work, unresolved questions, and the next recommended task.
4. Update `docs/MASTER-PLAN.md` if the overall project direction or planning sequence changes.

A new ChatGPT or Codex session should continue by reading `AGENTS.md`, `docs/MASTER-PLAN.md`, `docs/00-START-HERE.md`, `docs/PROGRESS.md`, and `docs/DECISION-LOG.md`.
