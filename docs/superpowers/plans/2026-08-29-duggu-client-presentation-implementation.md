# Duggu Client Presentation Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the existing `presentation/` prototype with a premium, repository-grounded, interactive Duggu client presentation that works as a website, fullscreen presentation, and printable proposal.

**Architecture:** Keep the presentation as an isolated static HTML/CSS/JavaScript surface. `index.html` owns semantic structure and copy, `styles.css` owns the visual system and responsive/print behavior, and `app.js` owns data-driven interactions. All preview content is local HTML/CSS; no framework, package, external asset, or `/enatega` change is required.

**Tech Stack:** Semantic HTML5, CSS custom properties/grid, vanilla JavaScript, native browser fullscreen/print APIs, Playwright through the repository’s webapp-testing helper for verification.

**Spec:** `docs/superpowers/specs/2026-08-29-duggu-client-presentation-design.md`

## Global Constraints

- Work only in `presentation/index.html`, `presentation/styles.css`, `presentation/app.js`, and `presentation/README.md`; do not modify `/enatega` or production code.
- Use the repository as the source of truth: Hisar-first, four actors, immediate single-store V1, online payment/COD, vendor acceptance, automated-first rider assignment with admin fallback, support, availability-only grocery inventory, and weekly manual settlements.
- Label all device/dashboard screens `Product Experience Preview`; never imply unfinished software is fully implemented.
- Keep client copy plain; do not expose REST, WebSocket, PostgreSQL, Prisma, NestJS, idempotency, or state-machine language in primary presentation content.
- Keep pricing, ownership terms, provider choices, support SLAs, tax/invoice details, and unresolved launch parameters marked `To be finalized` or `Commercial confirmation required`.
- Respect reduced motion, visible keyboard focus, semantic headings/landmarks, and printable output.

### Task 1: Rebuild the semantic presentation content shell

**Files:**
- Modify: `presentation/index.html` (replace the current prototype structure)
- Reference: `docs/superpowers/specs/2026-08-29-duggu-client-presentation-design.md`

**Interfaces:**
- Produces stable section IDs: `overview`, `ecosystem`, `customer`, `vendor`, `rider`, `admin`, `order-engine`, `journey`, `engine`, `failures`, `roadmap`, `expansion`, `scope`, `operating-costs`, `maintenance`, `team`, `ownership`, `investment`, `faq`, `experience-order`.
- Produces interaction hooks consumed by Task 3: `[data-ecosystem]`, `[data-actor]`, `#product-screen-list`, `#order-step-list`, `#failure-list`, `[data-faq]`, `#presentation-mode-btn`, `#mobile-menu-btn`, and `#experience-order-btn`.

- [ ] **Step 1: Replace the page shell and navigation**

Create a single semantic `header` with brand mark, desktop nav links for all requested topics, mobile menu button, `Present` button, and a print hint. Use `main` and `footer` landmarks. Keep the navigation labels short enough to fit desktop and make Customer/Vendor/Rider/Admin direct anchors into the product experience section.

- [ ] **Step 2: Add the hero and ecosystem sections**

Create the full-screen hero with the thesis “One platform connecting customers, local businesses, delivery partners and your operations team.” Add four CSS device/dashboard previews with Hisar sample data and a visible `Product Experience Preview` disclosure. Add the ecosystem node graph with interactive buttons for Customer App, Vendor App, Rider App, Admin / Operations, Payments, Support, COD, Settlements, Notifications, Delivery, and Reporting.

- [ ] **Step 3: Add the four product experience sections**

Add a shared screen-browser layout with actor tabs and a main preview panel. Include at least four screen-card hooks per actor and ensure the data labels cover the required Customer, Vendor, Rider, and Admin states from the spec. Make the Admin initial state show Today KPIs for orders, GMV, active vendors, active riders, deliveries, failed/cancelled orders, and open support tickets.

- [ ] **Step 4: Add the business storytelling sections**

Add the One Order pulse rail and step list, seven-stage Customer Journey, Behind Duggu capability cards, “what the customer sees vs what the platform manages” comparison, six failure scenarios, eight development-investment categories, roadmap, Hisar expansion visual, V1 exclusions, building-vs-operating cost split, maintenance analogy, early/growing team views, ownership confirmation matrix, editable investment placeholders, FAQ accordion items, and the closing Experience an Order CTA.

