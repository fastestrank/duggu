# Duggu — Progress

## Current Stage
Foundation planning.

The repository has been initialized as the persistent project brain for ChatGPT, Codex, and human contributors.

## Completed

- Repository role defined in `README.md`
- AI/contributor routing defined in `AGENTS.md`
- Project mental model documented in `docs/00-START-HERE.md`
- Master project planning map created in `docs/MASTER-PLAN.md`
- Initial accepted decisions recorded in `docs/DECISION-LOG.md`
- Product vision and V1 direction defined in `docs/01-PRODUCT-VISION.md`
- Enatega selected as the current frontend/product reference, subject to a deeper reuse/gap audit
- Decision recorded to build and own the backend rather than depend on Enatega's proprietary backend
- Decision recorded to model food and grocery inside one shared platform
- Decision recorded to keep full dark-store/quick-commerce operations outside V1 unless explicitly added
- Automatic Enatega overwrite/import workflow removed
- Enatega directory frozen from product implementation changes until a formal reuse audit is completed
- Rule established that any Enatega snapshot must be pinned to an explicit upstream commit and not auto-synced over Duggu changes

## Not Yet Done

- Full pinned Enatega source snapshot import
- Formal MVP scope boundary
- Buyer responsibilities and workflows
- Vendor responsibilities and workflows
- Rider responsibilities and workflows
- Admin responsibilities and workflows
- Shared module map
- Order lifecycle
- Payment/refund lifecycle
- Delivery lifecycle
- Grocery inventory depth
- Enatega code/reuse gap analysis
- Backend domain model
- Technical stack decision
- API contract strategy
- Database architecture
- Security model
- QA and acceptance criteria
- Delivery phases and engineering estimate

## Current Open Questions

The highest-priority product questions include:

1. Single-vendor cart only in MVP, or multi-vendor checkout?
2. How deep should grocery stock/inventory management go in MVP?
3. Manual vs automatic rider assignment for MVP?
4. Who can cancel at each order stage, and what happens to payment?
5. How should vendor commission and settlements work?
6. What rider earning/settlement model is required?
7. What role should scheduled delivery have in MVP?
8. Which capabilities are mandatory for initial launch versus optional growth modules?
9. Should vendor self-delivery be supported in MVP?
10. Should cash on delivery be supported in MVP?

## Next Recommended Planning Task

Create and approve `docs/02-SCOPE.md`.

That document should translate the product vision into explicit scope layers:

- MVP
- Optional / Growth
- Future / Scale

It should define scope across buyer, vendor, rider, admin, and shared platform capabilities while surfacing the open decisions that materially affect V1.

Do not dive into screen-level implementation or technical architecture before the MVP boundary is sufficiently clear.

The full Enatega snapshot can be imported as a separate pinned reference operation; it does not block product planning.

## Session Handover Rule

At the end of every meaningful planning or implementation session:

1. Update the canonical document(s) affected.
2. Record newly accepted decisions.
3. Update this file with completed work, unresolved questions, and the next recommended task.
4. Update `docs/MASTER-PLAN.md` if the overall project direction or planning sequence changes.

A new ChatGPT or Codex session should continue by reading `AGENTS.md`, `docs/MASTER-PLAN.md`, `docs/00-START-HERE.md`, `docs/PROGRESS.md`, and `docs/DECISION-LOG.md`.
