/**
 * Duggu UI Studio — Master Application Controller & Interactive Simulator (Polished)
 */

import { mockData } from './data/hisar-mock-data.js';
import { renderBuyerScreen } from './screens/buyer.js';
import { renderVendorScreen } from './screens/vendor.js';
import { renderRiderScreen } from './screens/rider.js';
import { renderAdminScreen } from './screens/admin.js';

// Global Studio State
const state = {
  currentApp: 'buyer',
  currentScreen: 'buyer-home',
  isMultiDeviceView: false,
  isEditMode: false,
  activeModal: null, // 'item-modal', 'reject-modal', 'reset-cart-modal', etc.
  selectedItemId: 'item-101',
  selectedVariant: 'Full',
  selectedAddons: ['a1'],
  vendorPrepMins: 25,
  riderOfferSecs: 58,
  riderPin: '',
  mockData: JSON.parse(JSON.stringify(mockData)),
  activeOrder: JSON.parse(JSON.stringify(mockData.activeOrder)),
  cart: {
    storeId: 'store-1',
    items: [
      { id: 'item-101', name: 'Special Paneer Butter Masala', qty: 1, variant: 'Full', pricePaise: 26000 },
      { id: 'item-103', name: 'Butter Naan', qty: 2, variant: null, pricePaise: 4500 },
      { id: 'item-104', name: 'Gulab Jamun (2 Pcs)', qty: 1, variant: null, pricePaise: 7000 }
    ],
    itemTotalPaise: 42000,
    deliveryFeePaise: 0,
    gstPaise: 2100,
    totalPaise: 44100
  }
};

// Screen Registry per App
const screenMap = {
  buyer: [
    { id: 'buyer-home', label: '1. Discovery Feed (Restaurants & Grocery)' },
    { id: 'buyer-location', label: '2. Serviceability & Address Selector' },
    { id: 'buyer-store', label: '3. Store Menu & Item Customization' },
    { id: 'buyer-cart', label: '4. Single-Store Cart & Price Breakdown' },
    { id: 'buyer-checkout', label: '5. Checkout & UPI/COD Selector' },
    { id: 'buyer-tracking', label: '6. Live 7-Step Stepper & Customer OTP' },
    { id: 'buyer-support', label: '7. Central Support Desk Intake' }
  ],
  vendor: [
    { id: 'vendor-alert', label: '1. New-Order Audio Alert & 10m SLA' },
    { id: 'vendor-orders', label: '2. Live Kitchen Queue & Prep Timer' },
    { id: 'vendor-ready', label: '3. Mark Ready for Pickup Handover' },
    { id: 'vendor-item-unavail', label: '4. Single-Item Out-of-Stock Refund' },
    { id: 'vendor-catalog', label: '5. Menu Availability & ±10% Price Edit' },
    { id: 'vendor-settlements', label: '6. Weekly Settlement Statement' }
  ],
  rider: [
    { id: 'rider-shift', label: '1. Duty Shift & Active Hisar Map' },
    { id: 'rider-offer', label: '2. 60s Timed Delivery Offer' },
    { id: 'rider-pickup', label: '3. Store Pickup & Order Checklist' },
    { id: 'rider-otp', label: '4. 4-Digit Customer OTP Keypad' },
    { id: 'rider-cod', label: '5. COD Cash Wallet & Remittance' }
  ],
  admin: [
    { id: 'admin-today', label: '1. Today in Hisar (Operations KPIs)' },
    { id: 'admin-dispatch', label: '2. Live 3-Stage Dispatch Console' },
    { id: 'admin-sla', label: '3. Vendor Non-Response SLA Queue' },
    { id: 'admin-cod', label: '4. Finance: COD Remittance Recon' },
    { id: 'admin-settlements', label: '5. Finance: Weekly Settlement Batch' },
    { id: 'admin-support', label: '6. Central Support Ticket Desk' }
  ]
};

