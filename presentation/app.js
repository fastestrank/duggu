/**
 * Duggu Client Presentation Website — Interactive Controller
 * Features: Order Simulator, Screen Switcher, Ecosystem Inspector, Failure Walkthrough, Presentation Mode
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initTheme();
  initPresentationMode();
  initOrderSimulator();
  initProductShowcase();
  initEcosystemInspector();
  initFailureSimulator();
  initRegionalMap();
  initFaqAccordion();
});

/* ==========================================================================
   1. Sticky Navigation & Scrollspy
   ========================================================================== */
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   2. Theme Toggle (Dark Obsidian / Light Studio)
   ========================================================================== */
function initTheme() {
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (!themeBtn) return;

  themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    themeBtn.querySelector('.theme-label').textContent = nextTheme === 'dark' ? '🌙 Dark' : '☀️ Light';
  });
}

/* ==========================================================================
   3. Presentation Mode & Keyboard Navigation
   ========================================================================== */
let presentationActive = false;
let currentSlideIndex = 0;
const slides = [];

function initPresentationMode() {
  const presBtn = document.getElementById('presentation-mode-btn');
  const hud = document.getElementById('presentation-hud');
  const sections = document.querySelectorAll('.section');

  sections.forEach(sec => slides.push(sec));

  if (presBtn) {
    presBtn.addEventListener('click', togglePresentationMode);
  }

  const prevBtn = document.getElementById('hud-prev-btn');
  const nextBtn = document.getElementById('hud-next-btn');
  const exitBtn = document.getElementById('hud-exit-btn');

  if (prevBtn) prevBtn.addEventListener('click', () => navigateSlide(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => navigateSlide(1));
  if (exitBtn) exitBtn.addEventListener('click', togglePresentationMode);

  // Keyboard hotkeys
  document.addEventListener('keydown', (e) => {
    if (e.key === 'f' || e.key === 'F') {
      if (document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        togglePresentationMode();
      }
    }
    if (presentationActive) {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        navigateSlide(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        navigateSlide(-1);
      } else if (e.key === 'Escape') {
        togglePresentationMode();
      }
    }
  });
}

function togglePresentationMode() {
  presentationActive = !presentationActive;
  document.body.classList.toggle('presentation-mode', presentationActive);
  const hud = document.getElementById('presentation-hud');
  if (hud) hud.style.display = presentationActive ? 'flex' : 'none';

  if (presentationActive) {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
    goToSlide(0);
  } else {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }
}

function navigateSlide(direction) {
  currentSlideIndex = Math.max(0, Math.min(slides.length - 1, currentSlideIndex + direction));
  goToSlide(currentSlideIndex);
}

function goToSlide(index) {
  currentSlideIndex = index;
  if (slides[index]) {
    slides[index].scrollIntoView({ behavior: 'smooth' });
    const countEl = document.getElementById('hud-slide-count');
    if (countEl) countEl.textContent = `${index + 1} / ${slides.length}`;
  }
}

/* ==========================================================================
   4. The Anchor Experience: "Place Order" 15-Stage Simulator
   ========================================================================== */
const ORDER_STEPS = [
  {
    title: "1. Customer Taps 'Place Order'",
    time: "0.0s",
    desc: "Customer in Sector 13, Hisar submits cart containing 1x Paneer Butter Masala (₹260) & 2x Butter Naan (₹80). Subtotal: ₹340.",
    badge: "Buyer App",
    icon: "📱",
    visual: "Verifying customer location within Hisar operational geofence boundary..."
  },
  {
    title: "2. Geofence & Serviceability Check",
    time: "0.2s",
    desc: "System confirms customer address is 3.2 km from 'Model Town Rasoi' and well within the active delivery boundary.",
    badge: "Location Engine",
    icon: "📍",
    visual: "Sector 13 Address: In-Service (PostGIS Polygon Match ✓)"
  },
  {
    title: "3. Merchant State & Catalog Revalidation",
    time: "0.4s",
    desc: "Engine verifies store is currently Open and all ordered items are flagged as In-Stock at approved pricing.",
    badge: "Store Engine",
    icon: "🏪",
    visual: "Store Status: OPEN • Paneer Butter Masala: In-Stock (₹260) • Butter Naan: In-Stock (₹40/ea)"
  },
  {
    title: "4. Single-Store Cart Constraint Gate",
    time: "0.6s",
    desc: "Platform validates that 100% of items belong to the same merchant to ensure single-trip fulfillment.",
    badge: "Cart Engine",
    icon: "🛒",
    visual: "Cart Validation: 100% items belong to 'Model Town Rasoi' (Single-Vendor Compliant)"
  },
  {
    title: "5. Payment Capture & Escrow Security",
    time: "1.0s",
    desc: "Prepaid online transaction of ₹340 is captured into platform escrow via secure gateway. Zero double-charge protection active.",
    badge: "Payments",
    icon: "💳",
    visual: "Payment ID: pay_hsr_882910 • Status: SUCCESS (₹340.00 in Escrow)"
  },
  {
    title: "6. Order Created & Vendor Loud Alert",
    time: "1.5s",
    desc: "Order ORD-HSR-1049 is created in database. Merchant's Android tablet sounds high-priority audio alert.",
    badge: "Order Engine",
    icon: "🔔",
    visual: "Order #1049 Dispatched to Vendor Tablet • Ringing (60s SLA Countdown)"
  },
  {
    title: "7. Vendor Accepts & Sets Preparation Time",
    time: "2.5s (T+1m)",
    desc: "Kitchen manager accepts order and enters 15-minute preparation estimate. Customer app updates with live prep progress.",
    badge: "Vendor App",
    icon: "👨‍🍳",
    visual: "Vendor Accepted! • Estimated Food Ready Time: 15 mins • Customer Notified"
  },
  {
    title: "8. Automated Rider Dispatch Broadcast",
    time: "T+5m",
    desc: "Dispatch engine identifies nearest active rider (Rider Amit, PLA Chowk, 1.1 km away) and sends a 60-second delivery offer.",
    badge: "Dispatch Engine",
    icon: "📡",
    visual: "Broadcast to Rider Amit: ₹42 Payout (Pickup: Model Town → Drop: Sector 13)"
  },
  {
    title: "9. Rider Accepts Delivery Offer",
    time: "T+6m",
    desc: "Rider Amit taps Accept within 60s. Order is locked to Amit. Turn-by-turn navigation to Model Town Rasoi begins.",
    badge: "Rider App",
    icon: "🛵",
    visual: "Rider Assigned: Amit Kumar • En Route to Restaurant (ETA: 4 mins)"
  },
  {
    title: "10. Vendor Marks 'Ready for Pickup'",
    time: "T+14m",
    desc: "Food is packed and sealed. Vendor taps 'Ready'. Rider arrives at storefront and inspects package contents.",
    badge: "Vendor App",
    icon: "📦",
    visual: "Food Packed & Tagged ORD-1049 • Handover Ready"
  },
  {
    title: "11. Secure Physical Handover & Pickup",
    time: "T+15m",
    desc: "Rider verifies item checklist and marks 'Order Picked Up'. System generates 4-digit customer delivery OTP (4819).",
    badge: "Fulfillment",
    icon: "🤝",
    visual: "Package Collected by Rider Amit • Delivery OTP Generated: [ 4 8 1 9 ]"
  },
  {
    title: "12. Live Customer GPS Tracking",
    time: "T+16m",
    desc: "Customer sees Rider Amit moving in real time on map towards Sector 13. High-precision battery-efficient tracking active.",
    badge: "Buyer App",
    icon: "🗺️",
    visual: "Live Rider Movement: Passing Dabra Chowk • 6 mins to Delivery"
  },
  {
    title: "13. Doorstep Arrival & OTP Verification",
    time: "T+23m",
    desc: "Rider arrives at customer doorstep. Customer shares secret OTP (4819). Rider enters code in app to confirm delivery.",
    badge: "Rider App",
    icon: "🔑",
    visual: "Customer OTP '4819' Verified! • Delivery Authenticated • Package Handed Over"
  },
  {
    title: "14. Instant Financial & Ledger Updates",
    time: "T+24m",
    desc: "System credits Rider Amit ₹42 (₹10 base + ₹2/km × 3.2km). Vendor earning ₹336.60 credited (1% launch commission ₹3.40 deducted).",
    badge: "Ledger Engine",
    icon: "📊",
    visual: "Rider Payout: +₹42.00 • Vendor Net: +₹336.60 • Duggu Commission: +₹3.40"
  },
  {
    title: "15. Monday Settlement Queued & Permanent Audit",
    time: "T+25m",
    desc: "All financial lines are queued for Monday automated settlement payout. Full chronological audit trail sealed permanently.",
    badge: "Admin Platform",
    icon: "🏛️",
    visual: "Order ORD-1049 COMPLETED • Immutable Audit Sealed • Settlement Batch #W34 Ready"
  }
];

let orderSimCurrentStep = 0;
let orderSimInterval = null;

function initOrderSimulator() {
  const triggerBtn = document.getElementById('btn-place-order-trigger');
  const stepContainer = document.getElementById('orch-steps-list');
  if (!triggerBtn || !stepContainer) return;

  // Render initial steps list
  renderOrderSteps();

  triggerBtn.addEventListener('click', () => {
    startOrderSimulation();
  });
}

function renderOrderSteps() {
  const container = document.getElementById('orch-steps-list');
  if (!container) return;

  container.innerHTML = ORDER_STEPS.map((step, idx) => `
    <div class="orch-step-item ${idx === 0 ? 'active' : ''}" id="orch-step-${idx}">
      <div class="orch-step-number">${idx + 1}</div>
      <div class="orch-step-body">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
          <strong>${step.title}</strong>
          <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--brand-accent);">${step.time}</span>
        </div>
        <p>${step.desc}</p>
        <span class="section-tag" style="margin: 4px 0 0 0; padding: 1px 8px; font-size: 0.68rem;">${step.badge}</span>
      </div>
    </div>
  `).join('');

  updateOrderVisual(0);
}

function startOrderSimulation() {
  const triggerBtn = document.getElementById('btn-place-order-trigger');
  if (orderSimInterval) clearInterval(orderSimInterval);

  triggerBtn.textContent = '⚡ Orchestrating Order in Real-Time...';
  triggerBtn.style.opacity = '0.9';
  orderSimCurrentStep = 0;

  advanceOrderStep();

  orderSimInterval = setInterval(() => {
    orderSimCurrentStep++;
    if (orderSimCurrentStep >= ORDER_STEPS.length) {
      clearInterval(orderSimInterval);
      triggerBtn.innerHTML = '✓ Order Successfully Delivered & Reconciled! <span style="font-size:0.9rem">(Tap to Replay)</span>';
      return;
    }
    advanceOrderStep();
  }, 2200);
}

function advanceOrderStep() {
  const items = document.querySelectorAll('.orch-step-item');
  items.forEach((item, idx) => {
    item.classList.remove('active');
    if (idx < orderSimCurrentStep) {
      item.classList.add('completed');
    } else if (idx === orderSimCurrentStep) {
      item.classList.add('active');
      item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  updateOrderVisual(orderSimCurrentStep);
}

function updateOrderVisual(stepIdx) {
  const step = ORDER_STEPS[stepIdx];
  const visualIcon = document.getElementById('orch-visual-icon');
  const visualTitle = document.getElementById('orch-visual-title');
  const visualBadge = document.getElementById('orch-visual-badge');
  const visualDesc = document.getElementById('orch-visual-desc');
  const visualConsole = document.getElementById('orch-visual-console');

  if (visualIcon) visualIcon.textContent = step.icon;
  if (visualTitle) visualTitle.textContent = step.title;
  if (visualBadge) visualBadge.textContent = step.badge;
  if (visualDesc) visualDesc.textContent = step.desc;
  if (visualConsole) visualConsole.textContent = step.visual;
}

/* ==========================================================================
   5. Product Experiences Screen Switcher (Buyer, Vendor, Rider, Admin)
   ========================================================================== */
const PRODUCT_DATA = {
  buyer: {
    title: "Customer Mobile App",
    subtitle: "Intuitive food and grocery discovery tailored for Hisar residents",
    screens: [
      { id: "b_home", name: "1. Dynamic Home & Categories", desc: "Local banners, curated restaurants, grocery shortcuts, instant delivery zones", spec: "Location: Sector 13 • Fast filters (Veg, Top Rated, ₹ Discount)" },
      { id: "b_service", name: "2. Geofence & Serviceability", desc: "Checks GPS against approved Hisar service zones before showing stores", spec: "Radius: 7.5 km from City Center • Out-of-zone alert message" },
      { id: "b_search", name: "3. Instant Search & Discovery", desc: "Search dishes, grocery SKUs, or merchant names with real-time suggestions", spec: "Query matching with category tags & pricing badges" },
      { id: "b_store", name: "4. Storefront & Menu", desc: "Model Town Rasoi menu with category tabs, prep estimates & bestsellers", spec: "Avg Prep: 20 mins • Clean Veg/Non-Veg indicators" },
      { id: "b_item", name: "5. Product Customization", desc: "Select portion size, spice levels, and permitted add-ons (Extra Butter ₹20)", spec: "Single-level modifiers • Special cooking instructions field" },
      { id: "b_cart", name: "6. Single-Store Smart Cart", desc: "Strict single-vendor cart with item counts and delivery fee calculation", spec: "Launch Delivery Fee: ₹0.00 • Item Total: ₹340.00" },
      { id: "b_checkout", name: "7. Transparent Checkout", desc: "Delivery address confirmation, contact verification & price summary", spec: "Saved addresses (Home / Work) • Delivery Notes for Rider" },
      { id: "b_pay", name: "8. Online Payment & COD", desc: "UPI, Cards, NetBanking via Razorpay/Cashfree or Cash on Delivery", spec: "Prepaid charged at checkout • COD running limit enforced" },
      { id: "b_track", name: "9. Live Order Tracking & OTP", desc: "Real-time rider map coordinates + 4-digit delivery security PIN", spec: "Driver: Amit Kumar • Secure Delivery PIN: 4819" },
      { id: "b_history", name: "10. Order History & Invoices", desc: "Chronological log of past orders with one-tap reorder & tax invoice", spec: "Order status badges: Completed • Cancelled • Refunded" },
      { id: "b_support", name: "11. Central Support Desk", desc: "In-app ticket creation for missing items, delays, or refund requests", spec: "6-state ticket lifecycle with photo evidence upload" }
    ]
  },
  vendor: {
    title: "Vendor / Merchant App",
    subtitle: "High-efficiency order intake and kitchen management for Hisar stores",
    screens: [
      { id: "v_alert", name: "1. Incoming Order Loud Alert", desc: "High-volume ringing alert with 60-second vendor acceptance countdown", spec: "Loud ringtone • Item summary & customer notes preview" },
      { id: "v_accept", name: "2. Accept / Reject with Prep Timer", desc: "Vendor accepts order and selects preparation time (10 / 20 / 30 mins)", spec: "Rejection requires mandatory reason code" },
      { id: "v_kitchen", name: "3. Kitchen Preparation Display", desc: "Live queue showing active orders sorted by target completion time", spec: "Color-coded timers (Green: On Track, Red: Urgent)" },
      { id: "v_ready", name: "4. Mark 'Ready for Pickup'", desc: "One-tap notification alerting assigned rider that food is packed", spec: "Triggers rider arrival confirmation workflow" },
      { id: "v_stock", name: "5. Out-of-Stock Item Cancellation", desc: "Declare specific unavailable grocery item; triggers automatic customer refund", spec: "Remaining order continues • Automatic refund to customer" },
      { id: "v_catalog", name: "6. Catalog & Price Governance", desc: "Toggle item availability & adjust prices within approved ±10% boundary", spec: "Audit log recorded • >10% changes require Admin approval" },
      { id: "v_status", name: "7. Store Open / Closed Toggle", desc: "Control storefront visibility; automatically pauses orders 15m before closing", spec: "Manual pause toggle for kitchen rush hours" },
      { id: "v_ledger", name: "8. Earnings & Weekly Settlements", desc: "Transparent breakdown of gross sales, 1% commission, and net bank payout", spec: "Weekly cycle (Mon-Sun) • Bank UTR transfer reference" },
      { id: "v_support", name: "9. Merchant Support Hub", desc: "Direct channel to Duggu Operations for rider issues, dispute resolution", spec: "Priority merchant escalation desk" }
    ]
  },
  rider: {
    title: "Rider / Delivery Partner App",
    subtitle: "Streamlined route navigation, cash management, and proof of delivery",
    screens: [
      { id: "r_shift", name: "1. Online / Offline Shift Toggle", desc: "Rider starts shift with battery and GPS location verification", spec: "Active shift telemetry • Fleet location broadcast" },
      { id: "r_offer", name: "2. 60-Second Delivery Offer", desc: "Broadcast offer showing pickup store, customer zone, distance, and earnings", spec: "Earnings: ₹42.00 • Distance: 3.2 km • 60s timer" },
      { id: "r_nav_store", name: "3. Navigation to Store", desc: "Integrated Google Maps routing to Model Town Rasoi with store contact", spec: "Masked calling • Store pickup instructions" },
      { id: "r_pickup", name: "4. Item Checklist & Pickup", desc: "Verify item count against merchant package before tapping 'Picked Up'", spec: "Establishes legal custody of food/goods" },
      { id: "r_nav_cust", name: "5. Navigation to Customer", desc: "Turn-by-turn routing to Sector 13 doorstep with customer delivery notes", spec: "Delivery instructions: 'Leave at gate if door locked'" },
      { id: "r_cod", name: "6. COD Cash Collection", desc: "Prompts rider for exact cash amount collected (e.g. ₹340.00)", spec: "Updates rider's running cash liability towards ₹1,000 threshold" },
      { id: "r_otp", name: "7. Customer OTP Delivery Proof", desc: "Rider inputs 4-digit customer PIN to formally complete delivery", spec: "Prevents false deliveries & disputed drop-offs" },
      { id: "r_earnings", name: "8. Shift Earnings Breakdown", desc: "Transparent accounting: ₹10 base fee + ₹2 per km route distance", spec: "Daily total: ₹460 (11 deliveries) • Weekly payout ledger" },
      { id: "r_remit", name: "9. COD Cash Remittance", desc: "Submit UPI payment or bank deposit reference to clear cash liability", spec: "Admin verification required to restore full dispatch limit" }
    ]
  },
  admin: {
    title: "Admin Command & Operations Hub",
    subtitle: "Complete operational control, financial oversight, and dispatch management",
    screens: [
      { id: "a_dash", name: "1. Today's Executive Dashboard", desc: "Live KPI monitor: Orders, GMV, Active Vendors, Active Riders, Delays", spec: "Today's GMV: ₹84,290 • Orders: 218 • Active Riders: 16" },
      { id: "a_dispatch", name: "2. Live Order Dispatch Monitor", desc: "Visual map of all active orders in Hisar with manual override controls", spec: "Color-coded order states • One-click rider reassignment" },
      { id: "a_vendors", name: "3. Merchant Management & Audits", desc: "Approve local stores, review catalogs, inspect ±10% price changes", spec: "Onboarding approvals • Commission configuration (1% default)" },
      { id: "a_riders", name: "4. Rider Fleet & Verification", desc: "Verify driver KYC, monitor online status, inspect COD cash holdings", spec: "COD threshold alerts (>₹1,000) • Shift performance" },
      { id: "a_cod", name: "5. COD Cash Reconciliation Desk", desc: "Approve rider UPI remittances, resolve deposit discrepancies", spec: "Running liability ledger • Non-overwriting correction audit" },
      { id: "a_settle", name: "6. Automated Weekly Settlement Engine", desc: "Calculates weekly Monday-Sunday payouts for all vendors and riders", spec: "Batch payout generation • Bank UTR record entry" },
      { id: "a_support", name: "7. Customer & Partner Support Desk", desc: "Manage tickets with Normal vs. Urgent SLAs, issue refunds", spec: "Role-bounded refund authorization • Ticket timeline audit" },
      { id: "a_geo", name: "8. Geofence & Service Boundaries", desc: "Define delivery polygons for Sector 13, PLA, Urban Estate, Model Town", spec: "PostGIS spatial polygons • Zone-based delivery rules" },
      { id: "a_audit", name: "9. System Audit & Compliance Trail", desc: "Immutable chronological record of every order, payment, and admin action", spec: "Who did what, when, and why • Permanent financial compliance" }
    ]
  }
};

let currentProduct = 'buyer';
let currentScreenIndex = 0;

function initProductShowcase() {
  const tabs = document.querySelectorAll('.product-tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentProduct = tab.getAttribute('data-product');
      currentScreenIndex = 0;
      renderProductExperience();
    });
  });

  renderProductExperience();
}

function renderProductExperience() {
  const data = PRODUCT_DATA[currentProduct];
  const titleEl = document.getElementById('prod-showcase-title');
  const subtitleEl = document.getElementById('prod-showcase-subtitle');
  const listEl = document.getElementById('screen-selector-list');

  if (titleEl) titleEl.textContent = data.title;
  if (subtitleEl) subtitleEl.textContent = data.subtitle;

  if (listEl) {
    listEl.innerHTML = data.screens.map((sc, idx) => `
      <button class="screen-select-item ${idx === currentScreenIndex ? 'active' : ''}" data-index="${idx}">
        <div>
          <div class="screen-select-title">${sc.name}</div>
          <div class="screen-select-desc">${sc.desc.substring(0, 45)}...</div>
        </div>
        <span style="font-size: 0.75rem; color: var(--text-muted);">&rarr;</span>
      </button>
    `).join('');

    const items = listEl.querySelectorAll('.screen-select-item');
    items.forEach(item => {
      item.addEventListener('click', () => {
        items.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        currentScreenIndex = parseInt(item.getAttribute('data-index'), 10);
        updateScreenPreview();
      });
    });
  }

  updateScreenPreview();
}

function updateScreenPreview() {
  const data = PRODUCT_DATA[currentProduct];
  const screen = data.screens[currentScreenIndex];

  const nameEl = document.getElementById('screen-meta-name');
  const descEl = document.getElementById('screen-meta-desc');
  const specEl = document.getElementById('screen-meta-spec');
  const mockupTitleEl = document.getElementById('mockup-screen-title');
  const mockupBodyEl = document.getElementById('mockup-screen-content');

  if (nameEl) nameEl.textContent = screen.name;
  if (descEl) descEl.textContent = screen.desc;
  if (specEl) specEl.textContent = screen.spec;
  if (mockupTitleEl) mockupTitleEl.textContent = screen.name;

  if (mockupBodyEl) {
    const customImgSrc = `assets/images/${currentProduct}/${screen.id}.png`;
    const vectorUi = getRichScreenVectorUi(currentProduct, screen.id, screen);

    mockupBodyEl.innerHTML = `
      <div class="screen-preview-container" style="position:relative; width:100%; height:100%; display:flex; flex-direction:column;">
        <img src="${customImgSrc}" alt="${screen.name}" class="screen-img-overlay" style="display:none; width:100%; height:100%; object-fit:cover; border-radius:4px; cursor:pointer;" onload="this.style.display='block'; this.nextElementSibling.style.display='none';" onclick="openScreenshotLightbox('${customImgSrc}', '${screen.name}')">
        <div class="vector-ui-wrapper" style="display:flex; flex-direction:column; gap:6px; height:100%;">
          ${vectorUi}
        </div>
      </div>
    `;
  }
}

function getRichScreenVectorUi(product, screenId, screen) {
  // 1. Android Status Bar for mobile apps
  const statusBar = `
    <div class="phone-status-bar">
      <span>10:42 PM</span>
      <div class="status-bar-icons">
        <span>4G</span>
        <span>📶</span>
        <span>🔋 98%</span>
      </div>
    </div>
  `;

  if (product === 'buyer') {
    return `
      ${statusBar}
      <div class="screen-app-bar">
        <div class="location-chip">📍 Sector 13, Hisar ▼</div>
        <div style="font-size:0.75rem;">🔍 🛒</div>
      </div>
      <div class="category-pills-row">
        <div class="category-pill active">🔥 Top Rated</div>
        <div class="category-pill">🍲 Thali</div>
        <div class="category-pill">🥛 Grocery</div>
        <div class="category-pill">🍰 Bakery</div>
      </div>
      <div class="food-dish-card">
        <div class="dish-img-box">🍛</div>
        <div class="dish-info">
          <div class="dish-name">Model Town Rasoi</div>
          <div style="font-size:0.62rem; color:var(--text-muted);">North Indian • 20 mins</div>
          <div class="dish-price">Paneer Butter Masala (₹260)</div>
        </div>
        <button class="btn-add-item">+ ADD</button>
      </div>
      <div class="food-dish-card">
        <div class="dish-img-box">🍞</div>
        <div class="dish-info">
          <div class="dish-name">Butter Naan (2 pcs)</div>
          <div style="font-size:0.62rem; color:var(--text-muted);">Fresh Tandoor</div>
          <div class="dish-price">₹80</div>
        </div>
        <button class="btn-add-item">+ ADD</button>
      </div>
      ${screenId === 'b_track' ? `
        <div class="map-route-visual">
          <div class="map-grid-lines"></div>
          <div class="map-pin-store">🏪 Model Town</div>
          <div class="map-pin-rider">🛵</div>
          <div class="map-pin-drop">🏠 Sector 13</div>
        </div>
        <div class="screen-card" style="background:#047857; color:white; text-align:center; padding:6px;">
          <div style="font-size:0.62rem; text-transform:uppercase;">Delivery Security PIN</div>
          <div style="font-size:1.1rem; font-weight:800; letter-spacing:4px;">4 8 1 9</div>
        </div>
      ` : `
        <div class="screen-card" style="margin-top:auto; background:var(--brand-primary); text-align:center; color:white; font-weight:700; padding:8px;">
          View Cart (2 items • ₹340) &rarr;
        </div>
      `}
    `;
  } else if (product === 'vendor') {
    return `
      ${statusBar}
      <div class="screen-app-bar" style="background:#1e293b;">
        <span style="font-weight:700; color:var(--brand-accent);">Model Town Rasoi (Kitchen)</span>
        <span style="color:var(--brand-primary-light); font-size:0.65rem;">● ONLINE</span>
      </div>
      <div class="screen-card" style="border-left: 3px solid #ef4444; background:#1e293b;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="color:var(--text-primary);">ORD-HSR-1049</strong>
          <span class="timer-pulse-badge">58s SLA</span>
        </div>
        <div style="font-size:0.68rem; color:var(--text-secondary); margin:4px 0;">
          1x Paneer Butter Masala<br>
          2x Butter Naan
        </div>
        <div style="font-size:0.62rem; color:var(--brand-primary-light);">Total Value: ₹340.00 • Sector 13</div>
      </div>
      <div style="display:flex; gap:6px; margin-top:auto;">
        <button class="btn-tool" style="flex:1; background:#ef4444; color:white; font-size:0.65rem; padding:6px; justify-content:center;">Reject</button>
        <button class="btn-cta" style="flex:2; font-size:0.65rem; padding:6px; justify-content:center;">Accept (15m Prep)</button>
      </div>
    `;
  } else if (product === 'rider') {
    return `
      ${statusBar}
      <div class="screen-app-bar" style="background:#047857;">
        <span style="font-weight:700; color:white;">Rider Partner Amit</span>
        <span style="font-size:0.65rem; color:#a7f3d0;">Shift: ₹460.00</span>
      </div>
      <div class="screen-card" style="background:rgba(249,115,22,0.12); border-color:rgba(249,115,22,0.4);">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:0.65rem; font-weight:700; color:var(--brand-accent);">⚡ NEW DELIVERY OFFER</span>
          <span style="font-size:0.75rem; font-weight:800; color:white;">₹42.00 Pay</span>
        </div>
        <div style="font-size:0.68rem; margin:6px 0;">
          Pickup: <strong>Model Town Rasoi (1.1 km)</strong><br>
          Drop: <strong>Sector 13, House #412 (2.1 km)</strong>
        </div>
        <div style="font-size:0.62rem; color:var(--text-muted);">Est. Trip: 18 mins • Customer COD: ₹0 (Prepaid)</div>
      </div>
      <div class="map-route-visual" style="height:90px;">
        <div class="map-grid-lines"></div>
        <div class="map-pin-store">🏪 Model Town</div>
        <div class="map-pin-rider">🛵</div>
        <div class="map-pin-drop">🏠 Sector 13</div>
      </div>
      <button class="btn-cta" style="width:100%; justify-content:center; padding:8px; font-size:0.75rem; background:var(--brand-accent);">
        Accept Delivery (48s) &rarr;
      </button>
    `;
  } else {
    // Admin Desktop Hub
    return `
      <div class="screen-app-bar" style="background:#0f172a; padding:6px 10px;">
        <strong style="color:var(--brand-primary-light); font-size:0.75rem;">Duggu Operations Command Center (Hisar)</strong>
        <span style="font-size:0.65rem; color:var(--text-muted);">Live Sync ● 16 Active Riders</span>
      </div>
      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px;">
        <div class="screen-card">
          <span style="font-size:0.62rem; color:var(--text-muted);">Today GMV</span>
          <strong style="display:block; color:var(--brand-primary-light); font-size:0.85rem;">₹84,290</strong>
        </div>
        <div class="screen-card">
          <span style="font-size:0.62rem; color:var(--text-muted);">Orders Active</span>
          <strong style="display:block; font-size:0.85rem;">24 / 218</strong>
        </div>
        <div class="screen-card">
          <span style="font-size:0.62rem; color:var(--text-muted);">COD Holding</span>
          <strong style="display:block; color:var(--brand-accent); font-size:0.85rem;">₹12,400</strong>
        </div>
      </div>
      <div class="screen-card" style="font-family:var(--font-mono); font-size:0.65rem;">
        <div style="color:var(--brand-primary-light); font-weight:700; margin-bottom:4px;">DISPATCH QUEUE</div>
        ORD-1049: Model Town → Sector 13 [Rider Amit En Route]<br>
        ORD-1048: Urban Estate II → PLA [Food Preparing - 8m]<br>
        ORD-1047: Dabra Chowk → Sector 14 [Delivered (OTP 9120)]
      </div>
    `;
  }
}

function openScreenshotLightbox(imgSrc, title) {
  const modal = document.getElementById('screenshot-lightbox-modal');
  const imgEl = document.getElementById('lightbox-img-el');
  const titleEl = document.getElementById('lightbox-title-el');

  if (modal && imgEl && titleEl) {
    imgEl.src = imgSrc;
    titleEl.textContent = title;
    modal.style.display = 'flex';
  }
}

function closeScreenshotLightbox() {
  const modal = document.getElementById('screenshot-lightbox-modal');
  if (modal) modal.style.display = 'none';
}

/* ==========================================================================
   6. Ecosystem Inspector
   ========================================================================== */
const ECOSYSTEM_INFO = {
  center: {
    title: "Duggu Core Business Platform",
    desc: "The central brain coordinating business logic, state machines, automated dispatch, payment escrows, and financial ledgers across Hisar."
  },
  buyer: {
    title: "Buyer Android Application",
    desc: "Customer touchpoint for store discovery, smart single-store cart, seamless checkout (Online/COD), live GPS tracking, and in-app support."
  },
  vendor: {
    title: "Vendor Android Application",
    desc: "Merchant portal for instant order alerts, kitchen prep management, catalog availability toggles, ±10% price guardrails, and earnings ledgers."
  },
  rider: {
    title: "Rider Android Application",
    desc: "Delivery partner tool with 60-second broadcast offers, turn-by-turn navigation, COD cash collection, customer OTP verification, and mileage pay."
  },
  admin: {
    title: "Admin Operations Web Dashboard",
    desc: "Central control tower for real-time dispatch monitoring, merchant KYC, COD cash audits, weekly settlement generation, and support escalation."
  },
  pay: {
    title: "Payment Gateway & Escrow",
    desc: "Seamless integration with Razorpay/Cashfree. Captures money into escrow, triggers instant automated refunds on cancellation, and prevents double charges."
  },
  dispatch: {
    title: "Automated Dispatch Engine",
    desc: "Sequentially broadcasts 60-second offers to nearest eligible riders. Falls back gracefully to Admin intervention if unaccepted."
  },
  cod: {
    title: "COD Liability & Cash Reconciliation",
    desc: "Maintains running cash liability for riders with ₹1,000 threshold, UPI deposit verification, and automatic recovery from weekly earnings."
  },
  settle: {
    title: "Automated Weekly Settlements",
    desc: "Executes Monday-to-Sunday financial reconciliation. Generates transparent payouts for vendors (minus 1% commission) and riders with UTR references."
  },
  support: {
    title: "Centralized Support Desk",
    desc: "6-state ticket lifecycle handling customer, merchant, and rider exceptions. Protects personal phone numbers with in-app communication."
  },
  reporting: {
    title: "Operational & Financial Reporting",
    desc: "Real-time analytics on GMV, order volume, cancellation rates, merchant fulfillment speeds, and fleet utilization."
  }
};

function initEcosystemInspector() {
  const nodes = document.querySelectorAll('.ecosystem-node, .ecosystem-center, .engine-chip');
  const titleEl = document.getElementById('eco-detail-title');
  const descEl = document.getElementById('eco-detail-desc');

  nodes.forEach(node => {
    node.addEventListener('click', () => {
      nodes.forEach(n => n.classList.remove('active'));
      node.classList.add('active');

      const target = node.getAttribute('data-eco');
      const info = ECOSYSTEM_INFO[target];
      if (info && titleEl && descEl) {
        titleEl.textContent = info.title;
        descEl.textContent = info.desc;
      }
    });
  });
}

/* ==========================================================================
   7. Failure & Exception Scenarios Simulator
   ========================================================================== */
const FAILURE_DATA = [
  {
    title: "1. Customer Paid Online, But App Crashed",
    problem: "The customer's bank account was debited ₹340, but their phone died before order confirmation.",
    solution: "Escrow Protection & Auto-Recovery",
    resolution: "The payment gateway webhook confirms the capture to Duggu backend. The backend matches the idempotency token, confirms Order ORD-1049, and sends an immediate SMS confirmation with tracking link. Zero double-charges, zero lost money."
  },
  {
    title: "2. Vendor Does Not Respond for 10 Minutes",
    problem: "A restaurant is overwhelmed with offline customers and ignores the incoming order tablet.",
    solution: "Admin Escalation & Auto-Refund Gate",
    resolution: "At T+10 minutes of non-response, an Urgent Alert sounds on the Admin Dashboard. Admin contacts vendor. If still unaddressed at T+20 minutes, Duggu automatically cancels the order and issues a 100% full online refund to the customer."
  },
  {
    title: "3. No Rider Available in Hisar at Peak Hour",
    problem: "All local riders are busy; 3 consecutive 60-second broadcast offers expire without acceptance.",
    solution: "Admin Dispatch Override & T+15m Safety Cancel",
    resolution: "System alerts Operations Admin to manually assign a standby fleet partner. If no rider can be secured by T+15 minutes post-vendor acceptance, the order is automatically cancelled with full refund before food spoils."
  },
  {
    title: "4. Rider Collects ₹340 COD Cash and Goes Offline",
    problem: "A delivery partner collects cash from customer and fails to report to the hub or deposit funds.",
    solution: "₹1,000 Threshold Gate & Weekly Settlement Recovery",
    resolution: "Customer OTP verification establishes legal proof of cash collection. The ₹340 is added to rider's running liability. If liability exceeds ₹1,000, dispatch blocks new orders. Unremitted cash is automatically recovered from weekly delivery payouts."
  },
  {
    title: "5. Customer Cancels After Food is Cooked & Picked Up",
    problem: "Customer changes their mind after rider has already collected the meal from Model Town Rasoi.",
    solution: "Policy Protection: Zero Refund by Default",
    resolution: "In-app direct cancellation is disabled once food is picked up. Customer must contact Support. To protect the vendor's food cost, no refund is granted by default, and food is returned to store where practical."
  },
  {
    title: "6. Customer Reports 1 Missing Grocery Item (Out of 5)",
    problem: "Customer ordered 5 grocery items; vendor was missing Amul Butter (₹60) and fulfilled remaining 4.",
    solution: "Item-Level Partial Refund Without Order Cancellation",
    resolution: "Vendor flags missing SKU in vendor app. Duggu instantly processes a partial ₹60 refund to customer's payment method. The remaining ₹280 of groceries is delivered normally without cancelling the entire basket."
  }
];

function initFailureSimulator() {
  const listEl = document.getElementById('failure-menu-list');
  if (!listEl) return;

  listEl.innerHTML = FAILURE_DATA.map((item, idx) => `
    <button class="failure-menu-item ${idx === 0 ? 'active' : ''}" data-index="${idx}">
      <span class="failure-status-badge">Edge Case</span>
      <strong style="font-size: 0.88rem; color: var(--text-primary);">${item.title}</strong>
    </button>
  `).join('');

  const buttons = listEl.querySelectorAll('.failure-menu-item');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const idx = parseInt(btn.getAttribute('data-index'), 10);
      updateFailureDisplay(idx);
    });
  });

  updateFailureDisplay(0);
}

