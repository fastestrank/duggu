/**
 * Duggu client presentation controller.
 * All content below is illustrative, Hisar-oriented preview material.
 */
(function () {
  'use strict';

  const ECOSYSTEM = {
    customer: { tag: 'Customer', title: 'Start with one clear order.', description: 'Customers choose a local store, select items, choose online payment or COD, and follow delivery progress.' },
    vendor: { tag: 'Operations', title: 'Let the local business accept and prepare.', description: 'Model Town Rasoi can review a new order, accept it, set a preparation estimate, and manage item availability.' },
    rider: { tag: 'Operations', title: 'Make the delivery responsibility visible.', description: 'Delivery partners choose when to go online, receive offers, confirm pickup, collect COD where needed, and confirm delivery with the customer OTP.' },
    admin: { tag: 'Operations', title: 'Give operations one practical view.', description: 'The operations team can monitor live orders, exceptions, support, COD responsibility, and weekly settlement records.' },
    payments: { tag: 'Business service', title: 'Support online payment or COD.', description: 'The customer selects a payment route; exact provider and commercial terms remain to be finalized before launch.' },
    support: { tag: 'Operations', title: 'Keep a human support path.', description: 'Customer, vendor, rider, and payment exceptions can be recorded and followed through central support.' },
    cod: { tag: 'Operations', title: 'Track cash responsibility.', description: 'COD deliveries retain a clear record for the rider and operations team to review and reconcile.' },
    settlements: { tag: 'Business service', title: 'Retain weekly settlement records.', description: 'The planned V1 calculates weekly settlement records; the actual payout process and commercial terms remain to be finalized.' },
    notifications: { tag: 'Business service', title: 'Tell each owner when action is needed.', description: 'Order, acceptance, pickup, delivery, and support updates reach the relevant person at the relevant point.' },
    delivery: { tag: 'Operations', title: 'Coordinate the handoff from store to customer.', description: 'Riders are offered deliveries after vendor acceptance, with operations recovery if the normal offer flow needs attention.' },
    reporting: { tag: 'Operations', title: 'Turn activity into an operating view.', description: 'Planned reporting helps the team review orders, vendors, riders, exceptions, and growth decisions for Hisar.' },
  };

  const PRODUCT_SCREENS = {
    customer: {
      location: { status: 'Service area check', title: 'Serviceability in Sector 13', description: 'A Sector 13 address is checked against the planned Hisar delivery area before the customer starts an order.' },
      browse: { status: 'Discover local stores', title: 'Browse and search local stores', description: 'The customer sees restaurants and grocery stores serving the selected Hisar address.' },
      store: { status: 'One-store cart', title: 'Model Town Rasoi', description: 'Paneer Butter Masala at ₹260 and Butter Naan at ₹40 are shown as available from one local store.' },
      checkout: { status: 'Checkout choice', title: 'Checkout for one order', description: 'The customer confirms the delivery address and chooses online payment or COD for the single-store order.' },
      tracking: { status: 'Delivery progress', title: 'Track delivery and get help', description: 'The customer can follow the order, review history, and reach central support if an exception needs attention.' },
    },
    vendor: {
      alert: { status: 'New order', title: 'New order from Sector 13', description: 'Model Town Rasoi receives an order alert with the items, delivery address area, and the need to accept or reject.' },
      accept: { status: 'Vendor decision', title: 'Accept with a preparation estimate', description: 'The vendor confirms that the order can be prepared, or rejects it so the customer and operations team can follow the right next step.' },
      ready: { status: 'Pickup ready', title: 'Prepare and mark ready', description: 'The vendor marks the packed order ready so rider pickup can be coordinated.' },
      availability: { status: 'Availability only', title: 'Manage available catalog items', description: 'V1 lets the vendor mark items available or unavailable; exact stock quantities and substitutions are not part of the planned launch scope.' },
      settlements: { status: 'Weekly record', title: 'Order history and settlement records', description: 'The vendor reviews order history, earnings information, and system-calculated weekly settlement records. Payout terms remain to be finalized.' },
    },
    rider: {
      shift: { status: 'Shift status', title: 'Choose online or offline', description: 'A rider chooses when to receive delivery offers in the planned Hisar service area.' },
      offer: { status: 'Delivery offer', title: 'Review a delivery request', description: 'The rider sees pickup, drop area, and expected delivery context before accepting the offer.' },
      pickup: { status: 'Pickup handoff', title: 'Pickup details and route guidance', description: 'The rider goes to Model Town Rasoi, confirms the handoff, and begins the delivery.' },
      cod: { status: 'COD responsibility', title: 'Record COD collection', description: 'For a COD order, the rider has a clear cash responsibility record for later operations review.' },
      confirmation: { status: 'Delivery confirmed', title: 'Confirm delivery with customer OTP', description: 'The customer OTP provides the planned delivery proof, after which earnings and delivery records can be updated.' },
    },
    admin: {
      today: { status: 'Today in Hisar', title: 'Today in Hisar', description: 'A planned operations starting view: orders, GMV, active vendors and riders, deliveries, exceptions, and open support work.' },
      'live-orders': { status: 'Operations recovery', title: 'Live orders and rider recovery', description: 'Operations can identify orders that need attention when a rider offer, pickup, or delivery does not progress as expected.' },
      finance: { status: 'Finance review', title: 'Payments, refunds and COD review', description: 'The planned view brings payment, refund, and COD reconciliation work together without promising a specific provider workflow.' },
      settlement: { status: 'Weekly records', title: 'Settlements and support', description: 'Operations reviews weekly settlement records and open support work. Payout responsibility and terms are commercial confirmation required.' },
      growth: { status: 'Hisar operations', title: 'Vendors, service areas and reporting', description: 'The team reviews local businesses, service areas, and practical reporting before measured growth decisions.' },
    },
  };

  const PREVIEW_VISUALS = {
    customer: {
      location: { top: 'Good evening, Simran', badge: 'Serviceable', rows: [['Deliver to', 'Sector 13, Hisar'], ['Typical time', '25–35 min']], action: 'Explore nearby stores' },
      browse: { top: 'Near Sector 13', badge: '12 stores nearby', rows: [['Model Town Rasoi', 'North Indian · 25 min'], ['Fresh Basket', 'Grocery · 30 min'], ['Chai Junction', 'Snacks · 20 min']], action: 'Search stores' },
      store: { top: 'Model Town Rasoi', badge: 'Open · 25–35 min', rows: [['Paneer Butter Masala', '₹260'], ['Butter Naan', '₹40'], ['Paneer thali', '₹340']], action: 'Add to cart' },
      checkout: { top: 'Your order', badge: '1 store · 3 items', rows: [['Items', '₹340'], ['Delivery', 'Calculated at checkout'], ['Payment', 'Online payment or COD']], action: 'Place order' },
      tracking: { top: 'Order ORD-HSR-1049', badge: 'On the way', map: true, rows: [['Model Town Rasoi', 'Picked up'], ['Aarav · Rider', 'Arriving in 12 min']], action: 'Get help' },
    },
    vendor: {
      alert: { top: 'Model Town Rasoi', badge: 'New order', rows: [['ORD-HSR-1049', '₹340 · COD'], ['Sector 13', 'Delivery area'], ['Items', '3 items']], action: 'Review order' },
      accept: { top: 'ORD-HSR-1049', badge: 'Your decision', rows: [['Customer', 'Sector 13, Hisar'], ['Items', 'Paneer thali + 2'], ['Prep estimate', '25 minutes']], action: 'Accept order' },
      ready: { top: 'Kitchen queue', badge: 'Preparing', rows: [['ORD-HSR-1049', 'Accepted'], ['Pickup', 'Rider to be assigned'], ['Next', 'Mark ready for pickup']], action: 'Mark ready' },
      availability: { top: 'Catalog availability', badge: 'Live for customers', rows: [['Paneer thali', 'Available'], ['Butter Naan', 'Available'], ['Seasonal lassi', 'Unavailable']], action: 'Save availability' },
      settlements: { top: 'Vendor workspace', badge: 'Weekly record', rows: [['This week', '₹12,480'], ['Orders', '42 completed'], ['Settlement', 'Review record']], action: 'Open settlement' },
    },
    rider: {
      shift: { top: 'Good evening, Rohan', badge: 'Offline', rows: [['Hisar service area', 'Ready when you are'], ['Today', '₹380 earned'], ['Deliveries', '9 completed']], action: 'Go online' },
      offer: { top: 'New delivery offer', badge: '₹42 estimated', map: true, rows: [['Pickup', 'Model Town Rasoi'], ['Drop', 'Sector 13, Hisar'], ['Distance', '3.2 km']], action: 'Accept delivery' },
      pickup: { top: 'Pickup details', badge: 'Navigate to store', map: true, rows: [['Store', 'Model Town Rasoi'], ['Order', 'ORD-HSR-1049'], ['Next', 'Confirm pickup']], action: 'Confirm pickup' },
      cod: { top: 'Payment responsibility', badge: 'COD · ₹340', rows: [['Order', 'ORD-HSR-1049'], ['Collect from', 'Customer at delivery'], ['Record', 'Cash responsibility']], action: 'Record collection' },
      confirmation: { top: 'Delivery complete', badge: 'OTP confirmed', rows: [['Customer', 'Simran · Sector 13'], ['Order', 'ORD-HSR-1049'], ['Earnings', '₹42 added']], action: 'View earnings' },
    },
    admin: {
      today: { top: 'Duggu Operations', badge: 'Today · Hisar', metrics: [['48', 'Orders'], ['₹18,640', 'GMV'], ['12', 'Vendors'], ['8', 'Riders']], rows: [['ORD-HSR-1049', 'On the way'], ['ORD-HSR-1048', 'Needs rider'], ['5 support tickets', 'Open']], action: 'Open live orders' },
      'live-orders': { top: 'Live operations', badge: '3 need attention', metrics: [['31', 'Deliveries'], ['8', 'Riders'], ['3', 'Exceptions'], ['5', 'Tickets']], rows: [['ORD-HSR-1049', 'Rider en route'], ['ORD-HSR-1045', 'Rider recovery'], ['ORD-HSR-1038', 'Vendor confirmation']], action: 'Review exceptions' },
      finance: { top: 'Money and records', badge: 'Review queue', metrics: [['₹18,640', 'GMV'], ['₹340', 'COD'], ['2', 'Refunds'], ['5', 'Open items']], rows: [['Online payments', 'Recorded'], ['COD responsibility', 'Rider review'], ['Refund path', 'Support review']], action: 'Open finance' },
      settlement: { top: 'Settlements and support', badge: 'Weekly records', metrics: [['42', 'Vendor orders'], ['₹12,480', 'Vendor record'], ['9', 'Rider trips'], ['5', 'Tickets']], rows: [['Vendor settlement', 'Calculated record'], ['Rider earnings', 'Ready to review'], ['Support', '5 open tickets']], action: 'Review records' },
      growth: { top: 'Hisar operations', badge: 'Control centre', metrics: [['12', 'Vendors'], ['4', 'Zones'], ['8', 'Riders'], ['7', 'Reports']], rows: [['Service areas', 'Manage coverage'], ['Catalogs', 'Review availability'], ['Reporting', 'Open weekly view']], action: 'Open reporting' },
    },
  };

  const ORDER_STEPS = [
    ['Customer places order', 'Buyer', 'A Sector 13 customer chooses items from one local store.'],
    ['Address checked', 'Platform', 'The address is checked against the planned Hisar delivery area.'],
    ['Store availability checked', 'Platform', 'Model Town Rasoi is open and the selected items are available.'],
    ['Cart validated', 'Platform', 'The cart stays with one store for one delivery journey.'],
    ['Order created', 'Platform', 'The order gets a clear operational record for the people who need to act.'],
    ['Payment or COD validated', 'Payments', 'The selected online payment or COD route is recorded for this order.'],
    ['Vendor notified', 'Vendor', 'Model Town Rasoi receives the new order for review.'],
    ['Vendor accepts', 'Vendor', 'The vendor accepts and shares a preparation estimate.'],
    ['Order prepared', 'Vendor', 'The packed order is marked ready for pickup.'],
    ['Rider offered delivery', 'Delivery', 'A delivery offer is sent after vendor acceptance; operations can step in if needed.'],
    ['Rider accepts', 'Rider', 'A rider accepts responsibility for the delivery request.'],
    ['Pickup', 'Rider', 'The rider confirms pickup from the vendor.'],
    ['Live tracking', 'Customer', 'The customer can follow delivery progress and contact support if needed.'],
    ['Delivered', 'Rider', 'The customer OTP confirms the planned delivery proof.'],
    ['Reconcile and retain settlement record', 'Operations', 'Payment or COD responsibility and the weekly settlement record remain available for operations review.'],
  ].map(function (step, index) {
    return { number: index + 1, title: step[0], actor: step[1], description: step[2], console: 'Checkpoint ' + String(index + 1).padStart(2, '0') + ': ' + step[2] };
  });

  const ORDER_ACTORS = {
    customer: { label: 'Customer', initial: 'Ready to browse', end: 'Order history retained' },
    vendor: { label: 'Vendor', initial: 'Waiting for order', end: 'Settlement record retained' },
    rider: { label: 'Rider', initial: 'Waiting for delivery', end: 'Earnings record updated' },
    admin: { label: 'Admin / Operations', initial: 'Watching the business', end: 'Order closed for review' },
  };

  function orderActorForStep(step) {
    if (!step) return 'admin';
    if (step.actor === 'Buyer' || step.actor === 'Customer') return 'customer';
    if (step.actor === 'Vendor') return 'vendor';
    if (step.actor === 'Rider') return 'rider';
    return 'admin';
  }

  function orderActorState(actor, index) {
    if (index < 0) return ORDER_ACTORS[actor].initial;
    if (index >= ORDER_STEPS.length - 1) return ORDER_ACTORS[actor].end;
    if (actor === 'customer') return index < 6 ? 'Checking your order' : index < 9 ? 'Store is preparing' : index < 13 ? 'Rider is on the way' : 'Delivery proof pending';
    if (actor === 'vendor') return index < 6 ? 'Waiting for order' : index < 9 ? 'Preparing the order' : 'Ready for rider pickup';
    if (actor === 'rider') return index < 10 ? 'Waiting for delivery offer' : index < 11 ? 'Offer received' : index < 12 ? 'Delivery accepted' : index < 13 ? 'Order picked up' : 'At customer';
    return index < 6 ? 'Validating order' : index < 9 ? 'Vendor accepted' : index < 12 ? 'Rider delivery' : index < 14 ? 'Live delivery' : 'Records retained';
  }

  function renderOrderMockups(index) {
    const activeActor = orderActorForStep(ORDER_STEPS[index]);
    qsa('[data-order-mockup]').forEach(function (card) {
      const actor = card.dataset.orderMockup;
      const active = actor === activeActor;
      card.classList.toggle('is-active', active);
      const status = qs('[data-order-mockup-status]', card);
      if (status) status.textContent = orderActorState(actor, index);
      const mockup = qs('.order-mockup', card);
      if (mockup) {
        const heading = orderActorState(actor, index);
        const stepName = index >= 0 && ORDER_STEPS[index] ? ORDER_STEPS[index].title : 'Order is ready to begin';
        mockup.setAttribute('aria-label', ORDER_ACTORS[actor].label + ': ' + heading);
        const activeLine = qs('.mockup-live-state', mockup);
        if (activeLine) activeLine.textContent = stepName;
        else {
          const line = document.createElement('span'); line.className = 'mockup-live-state'; line.textContent = stepName; mockup.insertBefore(line, mockup.querySelector('.mockup-button'));
        }
      }
    });
  }

  const FAILURES = {
    payment: { title: 'Payment needs reconciliation', response: 'Preserve the order and payment records for review instead of assuming the customer was charged or the order is safe to fulfil.', resolution: 'Support or operations follows the documented refund or recovery route. Commercial confirmation required for any service-level commitment.' },
    vendor: { title: 'Vendor cannot accept', response: 'The order does not move ahead as accepted. The customer and operations view can show that the vendor decision needs a next step.', resolution: 'Support or operations follows the documented cancellation and applicable refund route.' },
    rider: { title: 'No rider is secured', response: 'The normal rider offer flow is visible to operations so an exception is not hidden from the team.', resolution: 'Operations uses the planned fallback process and keeps the customer informed where appropriate. Exact service commitments are to be finalized.' },
    item: { title: 'An item is unavailable', response: 'V1 uses availability controls rather than stock quantities or substitution workflows, so the issue is made clear early.', resolution: 'The vendor and support path follow the documented item cancellation or whole-order cancellation and applicable refund outcome.' },
    delivery: { title: 'Customer is unavailable at delivery', response: 'The rider has a recorded delivery attempt and the customer support path remains available.', resolution: 'Operations follows the documented delivery exception process. Return, fee, and service policy details are to be finalized before launch.' },
    settlement: { title: 'Settlement needs review', response: 'Weekly calculated records retain the information needed to review vendor or rider amounts and COD responsibility.', resolution: 'Operations reviews the record before any manual payout. Payout timing and commercial ownership remain to be finalized.' },
  };

  const state = { slides: [], currentSlide: 0, presentation: false, presentationTrigger: null, orderIndex: -1, orderTimer: null, orderRunning: false, orderComplete: false, reducedMotion: false };
  const isEditable = function (element) { return element && /^(INPUT|TEXTAREA|SELECT)$/i.test(element.tagName); };
  const qs = function (selector, root) { return (root || document).querySelector(selector); };
  const qsa = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };

  function reducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function setActiveNavigation(id) {
    qsa('.nav-link').forEach(function (link) {
      const active = link.getAttribute('href') === '#' + id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
  }

  function closeMobileMenu() {
    const button = document.getElementById('mobile-menu-btn');
    const navigation = document.getElementById('primary-navigation');
    if (button) button.setAttribute('aria-expanded', 'false');
    if (navigation) navigation.classList.remove('is-open');
    if (document.body) document.body.classList.remove('nav-open', 'menu-open');
  }

  function initNavigation() {
    const menuButton = document.getElementById('mobile-menu-btn');
    const navigation = document.getElementById('primary-navigation');
    if (menuButton && navigation) {
      menuButton.addEventListener('click', function () {
        const open = menuButton.getAttribute('aria-expanded') !== 'true';
        menuButton.setAttribute('aria-expanded', String(open));
        navigation.classList.toggle('is-open', open);
        document.body.classList.toggle('nav-open', open);
      });
      navigation.addEventListener('click', function (event) { if (event.target.closest('a')) closeMobileMenu(); });
      document.addEventListener('click', function (event) { if (menuButton.getAttribute('aria-expanded') === 'true' && !navigation.contains(event.target) && !menuButton.contains(event.target)) closeMobileMenu(); });
    }
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape') closeMobileMenu(); });
    const printButton = document.getElementById('print-btn');
    if (printButton) printButton.addEventListener('click', function () { window.print(); });

    const sections = qsa('[data-presentation-section]');
    const updateFromScroll = function () {
      let active = sections[0];
      sections.forEach(function (section) { if (section.getBoundingClientRect().top <= window.innerHeight * 0.38) active = section; });
      if (active) setActiveNavigation(active.id);
    };
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(function (entries) {
        const visible = entries.filter(function (entry) { return entry.isIntersecting; }).sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; })[0];
        if (visible) setActiveNavigation(visible.target.id);
      }, { rootMargin: '-20% 0px -58% 0px', threshold: [0.01, 0.4] });
      sections.forEach(function (section) { observer.observe(section); });
    } else {
      window.addEventListener('scroll', updateFromScroll, { passive: true });
      updateFromScroll();
    }
  }

  function selectEcosystem(key) {
    const item = ECOSYSTEM[key];
    if (!item) return false;
    const panel = qs('[data-ecosystem-detail]');
    if (panel) {
      const tag = qs('.section-tag', panel); const title = qs('h3', panel); const description = qs('p:not(.section-tag)', panel);
      if (tag) tag.textContent = item.tag;
      if (title) title.textContent = item.title;
      if (description) description.textContent = item.description;
    }
    qsa('[data-ecosystem]').forEach(function (button) {
      const active = button.dataset.ecosystem === key;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    return true;
  }

  function initEcosystem() {
    qsa('[data-ecosystem]').forEach(function (button) { button.addEventListener('click', function () { selectEcosystem(button.dataset.ecosystem); }); });
    selectEcosystem('customer');
  }

  function normalizedScreenId(actor, screenId) {
    const prefix = actor + '-';
    return String(screenId || '').indexOf(prefix) === 0 ? String(screenId).slice(prefix.length) : String(screenId || '');
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character];
    });
  }

  function renderProductPreview(actor, id, panel, content) {
    const visual = PREVIEW_VISUALS[actor] && PREVIEW_VISUALS[actor][id];
    if (!visual || !panel) return;
    const isAdmin = actor === 'admin';
    const rows = (visual.rows || []).map(function (row) {
      return '<div class="mockup-row"><span>' + escapeHtml(row[0]) + '</span><strong>' + escapeHtml(row[1]) + '</strong></div>';
    }).join('');
    const metrics = (visual.metrics || []).map(function (metric) {
      return '<div><strong>' + escapeHtml(metric[0]) + '</strong><span>' + escapeHtml(metric[1]) + '</span></div>';
    }).join('');
    const map = visual.map ? '<div class="mockup-map"><span class="map-road road-one"></span><span class="map-road road-two"></span><span class="map-pin pin-start"></span><span class="map-pin pin-end"></span><span class="map-route"></span></div>' : '';
    const device = '<div class="' + (isAdmin ? 'dashboard-frame' : 'phone-frame') + ' preview-device"><div class="mockup-header"><span class="mockup-logo">Duggu</span><span class="mockup-status">' + escapeHtml(visual.badge) + '</span></div><div class="mockup-content"><p class="mockup-greeting">' + escapeHtml(visual.top) + '</p>' + map + (metrics ? '<div class="mockup-metrics">' + metrics + '</div>' : '') + '<div class="mockup-list">' + rows + '</div><span class="mockup-primary">' + escapeHtml(visual.action) + '</span></div></div>';
    panel.innerHTML = '<div class="preview-layout">' + device + '<div class="preview-copy"><p class="preview-disclosure">Product Experience Preview · ' + escapeHtml(content.status) + '</p><h3>' + escapeHtml(content.title) + '</h3><p>' + escapeHtml(content.description) + '</p><p class="preview-note">Illustrative flow using sample Hisar data. Final visual design is confirmed during product development.</p></div></div>';
  }

  function renderAllProductPreviews() {
    qsa('[data-product-preview] [role="tabpanel"]').forEach(function (panel) {
      const parts = panel.id.replace('screen-panel-', '').split('-');
      const actor = parts.shift();
      const id = parts.join('-');
      const content = PRODUCT_SCREENS[actor] && PRODUCT_SCREENS[actor][id];
      if (content) renderProductPreview(actor, id, panel, content);
    });
  }

  function selectActorTabsOnly(actor) {
    qsa('[data-actor]').forEach(function (button) {
      const active = button.dataset.actor === actor;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    qsa('.screen-group[role="tabpanel"]').forEach(function (panel) { panel.hidden = panel.id !== 'actor-panel-' + actor; });
  }

  function selectActor(actor, preferredScreen) {
    if (!PRODUCT_SCREENS[actor]) return false;
    const existing = qs('#actor-panel-' + actor + ' [data-product-screen][aria-selected="true"]');
    const fallback = Object.keys(PRODUCT_SCREENS[actor])[0];
    return selectProductScreen(actor, preferredScreen || (existing && existing.dataset.productScreen) || fallback);
  }

  function selectProductScreen(actor, screenId) {
    const id = normalizedScreenId(actor, screenId);
    const content = PRODUCT_SCREENS[actor] && PRODUCT_SCREENS[actor][id];
    if (!content) return false;
    const fullId = actor + '-' + id;
    const screenTab = document.getElementById('screen-tab-' + fullId);
    const screenPanel = document.getElementById('screen-panel-' + fullId);
    if (!screenTab || !screenPanel) return false;
    selectActorTabsOnly(actor);
    qsa('[data-product-screen]').forEach(function (button) {
      const active = button.dataset.productScreen === fullId;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    qsa('[data-product-preview] [role="tabpanel"]').forEach(function (panel) { panel.hidden = panel !== screenPanel; });
    renderProductPreview(actor, id, screenPanel, content);
    return true;
  }

  function bindTabKeys(containerSelector, selector, onSelect) {
    qsa(containerSelector).forEach(function (container) {
      container.addEventListener('keydown', function (event) {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        const tabs = qsa(selector, container); const current = tabs.indexOf(document.activeElement);
        if (current < 0 || !tabs.length) return;
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next].focus(); onSelect(tabs[next]);
      });
    });
  }

  function initProductShowcase() {
    qsa('[data-actor]').forEach(function (button) { button.addEventListener('click', function () { selectActor(button.dataset.actor); }); });
    qsa('[data-product-screen]').forEach(function (button) { button.addEventListener('click', function () { const bits = button.dataset.productScreen.split('-'); selectProductScreen(bits.shift(), bits.join('-')); }); });
    bindTabKeys('.product-tabs-bar', '[data-actor]', function (button) { selectActor(button.dataset.actor); });
    bindTabKeys('.screen-group', '[data-product-screen]', function (button) { const bits = button.dataset.productScreen.split('-'); selectProductScreen(bits.shift(), bits.join('-')); });
    renderAllProductPreviews();
    const selectedActor = qs('[data-actor][aria-selected="true"]');
    if (selectedActor) selectActor(selectedActor.dataset.actor);
    const selectActorFromHash = function () {
      const element = document.getElementById(window.location.hash.slice(1));
      if (element && element.dataset && (element.dataset.actor || element.dataset.actorAnchor)) selectActor(element.dataset.actor || element.dataset.actorAnchor);
    };
    window.addEventListener('hashchange', selectActorFromHash);
    selectActorFromHash();
  }

  function orderControl() { return document.getElementById('order-walkthrough-control'); }
  function updateOrderControl() {
    const control = orderControl();
    if (!control) return;
    if (state.orderComplete) control.textContent = 'Replay walkthrough';
    else if (state.orderRunning) control.textContent = 'Pause walkthrough';
    else if (state.orderIndex >= 0 && state.reducedMotion) control.textContent = 'Next checkpoint';
    else if (state.orderIndex >= 0) control.textContent = 'Resume walkthrough';
    else control.textContent = 'Start walkthrough';
  }

  function renderOrderStep(index) {
    const step = ORDER_STEPS[index];
    if (!step) return;
    state.orderIndex = index;
    qsa('[data-order-step]').forEach(function (node, nodeIndex) {
      const active = nodeIndex === index; const completed = nodeIndex < index;
      node.classList.toggle('is-active', active); node.classList.toggle('active', active); node.classList.toggle('completed', completed);
      if (active) node.setAttribute('aria-current', 'step'); else node.removeAttribute('aria-current');
    });
    const consoleLine = qs('[data-order-console]');
    if (consoleLine) consoleLine.textContent = step.console;
    renderOrderMockups(index);
  }

  function finishOrderWalkthrough() {
    clearInterval(state.orderTimer); state.orderTimer = null; state.orderRunning = false; state.orderComplete = true;
    const consoleLine = qs('[data-order-console]');
    if (consoleLine) consoleLine.textContent = 'The customer sees one button. Duggu coordinates the entire business behind it.';
    renderOrderMockups(state.orderIndex);
    updateOrderControl();
  }

  function advanceOrderWalkthrough() {
    if (state.orderIndex >= ORDER_STEPS.length - 1) { finishOrderWalkthrough(); return; }
    renderOrderStep(state.orderIndex + 1);
    if (state.orderIndex === ORDER_STEPS.length - 1 && state.reducedMotion) finishOrderWalkthrough();
  }

  function pauseOrderWalkthrough() { clearInterval(state.orderTimer); state.orderTimer = null; state.orderRunning = false; updateOrderControl(); }

  function startOrderWalkthrough() {
    state.reducedMotion = reducedMotion();
    if (state.orderComplete || state.orderIndex < 0) {
      clearInterval(state.orderTimer); state.orderTimer = null; state.orderComplete = false; state.orderRunning = false; state.orderIndex = -1;
      advanceOrderWalkthrough();
    }
    if (state.reducedMotion) { updateOrderControl(); return; }
    if (!state.orderRunning && !state.orderComplete) {
      state.orderRunning = true;
      state.orderTimer = window.setInterval(advanceOrderWalkthrough, 1150);
    }
    updateOrderControl();
  }

  function initOrderWalkthrough() {
    const start = document.getElementById('experience-order-btn');
    const orderWrap = qs('.order-btn-hero-wrap');
    if (orderWrap && !orderControl() && document.createElement) {
      const control = document.createElement('button');
      control.id = 'order-walkthrough-control'; control.type = 'button'; control.className = 'btn-cta';
      control.addEventListener('click', function () {
        if (state.orderRunning) pauseOrderWalkthrough();
        else if (state.reducedMotion && state.orderIndex >= 0 && !state.orderComplete) advanceOrderWalkthrough();
        else startOrderWalkthrough();
      });
      orderWrap.appendChild(control); updateOrderControl();
    }
    if (start) start.addEventListener('click', startOrderWalkthrough);
    renderOrderMockups(-1);
    qsa('[data-experience-order-cta]').forEach(function (button) {
      button.addEventListener('click', function () {
        const section = document.getElementById('order-engine');
        if (section) section.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
        startOrderWalkthrough();
      });
    });
  }

  function selectFailure(key) {
    const item = FAILURES[key]; if (!item) return false;
    qsa('[data-failure]').forEach(function (button) { const active = button.dataset.failure === key; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
    const display = qs('.failure-resolution-display');
    if (display) {
      const paragraphs = qsa('p', display); const title = qs('h3', display);
      if (title) title.textContent = item.title;
      if (paragraphs[0]) paragraphs[0].innerHTML = '<strong>Platform response:</strong> ' + item.response;
      if (paragraphs[1]) paragraphs[1].innerHTML = '<strong>Human/admin resolution:</strong> ' + item.resolution;
    }
    return true;
  }

  function initFailures() { qsa('[data-failure]').forEach(function (button) { button.addEventListener('click', function () { selectFailure(button.dataset.failure); }); }); selectFailure('payment'); }

  function initFaq() {
    qsa('[data-faq]').forEach(function (button) {
      button.addEventListener('click', function () {
        const panel = document.getElementById(button.getAttribute('aria-controls')); if (!panel) return;
        const expanded = button.getAttribute('aria-expanded') !== 'true';
        button.setAttribute('aria-expanded', String(expanded)); panel.hidden = !expanded;
        const item = button.closest('.faq-item'); if (item) item.classList.toggle('is-open', expanded);
      });
    });
  }

  function ensurePresentationHud() {
    let hud = document.getElementById('presentation-hud');
    if (hud || !document.body || !document.createElement) return hud;
    hud = document.createElement('div'); hud.id = 'presentation-hud'; hud.hidden = true; hud.setAttribute('role', 'group'); hud.setAttribute('aria-label', 'Presentation controls');
    [['hud-prev-btn', 'Previous section'], ['hud-next-btn', 'Next section'], ['hud-exit-btn', 'Exit presentation']].forEach(function (entry) {
      const button = document.createElement('button'); button.id = entry[0]; button.type = 'button'; button.textContent = entry[1]; hud.appendChild(button);
    });
    const count = document.createElement('span'); count.id = 'hud-slide-count'; count.setAttribute('aria-live', 'polite'); hud.appendChild(count); document.body.appendChild(hud);
    document.getElementById('hud-prev-btn').addEventListener('click', function () { goToSlide(state.currentSlide - 1); });
    document.getElementById('hud-next-btn').addEventListener('click', function () { goToSlide(state.currentSlide + 1); });
    document.getElementById('hud-exit-btn').addEventListener('click', togglePresentationMode);
    return hud;
  }

  function updateSlideHud() {
    const count = document.getElementById('hud-slide-count');
    if (count) count.textContent = String(state.currentSlide + 1) + ' / ' + String(state.slides.length);
    const previous = document.getElementById('hud-prev-btn'); const next = document.getElementById('hud-next-btn');
    if (previous) previous.disabled = state.currentSlide <= 0;
    if (next) next.disabled = state.currentSlide >= state.slides.length - 1;
  }

  function goToSlide(index) {
    if (!state.slides.length) return false;
    state.currentSlide = Math.max(0, Math.min(state.slides.length - 1, Number(index) || 0));
    const slide = state.slides[state.currentSlide];
    if (slide && slide.scrollIntoView) slide.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
    updateSlideHud(); return true;
  }

  function togglePresentationMode() {
    if (!state.presentation) state.presentationTrigger = document.activeElement;
    state.presentation = !state.presentation;
    document.body.classList.toggle('presentation-mode', state.presentation);
    const hud = ensurePresentationHud(); if (hud) hud.hidden = !state.presentation;
    if (state.presentation) {
      const request = document.documentElement && document.documentElement.requestFullscreen;
      if (typeof request === 'function' && !document.fullscreenElement) { const result = request.call(document.documentElement); if (result && typeof result.catch === 'function') result.catch(function () {}); }
      goToSlide(state.currentSlide);
      const next = document.getElementById('hud-next-btn'); if (next) next.focus({ preventScroll: true });
    } else {
      if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
        const result = document.exitFullscreen(); if (result && typeof result.catch === 'function') result.catch(function () {});
      }
      if (state.presentationTrigger && state.presentationTrigger.focus) state.presentationTrigger.focus({ preventScroll: true });
    }
    return state.presentation;
  }

  function initPresentationMode() {
    state.slides = qsa('[data-presentation-section]'); ensurePresentationHud(); updateSlideHud();
    const button = document.getElementById('presentation-mode-btn'); if (button) button.addEventListener('click', togglePresentationMode);
    document.addEventListener('keydown', function (event) {
      if (isEditable(document.activeElement)) return;
      if (event.key.toLowerCase() === 'f') { event.preventDefault(); togglePresentationMode(); return; }
      if (!state.presentation) return;
      if (event.key === 'ArrowRight' || event.key === ' ') { event.preventDefault(); goToSlide(state.currentSlide + 1); }
      else if (event.key === 'ArrowLeft') { event.preventDefault(); goToSlide(state.currentSlide - 1); }
      else if (event.key === 'Escape') togglePresentationMode();
    });
  }

  window.dugguPresentation = { togglePresentationMode: togglePresentationMode, goToSlide: goToSlide, startOrderWalkthrough: startOrderWalkthrough, selectProductScreen: selectProductScreen };

  document.addEventListener('DOMContentLoaded', function () {
    state.reducedMotion = reducedMotion();
    initNavigation(); initEcosystem(); initProductShowcase(); initOrderWalkthrough(); initFailures(); initFaq(); initPresentationMode();
  });
}());