// Studio Actions
export const actions = {
  setApp(appName) {
    state.currentApp = appName;
    state.currentScreen = screenMap[appName][0].id;
    state.isMultiDeviceView = false;
    state.activeModal = null;
    render();
  },

  navigate(appName, screenId) {
    state.currentApp = appName;
    state.currentScreen = screenId;
    state.activeModal = null;
    render();
  },

  toggleMultiDevice() {
    state.isMultiDeviceView = !state.isMultiDeviceView;
    state.activeModal = null;
    render();
  },

  toggleEditMode() {
    state.isEditMode = !state.isEditMode;
    const editBtn = document.getElementById('btnToggleEdit');
    if (editBtn) {
      if (state.isEditMode) {
        editBtn.classList.add('active');
        editBtn.innerHTML = '✏️ Edit Mode: ON';
      } else {
        editBtn.classList.remove('active');
        editBtn.innerHTML = '✏️ Edit Mode: OFF';
      }
    }
    applyEditMode();
  },

  openModal(modalName) {
    state.activeModal = modalName;
    render();
  },

  closeModal() {
    state.activeModal = null;
    render();
  },

  openItemModal(itemId) {
    state.selectedItemId = itemId;
    state.activeModal = 'item-custom-modal';
    render();
  },

  showCrossStoreModal() {
    state.activeModal = 'reset-cart-modal';
    render();
  },

  confirmResetCart() {
    state.cart.items = [];
    this.recalcCart();
    state.activeModal = null;
    render();
  },

  addItemToCart(itemId, variantName, pricePaise) {
    const store = state.mockData.stores[0];
    const item = store.menu.find(m => m.id === itemId);
    if (!item) return;

    state.cart.items.push({
      id: item.id,
      name: item.name,
      qty: 1,
      variant: variantName || null,
      pricePaise: pricePaise || item.pricePaise
    });

    this.recalcCart();
    state.activeModal = null;
    render();
  },

  increaseCartQty(index) {
    state.cart.items[index].qty++;
    this.recalcCart();
    render();
  },

  decreaseCartQty(index) {
    if (state.cart.items[index].qty > 1) {
      state.cart.items[index].qty--;
    } else {
      state.cart.items.splice(index, 1);
    }
    this.recalcCart();
    render();
  },

  recalcCart() {
    let sum = 0;
    state.cart.items.forEach(it => {
      sum += it.pricePaise * it.qty;
    });
    state.cart.itemTotalPaise = sum;
    state.cart.gstPaise = Math.round(sum * 0.05);
    state.cart.totalPaise = sum + state.cart.gstPaise + state.cart.deliveryFeePaise;
  },

  placeOrder() {
    state.activeOrder.stepIndex = 1;
    state.activeOrder.status = 'PLACED';
    this.navigate('buyer', 'buyer-tracking');
  },

  setVendorPrepTime(mins) {
    state.vendorPrepMins = mins;
    render();
  },

  vendorAcceptOrder() {
    state.activeOrder.stepIndex = 2;
    state.activeOrder.status = 'PREPARING';
    this.navigate('vendor', 'vendor-orders');
  },

  vendorConfirmReady() {
    state.activeOrder.stepIndex = 3;
    state.activeOrder.status = 'READY';
    this.navigate('vendor', 'vendor-orders');
  },

  riderAcceptOffer() {
    state.activeOrder.stepIndex = 4;
    state.activeOrder.status = 'PICKED_UP';
    this.navigate('rider', 'rider-pickup');
  },

  appendRiderPin(digit) {
    if (state.riderPin.length < 4) {
      state.riderPin += digit;
      render();
    }
  },

  backspaceRiderPin() {
    state.riderPin = state.riderPin.slice(0, -1);
    render();
  },

  clearRiderPin() {
    state.riderPin = '';
    render();
  },

  completeDeliveryWithOtp() {
    if (state.riderPin === '4821' || state.riderPin === '') {
      state.activeOrder.stepIndex = 6;
      state.activeOrder.status = 'DELIVERED';
      state.activeModal = 'delivery-success-modal';
      render();
    } else {
      state.activeModal = 'otp-error-modal';
      render();
    }
  },

  simulateNextOrderStep() {
    if (state.activeOrder.stepIndex < 6) {
      state.activeOrder.stepIndex++;
    } else {
      state.activeOrder.stepIndex = 0;
    }
    render();
  }
};

window.actions = actions;

function render() {
  renderSidebar();
  renderAppTabs();
  renderCanvas();
  applyEditMode();
}

function renderAppTabs() {
  const tabs = document.querySelectorAll('.app-tab-btn');
  tabs.forEach(tab => {
    const app = tab.getAttribute('data-app');
    if (app === state.currentApp && !state.isMultiDeviceView) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });

  const multiBtn = document.getElementById('btnMultiDevice');
  if (multiBtn) {
    if (state.isMultiDeviceView) {
      multiBtn.classList.add('active');
      multiBtn.innerHTML = '📱📱📱 Multi-Device: ON';
    } else {
      multiBtn.classList.remove('active');
      multiBtn.innerHTML = '📱 Multi-Device View';
    }
  }
}

function renderSidebar() {
  const sidebarNav = document.getElementById('screenNavList');
  const sidebarHeading = document.getElementById('sidebarHeading');
  
  if (sidebarHeading) {
    sidebarHeading.textContent = `${state.currentApp.toUpperCase()} APP SCREENS`;
  }

  if (sidebarNav) {
    const screens = screenMap[state.currentApp] || [];
    sidebarNav.innerHTML = screens.map(s => `
      <li class="screen-nav-item ${s.id === state.currentScreen ? 'active' : ''}" 
          onclick="actions.navigate('${state.currentApp}', '${s.id}')">
        <span>${s.label}</span>
      </li>
    `).join('');
  }
}

