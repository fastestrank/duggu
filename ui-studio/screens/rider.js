/**
 * Duggu UI Studio — Rider Partner Application Screens (Enhanced & Interactive)
 */

export function renderRiderScreen(screenId, state, actions) {
  const rider = state.mockData.activeRider;
  const offer = rider.activeOffer;
  const order = state.activeOrder;

  let bodyHtml = '';

  switch (screenId) {
    case 'rider-shift':
      bodyHtml = `
        <div class="app-screen rider-shift-screen">
          <div class="rider-top-bar" style="background:white; padding:14px 18px; border-bottom:1px solid #e5e7eb; display:flex; justify-content:space-between; align-items:center;">
            <div class="rider-profile-row" style="display:flex; align-items:center; gap:10px;">
              <div class="rider-avatar">🛵</div>
              <div>
                <strong class="editable" data-edit-key="riderName" style="font-size:14px; color:#111827; display:block;">${rider.name}</strong>
                <small style="color:#6b7280; font-size:11px;">${rider.vehicle}</small>
              </div>
            </div>
            <div class="duty-pill ${rider.isOnline ? 'online' : 'offline'}" style="background:#ecfdf5; border:1px solid #10b981; color:#059669; font-size:11px; font-weight:800; padding:4px 10px; border-radius:20px; display:flex; align-items:center; gap:6px;">
              <span style="width:8px; height:8px; border-radius:50%; background:#10b981;"></span>
              <span>${rider.isOnline ? 'ON DUTY' : 'OFFLINE'}</span>
            </div>
          </div>

          <div class="screen-body">
            <div class="shift-stats-grid" style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:16px;">
              <div class="stat-card" style="background:white; border:1px solid #e5e7eb; border-radius:14px; padding:14px; box-shadow:var(--shadow-sm);">
                <span style="font-size:10px; font-weight:800; color:#6b7280;">TODAY EARNINGS</span>
                <h3 style="font-size:22px; font-weight:900; color:#059669; margin:4px 0;">₹${(rider.todayEarningsPaise / 100).toFixed(2)}</h3>
                <small style="color:#6b7280; font-size:10px;">7 Deliveries Done</small>
              </div>
              <div class="stat-card" style="background:white; border:1px solid #e5e7eb; border-radius:14px; padding:14px; box-shadow:var(--shadow-sm);">
                <span style="font-size:10px; font-weight:800; color:#6b7280;">COD CASH HELD</span>
                <h3 style="font-size:22px; font-weight:900; color:#d97706; margin:4px 0;">₹${(rider.codRunningLiabilityPaise / 100).toFixed(2)}</h3>
                <small style="color:#6b7280; font-size:10px;">Limit: ₹1,000.00</small>
              </div>
            </div>

            <div class="rider-map-mockup" style="background:#1e293b; border-radius:18px; height:240px; position:relative; overflow:hidden; display:flex; flex-direction:column; justify-content:space-between; padding:14px; margin-bottom:16px;">
              <div class="map-overlay-badge" style="background:rgba(0,0,0,0.75); color:white; padding:6px 12px; border-radius:20px; font-size:11px; font-weight:700; width:fit-content; backdrop-filter:blur(4px);">
                📍 Active Fleet Zone: Sector 13 & Model Town
              </div>
              <div style="text-align:center; color:#94a3b8; font-size:12px;">
                <span style="font-size:36px; display:block; animation:pulseBg 2s infinite;">🗺️</span>
                <span>Searching for dispatch offers nearby...</span>
              </div>
              <div style="background:rgba(255,255,255,0.1); color:#38bdf8; font-size:11px; font-weight:700; padding:6px; border-radius:8px; text-align:center;">
                Telemetry Active (DEL-014) · Auto-Offer Priority: 1
              </div>
            </div>

            <button class="btn-primary full-width" onclick="actions.navigate('rider', 'rider-offer')" style="margin-bottom:10px;">
              Simulate Incoming 60s Delivery Offer ⚡
            </button>
            <button class="btn-outline full-width" onclick="actions.navigate('rider', 'rider-cod')">
              View COD Cash Wallet & Remittance →
            </button>
          </div>
        </div>
      `;
      break;

    case 'rider-offer':
      bodyHtml = `
        <div class="app-screen rider-offer-screen">
          <div class="offer-timer-header">
            <div class="circular-countdown">
              <span class="countdown-seconds" id="riderCountdownSecs">${state.riderOfferSecs || 58}s</span>
            </div>
            <div>
              <h3 style="font-size:15px; font-weight:900;">NEW DELIVERY OFFER!</h3>
              <p style="font-size:11px; color:#c7d2fe;">Offer 1 of 3 (Sequential 60s Offer DEL-003)</p>
            </div>
          </div>

          <div class="screen-body">
            <div class="offer-earnings-card">
              <span style="font-size:11px; font-weight:800; color:#6b7280; letter-spacing:0.06em;">GUARANTEED TRIP PAY</span>
              <h2>₹42.00</h2>
              <p class="pay-formula-text" style="font-size:11px; color:#059669; font-weight:700; margin-top:4px;">Formula: ₹10 base + ₹2/km (2.8 km route)</p>
            </div>

            <div class="trip-route-card">
              <div class="route-point">
                <span class="point-icon pickup">🏪</span>
                <div class="point-info">
                  <small style="font-size:10px; font-weight:800; color:#059669;">PICKUP (1.2 km away)</small>
                  <strong style="display:block; font-size:13px; color:#111827;">${offer.storeName}</strong>
                  <p style="font-size:11px; color:#6b7280;">Booth 44, Model Town Market, Hisar</p>
                </div>
              </div>

              <div class="route-line-connector"></div>

              <div class="route-point">
                <span class="point-icon drop">🏠</span>
                <div class="point-info">
                  <small style="font-size:10px; font-weight:800; color:#3b82f6;">DROP-OFF (2.8 km trip)</small>
                  <strong style="display:block; font-size:13px; color:#111827;">Sector 13, Urban Estate</strong>
                  <p style="font-size:11px; color:#6b7280;">House 312, Near Community Center</p>
                </div>
              </div>
            </div>

            <div class="offer-actions-grid">
              <button class="btn-danger-outline" onclick="actions.openModal('decline-offer-modal')">
                Decline
              </button>
              <button class="btn-success-solid" onclick="actions.riderAcceptOffer()">
                Accept Delivery ✓
              </button>
            </div>
          </div>
        </div>
      `;
      break;

    case 'rider-pickup':
      bodyHtml = `
        <div class="app-screen rider-pickup-screen">
          <div class="screen-header">
            <button class="icon-btn" onclick="actions.navigate('rider', 'rider-shift')">←</button>
            <h2>Pickup at Store</h2>
            <div style="width:24px"></div>
          </div>

          <div class="screen-body">
            <div class="store-nav-banner" style="background:#ecfdf5; border:1px solid #a7f3d0; padding:14px; border-radius:14px; display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
              <div>
                <small style="font-size:10px; font-weight:800; color:#065f46;">PICKUP LOCATION</small>
                <strong style="display:block; font-size:14px; color:#065f46;">${order.storeName}</strong>
                <p style="font-size:11px; color:#047857;">Model Town Market · In Kitchen</p>
              </div>
              <button style="background:white; border:1px solid #10b981; color:#059669; padding:6px 12px; border-radius:8px; font-weight:800; font-size:12px; cursor:pointer;" onclick="actions.openModal('map-modal')">🗺️ Map</button>
            </div>

            <h4 class="section-title">Order Checklist (ORD-009)</h4>
            <div class="package-verification-box" style="background:white; border:1px solid #e5e7eb; border-radius:14px; padding:14px; margin-bottom:20px;">
              <p style="font-size:12px; margin-bottom:10px;"><strong>Order ID:</strong> <code style="background:#f1f5f9; padding:2px 6px; border-radius:4px; font-weight:800;">${order.orderId}</code></p>
              <div class="check-items-list" style="display:flex; flex-direction:column; gap:8px;">
                <label style="display:flex; gap:8px; font-size:13px; align-items:center;">
                  <input type="checkbox" checked />
                  <span>Special Paneer Butter Masala (Full)</span>
                </label>
                <label style="display:flex; gap:8px; font-size:13px; align-items:center;">
                  <input type="checkbox" checked />
                  <span>Butter Naan (2 pcs)</span>
                </label>
                <label style="display:flex; gap:8px; font-size:13px; align-items:center;">
                  <input type="checkbox" checked />
                  <span>Gulab Jamun (2 Pcs)</span>
                </label>
              </div>
            </div>

            <button class="btn-primary full-width" onclick="actions.navigate('rider', 'rider-otp')">
              Confirm Pickup & Start Navigation →
            </button>
          </div>
        </div>
      `;
      break;

    case 'rider-otp':
      bodyHtml = `
        <div class="app-screen rider-otp-screen">
          <div class="screen-header">
            <button class="icon-btn" onclick="actions.navigate('rider', 'rider-pickup')">←</button>
            <h2>Complete Delivery</h2>
            <div style="width:24px"></div>
          </div>

          <div class="screen-body">
            <div class="customer-drop-banner" style="background:#eff6ff; border:1px solid #bfdbfe; padding:14px; border-radius:14px; display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
              <div>
                <small style="font-size:10px; font-weight:800; color:#1e40af;">CUSTOMER DROP-OFF</small>
                <strong style="display:block; font-size:14px; color:#1e3a8a;">${order.buyerName}</strong>
                <p style="font-size:11px; color:#2563eb;">${order.deliveryAddress}</p>
              </div>
              <button style="background:white; border:1px solid #3b82f6; color:#2563eb; padding:6px 12px; border-radius:8px; font-weight:800; font-size:12px; cursor:pointer;" onclick="actions.openModal('phone-modal')">📞 Call</button>
            </div>

            <!-- Mandatory 4-Digit Customer OTP Input (DEL-008, D-041) -->
            <div class="rider-otp-keypad-card">
              <span style="font-size:13px; font-weight:800; color:#111827; display:block;">🔐 Enter Customer Delivery OTP</span>
              <p style="font-size:11px; color:#6b7280; margin:4px 0 12px;">Ask customer for the 4-digit code shown in their app.</p>
              
              <div style="display:flex; justify-content:center; gap:8px; margin-bottom:12px;">
                <span class="otp-box" style="width:42px; height:46px; border:2px solid #10b981; font-size:22px; font-weight:900;">${state.riderPin[0] || '•'}</span>
                <span class="otp-box" style="width:42px; height:46px; border:2px solid #10b981; font-size:22px; font-weight:900;">${state.riderPin[1] || '•'}</span>
                <span class="otp-box" style="width:42px; height:46px; border:2px solid #10b981; font-size:22px; font-weight:900;">${state.riderPin[2] || '•'}</span>
                <span class="otp-box" style="width:42px; height:46px; border:2px solid #10b981; font-size:22px; font-weight:900;">${state.riderPin[3] || '•'}</span>
              </div>

              <!-- Interactive Numeric Keypad -->
              <div class="keypad-grid">
                <button class="keypad-btn" onclick="actions.appendRiderPin('1')">1</button>
                <button class="keypad-btn" onclick="actions.appendRiderPin('2')">2</button>
                <button class="keypad-btn" onclick="actions.appendRiderPin('3')">3</button>
                <button class="keypad-btn" onclick="actions.appendRiderPin('4')">4</button>
                <button class="keypad-btn" onclick="actions.appendRiderPin('5')">5</button>
                <button class="keypad-btn" onclick="actions.appendRiderPin('6')">6</button>
                <button class="keypad-btn" onclick="actions.appendRiderPin('7')">7</button>
                <button class="keypad-btn" onclick="actions.appendRiderPin('8')">8</button>
                <button class="keypad-btn" onclick="actions.appendRiderPin('9')">9</button>
                <button class="keypad-btn" onclick="actions.clearRiderPin()">C</button>
                <button class="keypad-btn" onclick="actions.appendRiderPin('0')">0</button>
                <button class="keypad-btn" onclick="actions.backspaceRiderPin()">⌫</button>
              </div>

              <button class="btn-success-solid full-width" onclick="actions.completeDeliveryWithOtp()">
                Verify OTP & Complete Delivery ✓
              </button>
            </div>
          </div>
        </div>
      `;
      break;

    case 'rider-cod':
      bodyHtml = `
        <div class="app-screen rider-cod-screen">
          <div class="screen-header">
            <button class="icon-btn" onclick="actions.navigate('rider', 'rider-shift')">←</button>
            <h2>COD Cash Wallet</h2>
            <div style="width:24px"></div>
          </div>

          <div class="screen-body">
            <!-- Running COD Liability & Threshold Alert (COD-001, D-066) -->
            <div class="cod-hero-card" style="background:linear-gradient(135deg, #78350f, #92400e); color:white; padding:18px; border-radius:18px; margin-bottom:16px; box-shadow:var(--shadow-md);">
              <span style="font-size:10px; font-weight:800; color:#fde68a;">RUNNING CASH LIABILITY</span>
              <h2 style="font-size:32px; font-weight:900; margin:4px 0;">₹${(rider.codRunningLiabilityPaise / 100).toFixed(2)}</h2>
              <div class="threshold-bar-wrap" style="background:rgba(255,255,255,0.2); height:6px; border-radius:3px; margin:8px 0;">
                <div class="threshold-bar-fill" style="width: 65%; background:#fbbf24; height:100%; border-radius:3px;"></div>
              </div>
              <p style="font-size:11px; color:#fef3c7;">Limit: ₹1,000.00 · Headroom: ₹350.00 before deposit required.</p>
            </div>

            <h4 class="section-title">Remit Cash via UPI / Bank (COD-004)</h4>
            <div class="remit-action-card" style="background:white; border:1px solid #e5e7eb; border-radius:16px; padding:16px; margin-bottom:20px;">
              <p style="font-size:12px; color:#475569; margin-bottom:12px;">Deposit collected cash to Duggu Operations Account:</p>
              
              <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:14px; text-align:center; margin-bottom:14px;">
                <div style="font-size:32px; margin-bottom:6px;">📱</div>
                <strong style="font-size:13px; color:#111827; display:block;">UPI: duggu.ops@hdfcbank</strong>
                <small style="color:#059669; font-weight:700;">HDFC Bank · Current Account</small>
              </div>

              <div class="form-group" style="margin-bottom:14px;">
                <label style="font-size:12px; font-weight:700; color:#374151; display:block; margin-bottom:6px;">Enter Bank UTR Reference:</label>
                <input type="text" value="482910492810" class="styled-input editable-input" style="width:100%; border:1px solid #cbd5e1; border-radius:8px; padding:10px; font-size:13px;" />
              </div>

              <button class="btn-primary full-width" onclick="actions.openModal('remit-modal')">
                Submit Remittance Proof (₹650.00) →
              </button>
            </div>
          </div>
        </div>
      `;
      break;

    default:
      bodyHtml = `<div>Screen not found</div>`;
  }

  return `
    ${bodyHtml}
    <nav class="mobile-bottom-nav">
      <button class="bottom-nav-item ${screenId === 'rider-shift' ? 'active' : ''}" onclick="actions.navigate('rider', 'rider-shift')">
        <span class="bottom-nav-icon">🗺️</span>
        <span>Map</span>
      </button>
      <button class="bottom-nav-item ${screenId === 'rider-offer' ? 'active' : ''}" onclick="actions.navigate('rider', 'rider-offer')">
        <span class="bottom-nav-icon">⚡</span>
        <span>Offers</span>
      </button>
      <button class="bottom-nav-item ${screenId === 'rider-pickup' || screenId === 'rider-otp' ? 'active' : ''}" onclick="actions.navigate('rider', 'rider-pickup')">
        <span class="bottom-nav-icon">📦</span>
        <span>Trip</span>
      </button>
      <button class="bottom-nav-item ${screenId === 'rider-cod' ? 'active' : ''}" onclick="actions.navigate('rider', 'rider-cod')">
        <span class="bottom-nav-icon">💵</span>
        <span>Wallet</span>
      </button>
    </nav>
    <div class="device-home-bar">
      <div class="home-bar-pill"></div>
    </div>
  `;
}
