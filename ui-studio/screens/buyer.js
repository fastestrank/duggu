/**
 * Duggu UI Studio — Buyer Application Screens (Enhanced & Interactive)
 */

export function renderBuyerScreen(screenId, state, actions) {
  const store = state.mockData.stores[0];
  const activeOrder = state.activeOrder;
  const cart = state.cart;

  let bodyHtml = '';

  switch (screenId) {
    case 'buyer-location':
      bodyHtml = `
        <div class="app-screen buyer-location-screen">
          <div class="screen-header">
            <button class="icon-btn" onclick="actions.navigate('buyer', 'buyer-home')">←</button>
            <h2 class="editable" data-edit-key="buyerLocTitle">Select Delivery Location</h2>
            <div style="width:24px"></div>
          </div>
          <div class="screen-body">
            <div class="search-input-box" style="margin-bottom:14px;">
              <span class="search-icon">🔍</span>
              <input type="text" value="Sector 13, Hisar" class="styled-input editable-input" style="width:100%; padding:10px; border-radius:10px; border:1px solid #cbd5e1;" />
            </div>

            <div class="service-badge success" style="background:#ecfdf5; border:1px solid #a7f3d0; padding:12px; border-radius:12px; display:flex; gap:10px; align-items:center; margin-bottom:16px;">
              <span style="font-size:20px;">✅</span>
              <div>
                <strong style="color:#065f46; font-size:13px;">Serviceable in Hisar Municipal Boundary</strong>
                <p style="color:#047857; font-size:11px;">Deliveries available from 12 verified local partner stores.</p>
              </div>
            </div>

            <h4 class="section-title">Saved Addresses</h4>
            <div class="address-card selected" style="background:white; border:2px solid #10b981; padding:14px; border-radius:14px; display:flex; gap:12px; margin-bottom:10px; cursor:pointer;" onclick="actions.navigate('buyer', 'buyer-home')">
              <span style="font-size:22px;">🏠</span>
              <div class="addr-details" style="flex:1;">
                <strong class="editable" data-edit-key="homeAddrTitle" style="font-size:14px; color:#111827;">Home (Sector 13)</strong>
                <p class="editable" data-edit-key="homeAddrText" style="font-size:11px; color:#6b7280; margin:2px 0;">House 312, Sector 13, Urban Estate, Hisar - 125005</p>
                <span class="tag-chip" style="background:#ecfdf5; color:#059669; font-size:10px; font-weight:800; padding:2px 6px; border-radius:4px;">Default Delivery</span>
              </div>
            </div>

            <div class="address-card" style="background:white; border:1px solid #e5e7eb; padding:14px; border-radius:14px; display:flex; gap:12px; margin-bottom:16px; cursor:pointer;" onclick="actions.navigate('buyer', 'buyer-home')">
              <span style="font-size:22px;">💼</span>
              <div class="addr-details">
                <strong style="font-size:14px; color:#111827;">Office (Model Town)</strong>
                <p style="font-size:11px; color:#6b7280; margin:2px 0;">SCO 45, Model Town Market, Hisar - 125001</p>
              </div>
            </div>

            <button class="btn-primary full-width" onclick="actions.navigate('buyer', 'buyer-home')">
              Deliver to Sector 13 →
            </button>
          </div>
        </div>
      `;
      break;

    case 'buyer-home':
      bodyHtml = `
        <div class="app-screen buyer-home-screen">
          <div class="home-top-bar">
            <div class="location-pill" onclick="actions.navigate('buyer', 'buyer-location')">
              <span class="loc-pin" style="font-size:18px;">📍</span>
              <div>
                <span class="loc-label">DELIVER TO</span>
                <strong class="loc-value editable" data-edit-key="homeLocLabel">Sector 13, Hisar ▼</strong>
              </div>
            </div>
            <div class="avatar-pill" onclick="actions.navigate('buyer', 'buyer-support')">👤</div>
          </div>

          <div class="screen-body no-pad">
            <div class="promo-banner-card">
              <span class="promo-tag">🚀 HISAR LAUNCH PROMOTION</span>
              <h3 class="editable" data-edit-key="promoTitle">₹0 Delivery Fee on All Orders</h3>
              <p class="editable" data-edit-key="promoSubtitle">Direct from local restaurants & fresh grocery stores in Hisar.</p>
            </div>

            <div class="category-carousel">
              ${state.mockData.categories.map(c => `
                <div class="category-chip ${c.id === 'cat-all' ? 'active' : ''}">
                  <span>${c.icon}</span>
                  <span>${c.name}</span>
                </div>
              `).join('')}
            </div>

            <div class="section-heading-row">
              <h3>Featured Stores Near You</h3>
              <span class="view-all">2 Stores Active</span>
            </div>

            <div class="store-cards-list">
              ${state.mockData.stores.map(s => `
                <div class="store-card" onclick="actions.navigate('buyer', 'buyer-store')">
                  <div class="store-card-img-wrapper">
                    <img src="${s.image}" alt="${s.name}" class="store-thumb" />
                    <span class="store-type-badge ${s.type.toLowerCase()}">${s.type === 'GROCERY' ? '🥦 GROCERY' : '🍛 RESTAURANT'}</span>
                    <span class="store-eta">⏱️ ${s.deliveryTime}</span>
                  </div>
                  <div class="store-card-info">
                    <div class="store-name-row">
                      <strong class="editable" data-edit-key="storeName_${s.id}">${s.name}</strong>
                      <span class="rating-badge">★ ${s.rating}</span>
                    </div>
                    <p class="store-category-text">${s.category}</p>
                    <div class="store-meta-row">
                      <span>📍 ${s.locality}</span>
                      <span>·</span>
                      <span style="color:#059669; font-weight:700;">🛵 ₹0 Delivery</span>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          ${cart.items.length > 0 ? `
            <div class="bottom-cart-floating-bar" onclick="actions.navigate('buyer', 'buyer-cart')">
              <div>
                <span class="cart-count-badge">${cart.items.length} ITEMS</span>
                <span class="cart-total-text">₹${(cart.totalPaise / 100).toFixed(2)}</span>
              </div>
              <div>View Cart →</div>
            </div>
          ` : ''}
        </div>
      `;
      break;

    case 'buyer-store':
      bodyHtml = `
        <div class="app-screen buyer-store-screen">
          <div class="store-hero-header" style="background-image: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.8)), url('${store.banner}');">
            <button class="back-circle-btn" onclick="actions.navigate('buyer', 'buyer-home')">←</button>
            <div class="store-hero-info">
              <span class="store-hero-tag">NORTH INDIAN & TANDOOR</span>
              <h2 class="editable" data-edit-key="menuStoreName">${store.name}</h2>
              <p>📍 ${store.locality} · ⏱️ ${store.deliveryTime}</p>
            </div>
          </div>

          <div class="screen-body">
            <div class="menu-category-tabs">
              <span class="tab-pill active">Main Course</span>
              <span class="tab-pill">Breads</span>
              <span class="tab-pill">Desserts</span>
            </div>

            <div class="menu-items-list">
              ${store.menu.map(item => `
                <div class="menu-item-card">
                  <div class="menu-item-left">
                    <span class="veg-badge">${item.isVeg ? '🟢 VEG' : '🔴 NON-VEG'}</span>
                    <strong class="editable" data-edit-key="item_${item.id}_name">${item.name}</strong>
                    <span class="menu-price editable" data-edit-key="item_${item.id}_price">₹${(item.pricePaise / 100).toFixed(2)}</span>
                    <p class="item-desc">${item.description}</p>
                    ${item.variants.length > 0 ? `<span class="customizable-hint">Customizable options</span>` : ''}
                  </div>
                  <div class="menu-item-right">
                    <img src="${item.image}" alt="${item.name}" class="menu-item-img" />
                    <button class="btn-add-item" onclick="actions.openItemModal('${item.id}')">
                      ADD +
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>

            ${cart.items.length > 0 ? `
              <div class="bottom-cart-floating-bar" onclick="actions.navigate('buyer', 'buyer-cart')">
                <div>
                  <span class="cart-count-badge">${cart.items.length} ITEMS</span>
                  <span class="cart-total-text">₹${(cart.totalPaise / 100).toFixed(2)}</span>
                </div>
                <div>View Cart →</div>
              </div>
            ` : ''}
          </div>
        </div>
      `;
      break;

    case 'buyer-cart':
      bodyHtml = `
        <div class="app-screen buyer-cart-screen">
          <div class="screen-header">
            <button class="icon-btn" onclick="actions.navigate('buyer', 'buyer-store')">←</button>
            <h2>Your Cart</h2>
            <button class="text-btn text-danger" onclick="actions.showCrossStoreModal()">Reset</button>
          </div>

          <div class="screen-body">
            <div class="cart-store-header" style="background:white; padding:12px 14px; border-radius:12px; border:1px solid #e5e7eb; display:flex; gap:10px; align-items:center; margin-bottom:14px;">
              <span style="font-size:22px;">🏬</span>
              <div>
                <strong style="font-size:14px; color:#111827;">${store.name}</strong>
                <p style="font-size:11px; color:#6b7280;">Single-store order to Sector 13, Hisar</p>
              </div>
            </div>

            <div class="cart-items-box" style="background:white; border-radius:14px; border:1px solid #e5e7eb; padding:10px 14px; margin-bottom:14px;">
              ${cart.items.map((it, idx) => `
                <div class="cart-item-row" style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid #f3f4f6;">
                  <div style="flex:1;">
                    <div style="font-weight:700; font-size:13px; color:#111827;">🟢 ${it.name}</div>
                    ${it.variant ? `<small style="color:#6b7280;">${it.variant}</small>` : ''}
                  </div>
                  <div class="qty-stepper" style="display:flex; align-items:center; gap:8px; background:#f3f4f6; border-radius:8px; padding:2px 8px;">
                    <button style="border:none; background:transparent; font-weight:800; cursor:pointer;" onclick="actions.decreaseCartQty(${idx})">−</button>
                    <span style="font-size:13px; font-weight:700;">${it.qty}</span>
                    <button style="border:none; background:transparent; font-weight:800; cursor:pointer;" onclick="actions.increaseCartQty(${idx})">+</button>
                  </div>
                  <span style="font-weight:800; font-size:13px; margin-left:14px;">₹${((it.pricePaise * it.qty) / 100).toFixed(2)}</span>
                </div>
              `).join('')}
            </div>

            <div class="bill-details-card" style="background:white; border-radius:14px; border:1px solid #e5e7eb; padding:14px; margin-bottom:18px;">
              <h4 style="font-size:13px; font-weight:800; color:#111827; margin-bottom:10px;">Bill Summary</h4>
              <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:6px; color:#4b5563;">
                <span>Item Total</span>
                <span>₹${(cart.itemTotalPaise / 100).toFixed(2)}</span>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:6px; color:#4b5563;">
                <span>Delivery Fee</span>
                <span style="color:#059669; font-weight:700;"><s style="color:#9ca3af; margin-right:4px;">₹35.00</s> FREE</span>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:10px; color:#4b5563;">
                <span>Taxes & GST (5%)</span>
                <span>₹${(cart.gstPaise / 100).toFixed(2)}</span>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:15px; font-weight:900; color:#111827; border-top:1px dashed #cbd5e1; padding-top:8px;">
                <span>To Pay</span>
                <span>₹${(cart.totalPaise / 100).toFixed(2)}</span>
              </div>
            </div>

            <button class="btn-primary full-width" onclick="actions.navigate('buyer', 'buyer-checkout')">
              Proceed to Checkout (₹${(cart.totalPaise / 100).toFixed(2)}) →
            </button>
          </div>
        </div>
      `;
      break;

    case 'buyer-checkout':
      bodyHtml = `
        <div class="app-screen buyer-checkout-screen">
          <div class="screen-header">
            <button class="icon-btn" onclick="actions.navigate('buyer', 'buyer-cart')">←</button>
            <h2>Checkout</h2>
            <div style="width:24px"></div>
          </div>

          <div class="screen-body">
            <div class="checkout-card" style="background:white; border-radius:14px; border:1px solid #e5e7eb; padding:14px; display:flex; gap:12px; align-items:center; margin-bottom:16px;">
              <span style="font-size:24px;">📍</span>
              <div style="flex:1;">
                <small style="font-size:10px; font-weight:800; color:#ef4444;">DELIVERY ADDRESS</small>
                <strong style="display:block; font-size:13px; color:#111827;">House 312, Sector 13, Hisar</strong>
                <p style="font-size:11px; color:#6b7280;">Urban Estate · Standard Handover</p>
              </div>
              <button style="border:1px solid #cbd5e1; background:white; padding:4px 8px; border-radius:6px; font-size:11px; font-weight:700; cursor:pointer;" onclick="actions.navigate('buyer', 'buyer-location')">Change</button>
            </div>

            <h4 class="section-title">Select Payment Mode</h4>
            <div class="payment-options-grid" style="display:flex; flex-direction:column; gap:10px; margin-bottom:16px;">
              <label class="payment-option selected" style="background:white; border:2px solid #10b981; padding:14px; border-radius:14px; display:flex; gap:12px; align-items:center; cursor:pointer;">
                <input type="radio" name="pay" checked />
                <span style="font-size:22px;">⚡</span>
                <div style="flex:1;">
                  <strong style="font-size:13px; color:#111827;">Online Payment / UPI</strong>
                  <p style="font-size:11px; color:#6b7280;">Google Pay, PhonePe, Paytm, Cards</p>
                </div>
                <span style="background:#ecfdf5; color:#059669; font-size:10px; font-weight:800; padding:2px 6px; border-radius:4px;">Instant Refund</span>
              </label>

              <label class="payment-option" style="background:white; border:1px solid #e5e7eb; padding:14px; border-radius:14px; display:flex; gap:12px; align-items:center; cursor:pointer;">
                <input type="radio" name="pay" />
                <span style="font-size:22px;">💵</span>
                <div style="flex:1;">
                  <strong style="font-size:13px; color:#111827;">Cash on Delivery (COD)</strong>
                  <p style="font-size:11px; color:#6b7280;">Pay cash or UPI to rider upon OTP verification</p>
                </div>
              </label>
            </div>

            <div class="order-guarantee-box" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:12px; display:flex; gap:10px; align-items:center; margin-bottom:20px;">
              <span style="font-size:20px;">🛡️</span>
              <p style="font-size:11px; color:#475569;"><strong style="color:#0f172a;">Duggu Guarantee:</strong> 100% full refund if vendor does not accept within 20 mins or no rider secured.</p>
            </div>

            <button class="btn-primary full-width place-order-btn" onclick="actions.placeOrder()">
              Place Order · ₹${(cart.totalPaise / 100).toFixed(2)}
            </button>
          </div>
        </div>
      `;
      break;

    case 'buyer-tracking':
      const steps = [
        { label: 'Order Placed', time: '12:30 PM', done: true },
        { label: 'Store Accepted', time: '12:32 PM', done: activeOrder.stepIndex >= 1 },
        { label: 'Food Preparing in Kitchen', time: 'In Progress', active: activeOrder.stepIndex === 2, done: activeOrder.stepIndex > 2 },
        { label: 'Ready for Pickup', time: 'Est 12:55 PM', active: activeOrder.stepIndex === 3, done: activeOrder.stepIndex > 3 },
        { label: 'Rider Picked Up', time: 'Est 1:00 PM', active: activeOrder.stepIndex === 4, done: activeOrder.stepIndex > 4 },
        { label: 'Out for Delivery', time: 'Est 1:08 PM', active: activeOrder.stepIndex === 5, done: activeOrder.stepIndex > 5 },
        { label: 'Delivered', time: 'Est 1:15 PM', done: activeOrder.stepIndex === 6 }
      ];

      bodyHtml = `
        <div class="app-screen buyer-tracking-screen">
          <div class="screen-header">
            <button class="icon-btn" onclick="actions.navigate('buyer', 'buyer-home')">←</button>
            <div>
              <h2>Order ${activeOrder.displayId}</h2>
              <small class="live-pulse-text" style="color:#059669; font-weight:700;">● Live Updates</small>
            </div>
            <button class="text-btn" onclick="actions.navigate('buyer', 'buyer-support')">Help</button>
          </div>

          <div class="screen-body">
            <!-- 4-Digit Customer OTP Card (DEL-008) -->
            <div class="otp-verification-card">
              <div class="otp-card-header">
                <span class="otp-icon" style="font-size:22px;">🔐</span>
                <div>
                  <small>GIVE THIS CODE TO RIDER AT HANDOVER</small>
                  <strong style="display:block; font-size:14px;">Customer Delivery OTP</strong>
                </div>
              </div>
              <div class="otp-digits-row">
                <span class="otp-box">${activeOrder.deliveryOtp[0]}</span>
                <span class="otp-box">${activeOrder.deliveryOtp[1]}</span>
                <span class="otp-box">${activeOrder.deliveryOtp[2]}</span>
                <span class="otp-box">${activeOrder.deliveryOtp[3]}</span>
              </div>
              <p class="otp-note">Rider cannot mark order completed without this 4-digit PIN.</p>
            </div>

            <!-- 7-Step Fulfillment Stepper (ORD-009) -->
            <div class="fulfillment-stepper-card">
              <h4 style="font-size:13px; font-weight:800; color:#111827; margin-bottom:8px;">Order Milestones</h4>
              <div class="timeline-steps">
                ${steps.map((st, i) => `
                  <div class="timeline-item ${st.done ? 'done' : ''} ${st.active ? 'active' : ''}">
                    <div class="timeline-marker">${st.done ? '✓' : i + 1}</div>
                    <div class="timeline-content">
                      <strong>${st.label}</strong>
                      <small>${st.time}</small>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="assigned-rider-card">
              <div class="rider-avatar">🛵</div>
              <div class="rider-info">
                <strong>Suresh Kumar</strong>
                <p>Hero Splendor · Masked Contact</p>
                <span class="status-pill ${activeOrder.stepIndex >= 5 ? 'success' : ''}">
                  ${activeOrder.stepIndex >= 5 ? 'Out for Delivery' : 'Heading to Store'}
                </span>
              </div>
              <button class="icon-btn" style="font-size:22px;" onclick="actions.openModal('phone-modal')">📞</button>
            </div>

            <button class="btn-outline full-width" onclick="actions.navigate('buyer', 'buyer-support')">
              Need Help with this Order?
            </button>
          </div>
        </div>
      `;
      break;

    case 'buyer-support':
      bodyHtml = `
        <div class="app-screen buyer-support-screen">
          <div class="screen-header">
            <button class="icon-btn" onclick="actions.navigate('buyer', 'buyer-tracking')">←</button>
            <h2>Customer Support</h2>
            <div style="width:24px"></div>
          </div>

          <div class="screen-body">
            <div class="support-order-context" style="background:#f1f5f9; border-radius:12px; padding:12px; display:flex; gap:10px; align-items:center; margin-bottom:14px;">
              <span style="font-size:22px;">📦</span>
              <div>
                <small style="font-size:10px; font-weight:800; color:#64748b;">ACTIVE ORDER REFERENCE</small>
                <strong style="display:block; font-size:13px; color:#111827;">${activeOrder.orderId} (Model Town Rasoi)</strong>
              </div>
            </div>

            <h4 class="section-title">Select Issue Category (SUP-001)</h4>
            <div class="ticket-categories-list" style="display:flex; flex-direction:column; gap:8px; margin-bottom:14px;">
              <label class="category-ticket-card selected" style="background:white; border:2px solid #10b981; padding:12px; border-radius:12px; display:flex; gap:10px; align-items:center; cursor:pointer;">
                <input type="radio" name="cat" checked />
                <span style="font-size:13px; font-weight:700; color:#111827;">⏱️ Order Delayed / Unresponsive Store</span>
              </label>
              <label class="category-ticket-card" style="background:white; border:1px solid #e5e7eb; padding:12px; border-radius:12px; display:flex; gap:10px; align-items:center; cursor:pointer;">
                <input type="radio" name="cat" />
                <span style="font-size:13px; font-weight:700; color:#111827;">❌ Request Cancellation / Refund</span>
              </label>
              <label class="category-ticket-card" style="background:white; border:1px solid #e5e7eb; padding:12px; border-radius:12px; display:flex; gap:10px; align-items:center; cursor:pointer;">
                <input type="radio" name="cat" />
                <span style="font-size:13px; font-weight:700; color:#111827;">🥗 Missing Item / Wrong Preparation</span>
              </label>
              <label class="category-ticket-card" style="background:white; border:1px solid #e5e7eb; padding:12px; border-radius:12px; display:flex; gap:10px; align-items:center; cursor:pointer;">
                <input type="radio" name="cat" />
                <span style="font-size:13px; font-weight:700; color:#111827;">🛵 Delivery / Rider Issue</span>
              </label>
            </div>

            <div class="form-group" style="margin-bottom:16px;">
              <label style="font-size:12px; font-weight:700; color:#374151; display:block; margin-bottom:6px;">Describe the issue:</label>
              <textarea class="styled-textarea" rows="3" placeholder="Tell us how we can help..." style="width:100%; border:1px solid #cbd5e1; border-radius:10px; padding:10px; font-size:13px;"></textarea>
            </div>

            <button class="btn-primary full-width" onclick="actions.openModal('ticket-success-modal')">
              Submit Ticket (10m SLA) →
            </button>
          </div>
        </div>
      `;
      break;

    default:
      bodyHtml = `<div>Screen not found</div>`;
  }

  // Wrap with in-app mobile bottom navigation
  return `
    ${bodyHtml}
    <nav class="mobile-bottom-nav">
      <button class="bottom-nav-item ${screenId === 'buyer-home' || screenId === 'buyer-store' ? 'active' : ''}" onclick="actions.navigate('buyer', 'buyer-home')">
        <span class="bottom-nav-icon">🏠</span>
        <span>Home</span>
      </button>
      <button class="bottom-nav-item ${screenId === 'buyer-location' ? 'active' : ''}" onclick="actions.navigate('buyer', 'buyer-location')">
        <span class="bottom-nav-icon">📍</span>
        <span>Location</span>
      </button>
      <button class="bottom-nav-item ${screenId === 'buyer-cart' || screenId === 'buyer-checkout' ? 'active' : ''}" onclick="actions.navigate('buyer', 'buyer-cart')">
        <span class="bottom-nav-icon">🛒</span>
        <span>Cart (${cart.items.length})</span>
      </button>
      <button class="bottom-nav-item ${screenId === 'buyer-tracking' ? 'active' : ''}" onclick="actions.navigate('buyer', 'buyer-tracking')">
        <span class="bottom-nav-icon">📦</span>
        <span>Orders</span>
      </button>
      <button class="bottom-nav-item ${screenId === 'buyer-support' ? 'active' : ''}" onclick="actions.navigate('buyer', 'buyer-support')">
        <span class="bottom-nav-icon">💬</span>
        <span>Support</span>
      </button>
    </nav>
    <div class="device-home-bar">
      <div class="home-bar-pill"></div>
    </div>
  `;
}