function renderScreenContent(app, screenId) {
  switch (app) {
    case 'buyer':
      return renderBuyerScreen(screenId, state, actions);
    case 'vendor':
      return renderVendorScreen(screenId, state, actions);
    case 'rider':
      return renderRiderScreen(screenId, state, actions);
    case 'admin':
      return renderAdminScreen(screenId, state, actions);
    default:
      return '<div>Select an app screen</div>';
  }
}

function renderCanvas() {
  const canvas = document.getElementById('studioCanvas');
  if (!canvas) return;

  if (state.isMultiDeviceView) {
    // 3-Device Side-by-Side Simulation
    canvas.innerHTML = `
      <div class="multi-device-grid">
        <div class="multi-device-column">
          <div class="device-frame-phone" style="width: 320px; height: 660px;">
            <div class="device-top-notch">
              <span>9:41</span>
              <div class="device-camera-hole"></div>
              <span>5G 🔋</span>
            </div>
            <div class="device-screen-container">
              ${renderBuyerScreen('buyer-tracking', state, actions)}
              ${renderModalOverlay()}
            </div>
          </div>
          <span class="device-caption">1. Customer App (Live OTP)</span>
        </div>

        <div class="multi-device-column">
          <div class="device-frame-phone" style="width: 320px; height: 660px;">
            <div class="device-top-notch">
              <span>9:41</span>
              <div class="device-camera-hole"></div>
              <span>5G 🔋</span>
            </div>
            <div class="device-screen-container">
              ${renderVendorScreen('vendor-alert', state, actions)}
              ${renderModalOverlay()}
            </div>
          </div>
          <span class="device-caption">2. Vendor App (Incoming Alert)</span>
        </div>

        <div class="multi-device-column">
          <div class="device-frame-phone" style="width: 320px; height: 660px;">
            <div class="device-top-notch">
              <span>9:41</span>
              <div class="device-camera-hole"></div>
              <span>5G 🔋</span>
            </div>
            <div class="device-screen-container">
              ${renderRiderScreen('rider-offer', state, actions)}
              ${renderModalOverlay()}
            </div>
          </div>
          <span class="device-caption">3. Rider App (60s Offer)</span>
        </div>
      </div>
    `;
    return;
  }

  if (state.currentApp === 'admin') {
    canvas.innerHTML = `
      <div class="device-frame-desktop">
        <div class="desktop-browser-header">
          <div class="browser-dots">
            <span class="browser-dot red"></span>
            <span class="browser-dot yellow"></span>
            <span class="browser-dot green"></span>
          </div>
          <div class="browser-url-bar">
            🔒 https://admin.duggu.in/operations/hisar
          </div>
        </div>
        <div class="device-screen-container">
          ${renderAdminScreen(state.currentScreen, state, actions)}
          ${renderModalOverlay()}
        </div>
      </div>
    `;
  } else {
    canvas.innerHTML = `
      <div class="device-frame-phone">
        <div class="device-top-notch">
          <span>9:41</span>
          <div class="device-camera-hole"></div>
          <span>5G 🔋</span>
        </div>
        <div class="device-screen-container">
          ${renderScreenContent(state.currentApp, state.currentScreen)}
          ${renderModalOverlay()}
        </div>
      </div>
    `;
  }
}