function updateFailureDisplay(idx) {
  const data = FAILURE_DATA[idx];
  const titleEl = document.getElementById('failure-display-title');
  const probEl = document.getElementById('failure-display-problem');
  const solEl = document.getElementById('failure-display-solution');
  const resEl = document.getElementById('failure-display-resolution');

  if (titleEl) titleEl.textContent = data.title;
  if (probEl) probEl.textContent = data.problem;
  if (solEl) solEl.textContent = data.solution;
  if (resEl) resEl.textContent = data.resolution;
}

/* ==========================================================================
   8. Regional Scaling Map (Hisar & Haryana Expansion)
   ========================================================================== */
const CITY_DATA = {
  hisar: {
    name: "Hisar, Haryana (Launch Hub)",
    desc: "Primary launch city: Curated restaurants, grocery stores, and Duggu rider fleet across Sector 13, Model Town, PLA, and Urban Estate II.",
    stats: "Population: ~350,000 • Launch Radius: 7.5 km • Ready for Pilot"
  },
  hansi: {
    name: "Hansi (Phase 2 Expansion)",
    desc: "26 km from Hisar. Zero software changes required—simply configure new delivery polygon geofence and onboard local merchants.",
    stats: "Population: ~100,000 • Multi-zone scalable • 3-day activation"
  },
  sirsa: {
    name: "Sirsa (Phase 2 Expansion)",
    desc: "High-potential western Haryana market. Duggu's single-vendor commerce engine and configurable commission rates apply seamlessly.",
    stats: "Population: ~200,000 • Autonomous fleet management ready"
  },
  rohtak: {
    name: "Rohtak (Phase 3 Regional Scale)",
    desc: "Major institutional and commercial hub. Handles multi-zone concurrent orders without changing database or application code.",
    stats: "Population: ~400,000 • High order density target"
  }
};

function initRegionalMap() {
  const pins = document.querySelectorAll('.city-pin');
  const nameEl = document.getElementById('map-city-name');
  const descEl = document.getElementById('map-city-desc');
  const statsEl = document.getElementById('map-city-stats');

  pins.forEach(pin => {
    pin.addEventListener('click', () => {
      pins.forEach(p => p.classList.remove('selected'));
      pin.classList.add('selected');

      const city = pin.getAttribute('data-city');
      const data = CITY_DATA[city];
      if (data && nameEl && descEl && statsEl) {
        nameEl.textContent = data.name;
        descEl.textContent = data.desc;
        statsEl.textContent = data.stats;
      }
    });
  });
}

/* ==========================================================================
   9. FAQ Accordion System (21 Executive Questions)
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });
}
