# Duggu Client Presentation Website Design

**Date:** 2026-08-29  
**Status:** Approved design direction; implementation pending written-spec review  
**Scope:** Isolated `presentation/` client presentation website

## Purpose

Create a premium, interactive HTML presentation that helps a non-technical business owner understand Duggu as a future operating business: the four product experiences, the order journey, the operational work behind one button, the reason for development investment, the V1 boundary, and the work required after launch.

This is a client-facing storytelling asset, not a technical documentation site and not evidence that the planned product is already fully implemented.

## Repository-grounded content boundary

The presentation must use the approved planning documents as the source of truth:

- Duggu is a planned multi-vendor food, grocery, and hyperlocal delivery platform for an initial Hisar launch.
- The four operating sides are Buyer/Customer, Vendor/Store/Restaurant, Rider/Delivery Partner, and Admin/Platform Operations.
- The approved MVP is a production-ready one-city marketplace with immediate single-store ordering, online payment or COD, required vendor acceptance, automated-first rider assignment with admin fallback, delivery proof by customer OTP, central support, availability-only grocery inventory, and weekly system-calculated/manual settlements.
- Product previews are labeled `Product Experience Preview` and use realistic sample data without implying implementation completion.
- The V1 boundary includes no dark-store or warehouse management, picker/packer workforce management, advanced route optimization, rider batching, AI recommendations, enterprise ERP integrations, multi-store checkout, exact grocery stock quantity tracking, substitution workflows, broad loyalty/promotion systems, or automated vendor/rider payouts.
- Pricing, ownership terms, provider choices, support SLAs, tax/invoice details, and other unresolved commercial or launch parameters must be shown as `To be finalized` or `Commercial confirmation required` rather than invented.
- The site must not modify or depend on `/enatega` product code.

Primary source documents: `docs/MASTER-PLAN.md`, `docs/00-START-HERE.md`, `docs/PROGRESS.md`, `docs/DECISION-LOG.md`, `docs/01-PRODUCT-VISION.md`, `docs/02-SCOPE.md`, `docs/03-NON-GOALS.md`, `docs/04-ROADMAP.md`, the four actor specifications under `docs/product/`, the requirement catalogs under `docs/requirements/`, and the canonical workflows under `docs/workflows/`.

## Visual system

### Palette

Use CSS custom properties so all color decisions remain centralized:

| Token | Value | Role |
| --- | --- | --- |
| `--ink` | `#11211F` | Primary text, deep panels, navigation |
| `--paper` | `#F8F4EB` | Page canvas and print background |
| `--marigold` | `#FFB84A` | Duggu action, highlight, active pulse |
| `--coral` | `#E9664A` | Warnings, exceptions, human urgency |
| `--teal` | `#007F7B` | Operations, delivery, positive state |
| `--mint` | `#DDEAE6` | Soft panels, maps, system context |

Use a restrained shadow/radius system: medium rounded cards for product surfaces, smaller radii for utility elements, and hairline borders to keep the page editorial rather than template-like.

### Typography

- Display: `Iowan Old Style`, `Baskerville`, `Georgia`, serif fallback.
- Body/UI: `Avenir Next`, `Helvetica Neue`, `Arial`, sans-serif fallback.
- Status/data: `ui-monospace`, `SFMono-Regular`, monospace fallback.

The display face is used for thesis headlines and section moments only. Body copy stays short, plain, and conversational.

### Layout

- Desktop: 12-column content grid, maximum readable width around 1440px, full-bleed color fields where the story needs a change of pace.
- Tablet: collapse to 6 columns and reduce device groups to a scrollable strip.
- Mobile: single-column layout with horizontal product/screen scrollers and a compact navigation drawer.
- Each major section has a stable `id` for navigation and presentation-mode slides.

### Signature interaction

The `order pulse` rail is the page’s recurring visual signature. It is a series of connected nodes that moves from `PLACE ORDER` through the business checkpoints. The same language is reused in the hero, ecosystem, admin queue, One Order section, and closing CTA. Ambient movement is paused under `prefers-reduced-motion: reduce`.

## Information architecture

The sticky navigation contains:

`Overview`, `Ecosystem`, `Customer`, `Vendor`, `Rider`, `Admin`, `One Order`, `Behind Duggu`, `Roadmap`, `Investment`, `Maintenance`, `Team`, and `FAQ`.

Major presentation sections:

1. **Overview / Hero** — Duggu thesis, Hisar launch framing, four device previews, and product-preview disclosure.
2. **Ecosystem** — interactive Buyer, Vendor, Rider, Admin, and business-service nodes surrounding Duggu Platform.
3. **Meet the Duggu Products** — shared screen-browser component with actor tabs and realistic preview states.
4. **One Order** — interactive `PLACE ORDER` walkthrough with 15 business checkpoints and a compact operator console.
5. **Customer Journey** — seven plain-language stages from serviceability to completed order.
6. **Behind Duggu** — visual business-capability cards and the “more than just an app” comparison.
7. **When Things Go Wrong** — six scenario cards covering payment, vendor, rider, item, delivery, and settlement exceptions.
8. **Why the Work Is Serious** — eight investment categories translated into outcomes.
9. **Roadmap / Hisar to growth** — completed planning foundation, current product development, launch/stabilization, and future geographic expansion.
10. **Smart V1 boundary** — explicit inclusions/exclusions framed positively.
11. **Building vs operating** — one-time product investment versus ongoing service costs.
12. **Maintenance / Team / Ownership** — normal software operations, staged team needs, and commercial confirmation placeholders.
13. **Investment** — editable-looking pricing cards with no invented amounts.
14. **FAQ / Experience an Order** — accessible accordion and a closing interactive walkthrough CTA.

## Component and interaction model