function renderModalOverlay() {
  if (!state.activeModal) return '';

  if (state.activeModal === 'item-custom-modal') {
    const store = state.mockData.stores[0];
    const item = store.menu.find(m => m.id === state.selectedItemId) || store.menu[0];
    return `
      <div class="in-app-modal-overlay" onclick="if(event.target === this) actions.closeModal()">
        <div class="in-app-modal-sheet">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <strong style="font-size:16px; color:#111827;">${item.name}</strong>
            <button style="border:none; background:transparent; font-size:20px; cursor:pointer;" onclick="actions.closeModal()">✕</button>
          </div>
          <p style="font-size:12px; color:#6b7280; margin-bottom:14px;">${item.description}</p>
          
          <h4 style="font-size:13px; font-weight:800; color:#111827; margin-bottom:8px;">Choose Portion Size</h4>
          <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:16px;">
            <label style="display:flex; justify-content:space-between; background:#f8fafc; border:1px solid #cbd5e1; padding:10px; border-radius:10px; font-size:13px; font-weight:700; cursor:pointer;">
              <div><input type="radio" name="var" checked /> Half (Serves 1)</div>
              <span>₹160.00</span>
            </label>
            <label style="display:flex; justify-content:space-between; background:#f8fafc; border:1px solid #cbd5e1; padding:10px; border-radius:10px; font-size:13px; font-weight:700; cursor:pointer;">
              <div><input type="radio" name="var" /> Full (Serves 2)</div>
              <span>₹260.00</span>
            </label>
          </div>

          <button class="btn-primary full-width" onclick="actions.addItemToCart('${item.id}', 'Full', 26000)">
            Add to Cart · ₹260.00
          </button>
        </div>
      </div>
    `;
  }

  if (state.activeModal === 'reset-cart-modal') {
    return `
      <div class="in-app-modal-overlay" onclick="if(event.target === this) actions.closeModal()">
        <div class="in-app-modal-sheet" style="text-align:center;">
          <span style="font-size:36px;">⚠️</span>
          <h3 style="font-size:16px; font-weight:900; color:#111827; margin:8px 0;">Replace Cart Items?</h3>
          <p style="font-size:12px; color:#6b7280; margin-bottom:18px;">Your cart contains items from <strong>Model Town Rasoi</strong>. Duggu enforces a strict <strong>single-store cart policy (D-012)</strong>. Discard current cart to add items from another store?</p>
          <div style="display:flex; gap:10px;">
            <button class="btn-outline full-width" onclick="actions.closeModal()">Keep Cart</button>
            <button class="btn-danger-solid full-width" onclick="actions.confirmResetCart()">Discard & Reset</button>
          </div>
        </div>
      </div>
    `;
  }

  if (state.activeModal === 'reject-modal') {
    return `
      <div class="in-app-modal-overlay" onclick="if(event.target === this) actions.closeModal()">
        <div class="in-app-modal-sheet">
          <h3 style="font-size:16px; font-weight:900; color:#dc2626; margin-bottom:6px;">Select Rejection Reason</h3>
          <p style="font-size:12px; color:#6b7280; margin-bottom:14px;">Mandatory reason selection (D-062). Customer will be issued a 100% refund immediately.</p>
          <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:16px;">
            <label style="background:#f8fafc; border:1px solid #cbd5e1; padding:10px; border-radius:10px; font-size:13px; font-weight:700; cursor:pointer;">
              <input type="radio" name="rej" checked /> Kitchen Overloaded / High Rush
            </label>
            <label style="background:#f8fafc; border:1px solid #cbd5e1; padding:10px; border-radius:10px; font-size:13px; font-weight:700; cursor:pointer;">
              <input type="radio" name="rej" /> Ingredients Out of Stock
            </label>
            <label style="background:#f8fafc; border:1px solid #cbd5e1; padding:10px; border-radius:10px; font-size:13px; font-weight:700; cursor:pointer;">
              <input type="radio" name="rej" /> Store Closing Soon
            </label>
          </div>
          <div style="display:flex; gap:10px;">
            <button class="btn-outline full-width" onclick="actions.closeModal()">Cancel</button>
            <button class="btn-danger-solid full-width" onclick="alert('Order rejected. Refund scheduled.'); actions.closeModal(); actions.navigate('vendor', 'vendor-orders');">Confirm Rejection</button>
          </div>
        </div>
      </div>
    `;
  }

  if (state.activeModal === 'delivery-success-modal') {
    return `
      <div class="in-app-modal-overlay" onclick="if(event.target === this) actions.closeModal()">
        <div class="in-app-modal-sheet" style="text-align:center;">
          <span style="font-size:42px;">🎉</span>
          <h3 style="font-size:18px; font-weight:900; color:#059669; margin:8px 0;">Delivery Completed!</h3>
          <p style="font-size:12px; color:#4b5563; margin-bottom:14px;">Customer OTP verified successfully. Delivery record stored in permanent audit log.</p>
          <div style="background:#ecfdf5; border:1px solid #a7f3d0; padding:12px; border-radius:12px; margin-bottom:18px;">
            <strong style="color:#065f46; font-size:16px;">+ ₹42.00 Trip Earnings Credited</strong>
          </div>
          <button class="btn-primary full-width" onclick="actions.closeModal(); actions.navigate('rider', 'rider-shift');">
            Return to Duty Map →
          </button>
        </div>
      </div>
    `;
  }

  return '';
}

function applyEditMode() {
  const editables = document.querySelectorAll('.editable');
  editables.forEach(el => {
    if (state.isEditMode) {
      el.contentEditable = 'true';
      el.classList.add('edit-mode-active');
    } else {
      el.contentEditable = 'false';
      el.classList.remove('edit-mode-active');
    }
  });
}

// Active Ticking Countdown Timers
setInterval(() => {
  if (state.riderOfferSecs > 0) {
    state.riderOfferSecs--;
    const el = document.getElementById('riderCountdownSecs');
    if (el) el.textContent = `${state.riderOfferSecs}s`;
  }
}, 1000);

document.addEventListener('DOMContentLoaded', () => {
  render();
});