- [ ] **Step 5: Validate HTML structure before styling**

Run `python3 -c "from html.parser import HTMLParser; HTMLParser().feed(open('presentation/index.html').read()); print('HTML parsed')"`.

Expected: `HTML parsed` and exit code 0. Confirm exactly one `<h1>`, all navigation href targets have matching IDs, every interactive element is a native `button` or link, and every preview includes the `Product Experience Preview` label.

### Task 2: Implement the visual system, device surfaces, and responsive/print layout

**Files:**
- Modify: `presentation/styles.css` (replace current prototype styling)
- Reference: `docs/superpowers/specs/2026-08-29-duggu-client-presentation-design.md`

**Interfaces:**
- Consumes the section classes and data hooks from Task 1.
- Produces `.order-pulse`, `.phone-frame`, `.dashboard-frame`, `.section-reveal`, `.is-active`, `.is-open`, `.presentation-mode`, and print-media behavior consumed by Task 3 and verification.

- [ ] **Step 1: Define design tokens and base rules**

Define the ink/paper/marigold/coral/teal/mint palette, display/body/status font stacks, spacing scale, borders, radii, and shadows on `:root`. Set `box-sizing`, body defaults, anchor behavior, selection color, and visible `:focus-visible` rings.

- [ ] **Step 2: Build the editorial grid and section rhythm**

Implement the desktop 12-column layout with a readable max-width, full-bleed color bands, section eyebrow/title/dek styles, quiet rules, and intentional card density. Use `scroll-margin-top` on target sections so sticky navigation does not hide headings.

- [ ] **Step 3: Style the hero, order pulse, ecosystem, and device previews**

Create the marigold hero composition, connected pulse rail, platform hub, phone frames, vendor/rider/admin surfaces, mini maps, order cards, status chips, KPI tiles, and console rows with HTML/CSS primitives. Keep screenshots unnecessary and avoid external assets.

- [ ] **Step 4: Add motion and reveal behavior**

Use small opacity/translate reveals, pulse-node activation, card hover/focus states, and controlled progress animations. Under `@media (prefers-reduced-motion: reduce)`, set transitions/animations to near-zero, remove auto movement, and leave all content visible.

- [ ] **Step 5: Add tablet, mobile, and print styles**

At tablet widths collapse to six columns and make product screen strips horizontally scrollable. At mobile widths use a single column, hide desktop nav behind the menu button, preserve tap targets of at least 44px, and keep the hero devices usable. In `@media print`, hide sticky controls and interactive-only buttons, expand FAQ panels, preserve key colors, avoid page breaks inside key cards, and keep section headings with their content.

- [ ] **Step 6: Run CSS and asset checks**

Run `git diff --check` and `rg -n "https?://|url\\(" presentation/index.html presentation/styles.css presentation/app.js`.

Expected: no whitespace errors and no external asset URLs or font imports.

### Task 3: Implement the data-driven interactions and presentation controls

**Files:**
- Modify: `presentation/app.js` (replace current prototype behavior)
- Reference: `docs/superpowers/specs/2026-08-29-duggu-client-presentation-design.md`

**Interfaces:**
- Consumes the HTML hooks from Task 1 and CSS states from Task 2.
- Produces `window.dugguPresentation` with `togglePresentationMode()`, `goToSlide(index)`, `startOrderWalkthrough()`, and `selectProductScreen(actor, screenId)` for browser verification and future maintenance.

- [ ] **Step 1: Add data objects for ecosystem, product screens, order steps, failures, and FAQs**

Use plain JavaScript objects/arrays. Keep all sample data realistic to Hisar and INR. Include the documented rules such as single-store ordering, COD, vendor acceptance, customer OTP proof, central support, availability-only grocery inventory, and weekly manual settlements. Keep unresolved commercial answers explicitly labeled.

- [ ] **Step 2: Implement mobile menu, scrollspy, and anchor behavior**

Toggle `aria-expanded` on the mobile menu button, close on Escape/outside click/link activation, set the active nav link based on visible sections, and preserve normal browser hash navigation.

- [ ] **Step 3: Implement ecosystem and product preview selection**

Wire each ecosystem button to update title, description, and tag in the detail panel. Wire actor tabs and screen cards to update the preview heading, description, status badge, and HTML mockup state without reloading the page.