### Navigation and presentation controls

- Use `IntersectionObserver` or an equivalent scrollspy to keep the active navigation state synchronized.
- Mobile navigation opens from a button with `aria-expanded`, closes on link activation, outside click, or Escape.
- `Present` toggles a body presentation class and attempts browser fullscreen. Failure to enter fullscreen must not block presentation mode.
- Presentation mode exposes previous/next/exit controls and uses major section order as slides.
- Keyboard behavior: `F` toggles presentation, ArrowRight/Space advances, ArrowLeft goes back, Escape exits, and browser print remains available through `Ctrl/Cmd+P`.

### Ecosystem inspector

Each node is a real button. Selecting a node updates a nearby detail panel with:

- a short business-language title;
- one sentence explaining its responsibility;
- a tag identifying the surface (`Customer`, `Operations`, or `Business service`).

The center platform remains a visual hub, not a technical architecture diagram.

### Product experience browser

Store preview data in a JavaScript object keyed by actor. Each actor has at least four selectable screens and the following required content coverage:

- Customer: serviceability/location, browse/search, store/menu, cart/checkout, payment or COD, tracking/history/support.
- Vendor: new-order alert, accept/reject, preparation/ready, availability/catalog, order history, earnings/settlement/support.
- Rider: online/offline, delivery request, pickup details, navigation, COD collection, delivery confirmation, earnings.
- Admin: Today KPIs, live orders, vendors, riders, payments/refunds, COD reconciliation, settlements, support, service areas, reporting.

Every preview includes realistic Hisar-oriented sample data, INR formatting, and an unobtrusive `Product Experience Preview` label. No raw Enatega screenshots are used.

### One Order walkthrough

The primary button starts a controlled timer-driven walkthrough. Each step has:

- a number and plain-language label;
- a short explanation;
- an actor or responsibility badge;
- a pulse node that becomes active;
- an operator-console line showing what changed.

Required sequence: customer places order, address checked, store availability checked, cart validated, order created, payment/COD validated, vendor notified, vendor accepts, order prepared, rider offered delivery, rider accepts, pickup, live tracking, delivered, payment/COD reconciliation and settlement record retained.

The control must support pause/replay through the same accessible button, and the final state must show: “The customer sees one button. Duggu coordinates the entire business behind it.”

### Failure scenarios

Use six selectable scenario cards. Selecting one updates problem, platform response, and human/admin resolution. The copy must communicate protection and responsibility without making reliability promises beyond the documented workflows.

### FAQ

Use native buttons with `aria-expanded` and controlled panels. Include the business-owner questions from the brief. Answers are concise and repository-grounded; any unresolved answer is explicitly marked `To be finalized before commercial agreement / launch.`

## Content and honesty rules

- Prefer verbs a business owner recognizes: accept, prepare, deliver, refund, reconcile, support, monitor, launch.
- Keep technical architecture out of primary content. Do not use REST, WebSocket, PostgreSQL, Prisma, NestJS, idempotency, or state-machine language in the client-facing copy.
- Use `planned`, `preview`, `V1`, `growth`, and `to be finalized` labels where needed.
- Do not present placeholders as prices, contractual terms, legal ownership, or completed implementation.
- Explain maintenance as normal operating work using the vehicle-on-the-road analogy.

## Accessibility, performance, and print

- Semantic landmarks, one `h1`, logical heading hierarchy, visible `:focus-visible`, keyboard-operable controls, descriptive labels, and sufficient text contrast.
- Respect `prefers-reduced-motion`; disable transforms, pulse animations, and auto-advance timing when requested.
- Avoid image dependencies; build device screens and diagrams with HTML/CSS/SVG-like primitives so the presentation works offline and loads quickly.
- Use lazy reveal classes only for visual polish; content remains in the document and accessible without animation.
- `@media print` hides sticky controls and interactive-only affordances, expands disclosure panels, keeps section headings with content, preserves essential colors, and avoids page-breaks inside device cards and key panels.

## File boundaries

| File | Responsibility |
| --- | --- |
| `presentation/index.html` | Semantic page structure, copy, preview shells, controls, FAQ content, and data hooks. |
| `presentation/styles.css` | Visual tokens, layout, device/dashboard surfaces, motion, responsive rules, and print rules. |
| `presentation/app.js` | Navigation, mobile menu, ecosystem inspector, product preview state, order pulse walkthrough, scenario switching, FAQ, presentation mode, and reduced-motion behavior. |
| `presentation/README.md` | Local viewing, presentation shortcuts, print/PDF guidance, and the preview/implementation disclaimer. |

No production application files, `/enatega` files, dependencies, or external assets are required.

## Acceptance criteria

1. Opening `presentation/index.html` or serving `presentation/` locally presents a complete, coherent client story without broken assets or console errors.
2. Sticky navigation reaches every requested major topic, including individual Customer, Vendor, Rider, and Admin anchors.
3. Hero visibly communicates the four products and labels the device content as previews.
4. Ecosystem node selection, product screen selection, failure cards, FAQ accordions, mobile navigation, and the order walkthrough all work with mouse, keyboard, and touch.
5. The order walkthrough visibly covers every required business checkpoint and ends with the requested thesis line.
6. V1 scope, non-goals, ownership status, investment placeholders, maintenance, and team content are explicit and do not overclaim.
7. Desktop, tablet, and mobile layouts remain usable; the full-screen mode and keyboard slide controls work where the browser permits them.
8. Reduced-motion mode removes non-essential movement while preserving content and controls.
9. Print preview produces a readable proposal with interactive content expanded or represented meaningfully.
10. Browser verification covers the hero, anchors, product tabs, walkthrough completion, accordion state, presentation-mode controls, responsive screenshots, print media, reduced-motion, and console output.
