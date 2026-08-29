# Enatega Upstream Reference

- **Source repository:** `https://github.com/enatega/food-delivery-multivendor`
- **Pinned Upstream Commit:** `a03c9a9cca21d97c269ca742390b0bea7070a1ca` (`main` branch)
- **Release Reference:** `v2.0.11` / `main`
- **License:** MIT License (Copyright (c) 2023 Ninjas Code)
- **Formal Stage 4 Audit Reports:**
  - Primary Audit Report: [`docs/audits/enatega/ENATEGA-AUDIT.md`](../docs/audits/enatega/ENATEGA-AUDIT.md)
  - Component Reuse Matrix: [`docs/audits/enatega/ENATEGA-REUSE-MATRIX.md`](../docs/audits/enatega/ENATEGA-REUSE-MATRIX.md)
  - Dependency & Security Audit: [`docs/audits/enatega/ENATEGA-DEPENDENCY-LICENSE-AUDIT.md`](../docs/audits/enatega/ENATEGA-DEPENDENCY-LICENSE-AUDIT.md)
  - Visual Architecture Map: [`docs/diagrams/enatega-architecture-audit.architecture.html`](../docs/diagrams/enatega-architecture-audit.architecture.html)

## Intended use in Duggu:

- Frontend and UI design system reference
- Reusable React Native / Expo screens, PrimeReact web components, device hardware bridges (printing, sound, GPS)
- Customer, Vendor Store, Rider, and Admin frontend foundation

Duggu's canonical product requirements, architecture, and backend design live outside this directory.

**Decoupling Rule:** Enatega's proprietary backend, MongoDB schemas, and GraphQL contracts are completely discarded and must not define Duggu's owned backend architecture or API contracts.