- [ ] **Step 4: Implement the One Order walkthrough**

Wire `PLACE ORDER` and `Experience an Order` to start the sequence, update the active pulse node, step detail, and operator-console row on a timer, and expose Pause/Replay behavior. On completion, show the final thesis line. Respect reduced-motion by disabling automatic timing and providing a one-step-at-a-time control.

- [ ] **Step 5: Implement failure scenarios and FAQ**

Selecting a failure card updates problem, platform response, and resolution. FAQ buttons toggle `aria-expanded` and `hidden` panels; the first question may be open on load, but all panels must be keyboard reachable.

- [ ] **Step 6: Implement fullscreen presentation mode and keyboard navigation**

Toggle `presentation-mode`, show the HUD, attempt `document.documentElement.requestFullscreen()` without treating rejection as an error, and navigate major section slides with ArrowRight/Space, ArrowLeft, Escape, and `F`. Keep the HUD buttons accessible and update the slide count.

- [ ] **Step 7: Run a syntax smoke check**

Run `node --check presentation/app.js`.

Expected: exit code 0 with no syntax errors.

### Task 4: Update presentation handoff documentation

**Files:**
- Modify: `presentation/README.md`

**Interfaces:**
- Documents the local viewing command, presentation shortcuts, print/PDF usage, and the distinction between preview screens and implemented product functionality.

- [ ] **Step 1: Replace the README with concise client-presenter guidance**

Document `python3 -m http.server 4173 --directory presentation`, the `F`, ArrowRight/Space, ArrowLeft, and Escape shortcuts, browser print/PDF, and the fact that all device/dashboard screens are illustrative previews unless separately confirmed.

- [ ] **Step 2: Check README links and commands**

Run `rg -n "python3 -m http.server|Product Experience Preview|ArrowRight|ArrowLeft|Escape|print|preview" presentation/README.md`.

Expected: all six guidance topics are present.

### Task 5: Verify the complete experience in a real browser

**Files:**
- Test: `/tmp/duggu-presentation-check.py` (temporary Playwright script, not committed)
- Inspect: `presentation/index.html`, `presentation/styles.css`, `presentation/app.js`

**Interfaces:**
- Verifies the public DOM and interaction contracts produced by Tasks 1–4.

- [ ] **Step 1: Read the server helper usage**

Run `python3 /Users/jatinbhutani/.agents/skills/webapp-testing/scripts/with_server.py --help`.

Expected: usage output describing `--server`, `--port`, and the command to run after the server is ready.

- [ ] **Step 2: Write the browser assertions**

Create a temporary synchronous Playwright script that opens `http://127.0.0.1:4173`, waits for `networkidle`, asserts the page title and one `h1`, clicks one ecosystem node and checks its detail changes, clicks Customer then Vendor screen tabs and checks the preview changes, starts the order walkthrough and waits for its completed state, opens/closes one FAQ, toggles mobile navigation at a 390px viewport, presses `f`, checks presentation mode, presses Escape, and records console errors.

- [ ] **Step 3: Run desktop and mobile verification through the helper**

Run `python3 /Users/jatinbhutani/.agents/skills/webapp-testing/scripts/with_server.py --server "python3 -m http.server 4173 --directory presentation" --port 4173 -- python3 /tmp/duggu-presentation-check.py`.

Expected: exit code 0, all assertions pass, and zero page console errors.

- [ ] **Step 4: Capture responsive evidence**

Extend the temporary script to save full-page screenshots at 1440×1000, 1024×900, and 390×844 to `/tmp/duggu-presentation-desktop.png`, `/tmp/duggu-presentation-tablet.png`, and `/tmp/duggu-presentation-mobile.png`; inspect the images for clipped text, horizontal overflow outside intended scrollers, unreadable controls, and broken device frames.

- [ ] **Step 5: Verify reduced-motion and print media**

Use Playwright’s `page.emulate_media(reduced_motion="reduce")` and `page.emulate_media(media="print")`. Assert that the page remains readable, the order walkthrough does not auto-advance under reduced motion, and FAQ answers are visible in print media.

- [ ] **Step 6: Run final repository checks**

Run `node --check presentation/app.js`, `git diff --check`, and `git status --short`.

Expected: JavaScript syntax passes, no whitespace errors, and only the intended presentation/spec/plan files are changed.

