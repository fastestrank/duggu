/**
 * Duggu UI Studio — Vendor Store Application Screens (Enhanced & Interactive)
 */

export function renderVendorScreen(screenId, state, actions) {
  const store = state.mockData.stores[0];
  const order = state.activeOrder;

  let bodyHtml = '';

  switch (screenId) {
    case 'vendor-alert':
      bodyHtml = `
        <div class="app-screen vendor-alert-screen">
          <div class="ringing-top-banner">
            <span class="bell-animation">🔔</span>
            <div>
              <h3 style="font-size:15px; font-weight:900;">INCOMING ORDER RINGING!</h3>
              <p style="font-size:11px; opacity:0.9;">Vendor Audio Loop Active · Auto-alerts Ops at T+10m</p>
            </div>
          </div>

          <div class="screen-body">
            <div class="vendor-order-alert-card">
              <div class="alert-order-header">
                <span class="order-badge-pill">NEW ORDER</span>
                <span style="font-weight:800; font-size:13px;">${order.orderId}</span>
                <span class="order-amount-pill">₹${(order.totalPaise / 100).toFixed(2)}</span>
              </div>

              <div class="sla-countdown-box">
                <span style="font-size:10px; font-weight:800; color:#b91c1c; display:block;">ACCEPTANCE DEADLINE:</span>
                <strong class="timer-countdown-text" id="vendorCountdownText">09:42 remaining</strong>
                <div class="progress-bar-wrap">
                  <div class="progress-bar-fill" style="width: 75%;"></div>
                </div>
              </div>

              <div class="order-items-preview-list" style="margin-bottom:14px;">
                ${order.items.map(it => `
                  <div style="display:flex; justify-content:space-between; font-size:13px; padding:6px 0; border-bottom:1px solid #f3f4f6;">
                    <span style="font-weight:700; color:#111827;">${it.qty}x ${it.name} ${it.variant ? `(${it.variant})` : ''}</span>
                    <span style="font-weight:800;">₹${((it.pricePaise * it.qty) / 100).toFixed(2)}</span>
                  </div>
                `).join('')}
              </div>

              <div class="prep-slider-box" style="margin-bottom:16px;">
                <label style="font-size:12px; font-weight:700; color:#374151; display:block;">Set Kitchen Preparation Time:</label>
                <div class="prep-chips-row">
                  <button class="prep-chip ${state.vendorPrepMins === 15 ? 'active' : ''}" onclick="actions.setVendorPrepTime(15)">15m</button>
                  <button class="prep-chip ${state.vendorPrepMins === 25 ? 'active' : ''}" onclick="actions.setVendorPrepTime(25)">25m</button>
                  <button class="prep-chip ${state.vendorPrepMins === 35 ? 'active' : ''}" onclick="actions.setVendorPrepTime(35)">35m</button>
                  <button class="prep-chip ${state.vendorPrepMins === 45 ? 'active' : ''}" onclick="actions.setVendorPrepTime(45)">45m</button>
                </div>
              </div>

              <div class="vendor-action-buttons-grid">
                <button class="btn-danger-outline" onclick="actions.openModal('reject-modal')">
                  Reject Order
                </button>
                <button class="btn-success-solid" onclick="actions.vendorAcceptOrder()">
                  Accept (${state.vendorPrepMins || 25}m) ✓
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
      break;

    case 'vendor-orders':
      bodyHtml = `
        <div class="app-screen vendor-orders-screen">
          <div class="store-top-appbar" style="background:white; padding:14px 18px; border-bottom:1px solid #e5e7eb; display:flex; justify-content:space-between; align-items:center;">
            <div style="display:flex; align-items:center; gap:10px;">
              <div style="width:10px; height:10px; border-radius:50%; background:#10b981;"></div>
              <div>
                <strong class="editable" data-edit-key="vendorStoreName" style="font-size:14px; color:#111827; display:block;">${store.name}</strong>
                <small style="color:#6b7280; font-size:11px;">Accepting Orders (Hisar Zone)</small>
              </div>
            </div>
            <span class="status-pill success">OPEN</span>
          </div>

          <div class="orders-tab-filter" style="display:flex; background:#e2e8f0; padding:4px; margin:12px 16px; border-radius:10px;">
            <button style="flex:1; border:none; background:white; font-weight:800; font-size:12px; padding:6px; border-radius:8px; color:#111827;">Active (${order.status === 'PREPARING' || order.status === 'ACCEPTED' ? '1' : '0'})</button>
            <button style="flex:1; border:none; background:transparent; font-weight:700; font-size:12px; padding:6px; color:#64748b;">Ready (${order.status === 'READY' ? '1' : '0'})</button>
            <button style="flex:1; border:none; background:transparent; font-weight:700; font-size:12px; padding:6px; color:#64748b;">Past (18)</button>
          </div>

          <div class="screen-body">
            <div class="active-kitchen-card" style="background:white; border-radius:16px; border:1px solid #e5e7eb; padding:16px; box-shadow:var(--shadow-sm);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                <div>
                  <span style="font-size:11px; font-weight:800; background:#f1f5f9; padding:2px 6px; border-radius:4px; color:#334155;">${order.orderId}</span>
                  <strong style="font-size:14px; color:#111827; margin-left:6px;">${order.buyerName}</strong>
                </div>
                <span class="status-pill warning">PREPARING (18m left)</span>
              </div>

              <div class="kitchen-items-list" style="margin-bottom:14px;">
                ${order.items.map(it => `
                  <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #f3f4f6;">
                    <span style="font-size:13px; font-weight:700; color:#111827;">${it.qty}x ${it.name} ${it.variant ? `(${it.variant})` : ''}</span>
                    <button style="border:1px solid #fca5a5; background:#fee2e2; color:#b91c1c; font-size:10px; font-weight:700; padding:3px 8px; border-radius:6px; cursor:pointer;" onclick="actions.navigate('vendor', 'vendor-item-unavail')">
                      Out of Stock?
                    </button>
                  </div>
                `).join('')}
              </div>

              <button class="btn-primary full-width" onclick="actions.navigate('vendor', 'vendor-ready')">
                Mark Order Ready for Pickup →
              </button>
            </div>
          </div>
        </div>
      `;
      break;

    case 'vendor-ready':
      bodyHtml = `
        <div class="app-screen vendor-ready-screen">
          <div class="screen-header">
            <button class="icon-btn" onclick="actions.navigate('vendor', 'vendor-orders')">←</button>
            <h2>Handover & Dispatch</h2>
            <div style="width:24px"></div>
          </div>

          <div class="screen-body">
            <div class="ready-banner-card" style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:16px; padding:18px; text-align:center; margin-bottom:16px;">
              <span style="font-size:32px;">📦</span>
              <h3 style="color:#065f46; font-size:16px; font-weight:800; margin:6px 0;">Order Packed & Ready</h3>
              <p style="color:#047857; font-size:12px;">Rider Suresh Kumar is arriving at your store counter.</p>
            </div>

            <div class="order-summary-box" style="background:white; border-radius:14px; border:1px solid #e5e7eb; padding:14px; margin-bottom:16px;">
              <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:8px;">
                <span style="color:#6b7280;">Order ID</span>
                <strong style="color:#111827;">${order.orderId}</strong>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:8px;">
                <span style="color:#6b7280;">Assigned Rider</span>
                <strong style="color:#111827;">Suresh Kumar (🛵 Splendor)</strong>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:13px;">
                <span style="color:#6b7280;">Items to Handover</span>
                <strong style="color:#111827;">3 Packed Containers</strong>
              </div>
            </div>

            <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:12px; padding:12px; display:flex; gap:10px; align-items:center; margin-bottom:20px;">
              <span style="font-size:20px;">⚠️</span>
              <p style="font-size:11px; color:#92400e;"><strong>Physical Handover Rule (D-059):</strong> Ensure rider confirms order reference <strong>#1049</strong> before handover.</p>
            </div>

            <button class="btn-primary full-width" onclick="actions.vendorConfirmReady()">
              Confirm Handover to Rider ✓
            </button>
          </div>
        </div>
      `;
      break;

    case 'vendor-item-unavail':
      bodyHtml = `
        <div class="app-screen vendor-item-unavail-screen">
          <div class="screen-header">
            <button class="icon-btn" onclick="actions.navigate('vendor', 'vendor-orders')">←</button>
            <h2>Report Out of Stock</h2>
            <div style="width:24px"></div>
          </div>

          <div class="screen-body">
            <div style="background:#fff1f2; border:1px solid #fecdd3; padding:12px; border-radius:12px; display:flex; gap:10px; align-items:center; margin-bottom:14px;">
              <span style="font-size:22px;">⚠️</span>
              <div>
                <strong style="font-size:12px; color:#9f1239;">Single-Item Cancellation (ORD-007)</strong>
                <p style="font-size:11px; color:#be123c;">Selected item will be cancelled and automatically refunded to customer.</p>
              </div>
            </div>

            <h4 class="section-title">Select Item to Cancel:</h4>
            <div class="unavail-select-list" style="display:flex; flex-direction:column; gap:8px; margin-bottom:16px;">
              <label style="background:white; border:2px solid #ef4444; border-radius:12px; padding:12px; display:flex; gap:10px; align-items:center; cursor:pointer;">
                <input type="radio" name="oos" checked />
                <div>
                  <strong style="font-size:13px; color:#111827; display:block;">Gulab Jamun (2 Pcs)</strong>
                  <small style="color:#6b7280;">Item Total: ₹70.00 · Instant Refund</small>
                </div>
              </label>
              <label style="background:white; border:1px solid #e5e7eb; border-radius:12px; padding:12px; display:flex; gap:10px; align-items:center; cursor:pointer;">
                <input type="radio" name="oos" />
                <div>
                  <strong style="font-size:13px; color:#111827; display:block;">Special Paneer Butter Masala</strong>
                  <small style="color:#6b7280;">Item Total: ₹260.00</small>
                </div>
              </label>
            </div>

            <div style="background:white; border:1px solid #e5e7eb; border-radius:12px; padding:14px; margin-bottom:18px;">
              <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:6px;">
                <span>Partial Refund to Customer</span>
                <strong style="color:#dc2626;">₹70.00</strong>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:800; border-top:1px dashed #cbd5e1; padding-top:6px;">
                <span>Updated Order Total</span>
                <span>₹371.00</span>
              </div>
            </div>

            <button class="btn-danger-solid full-width" onclick="actions.openModal('oos-success-modal')">
              Cancel Item & Refund Customer (₹70.00)
            </button>
          </div>
        </div>
      `;
      break;

    case 'vendor-catalog':
      bodyHtml = `
        <div class="app-screen vendor-catalog-screen">
          <div class="screen-header">
            <button class="icon-btn" onclick="actions.navigate('vendor', 'vendor-orders')">←</button>
            <h2>Menu & Availability</h2>
            <div style="width:24px"></div>
          </div>

          <div class="screen-body">
            <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:12px; padding:12px; display:flex; gap:10px; align-items:center; margin-bottom:16px;">
              <span style="font-size:20px;">🛡️</span>
              <div>
                <strong style="font-size:12px; color:#166534;">±10% Price Guard (CAT-010)</strong>
                <p style="font-size:11px; color:#15803d;">You can adjust prices within ±10% range. Larger changes require Admin review.</p>
              </div>
            </div>

            <div class="catalog-items-editor-list" style="display:flex; flex-direction:column; gap:12px; margin-bottom:20px;">
              ${store.menu.map(it => `
                <div style="background:white; border:1px solid #e5e7eb; border-radius:14px; padding:14px; box-shadow:var(--shadow-sm);">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <div>
                      <strong class="editable" data-edit-key="cat_item_${it.id}" style="font-size:14px; color:#111827;">${it.name}</strong>
                      <span style="font-size:10px; font-weight:700; color:#6b7280; display:block;">${it.category}</span>
                    </div>
                    <label style="display:flex; align-items:center; gap:6px; cursor:pointer;">
                      <span style="font-size:11px; font-weight:700; color:${it.isAvailable ? '#059669' : '#dc2626'}">${it.isAvailable ? 'In Stock' : 'Out of Stock'}</span>
                      <input type="checkbox" ${it.isAvailable ? 'checked' : ''} />
                    </label>
                  </div>

                  <div style="display:flex; justify-content:space-between; align-items:center; background:#f8fafc; padding:8px 12px; border-radius:8px;">
                    <span style="font-size:12px; color:#475569;">Base Price:</span>
                    <div style="display:flex; align-items:center; gap:4px;">
                      <span style="font-weight:700;">₹</span>
                      <input type="number" value="${(it.pricePaise / 100).toFixed(0)}" style="width:60px; padding:4px 6px; border:1px solid #cbd5e1; border-radius:6px; font-weight:800;" />
                      <small style="color:#94a3b8; font-size:10px;">(±10%)</small>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>

            <button class="btn-primary full-width" onclick="actions.openModal('catalog-saved-modal')">
              Save Catalog Changes ✓
            </button>
          </div>
        </div>
      `;
      break;

    case 'vendor-settlements':
      bodyHtml = `
        <div class="app-screen vendor-settlements-screen">
          <div class="screen-header">
            <button class="icon-btn" onclick="actions.navigate('vendor', 'vendor-orders')">←</button>
            <h2>Weekly Settlements</h2>
            <div style="width:24px"></div>
          </div>

          <div class="screen-body">
            <div class="settlement-hero-card" style="background:linear-gradient(135deg, #064e3b, #047857); color:white; padding:20px; border-radius:18px; margin-bottom:16px; box-shadow:var(--shadow-md);">
              <span style="font-size:10px; font-weight:800; letter-spacing:0.06em; color:#6ee7b7;">SETTLEMENT CYCLE (MON–SUN IST)</span>
              <h3 style="font-size:28px; font-weight:900; margin:6px 0;">₹18,453.60</h3>
              <p style="font-size:11px; opacity:0.9;">Transferred on Monday, 25 Aug · Bank UTR: <code>HDFC88419201</code></p>
            </div>

            <h4 class="section-title">Settlement Breakdown (SET-001)</h4>
            <div class="breakdown-card" style="background:white; border-radius:14px; border:1px solid #e5e7eb; padding:16px; margin-bottom:20px;">
              <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:8px;">
                <span>Gross Order Sales (48 Orders)</span>
                <strong>₹18,640.00</strong>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:8px; color:#dc2626;">
                <span>Duggu Platform Commission (1%)</span>
                <strong>− ₹186.40</strong>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:12px;">
                <span>Customer Delivery Deductions</span>
                <span style="color:#059669; font-weight:700;">₹0.00 (Free Launch)</span>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:16px; font-weight:900; border-top:1px dashed #cbd5e1; padding-top:10px; color:#059669;">
                <span>Net Vendor Payout</span>
                <span>₹18,453.60</span>
              </div>
            </div>

            <button class="btn-outline full-width" onclick="actions.openModal('invoice-modal')">
              📄 Download Tax Invoice & Payout Statement
            </button>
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
      <button class="bottom-nav-item ${screenId === 'vendor-alert' ? 'active' : ''}" onclick="actions.navigate('vendor', 'vendor-alert')">
        <span class="bottom-nav-icon">🔔</span>
        <span>Alerts</span>
      </button>
      <button class="bottom-nav-item ${screenId === 'vendor-orders' || screenId === 'vendor-ready' ? 'active' : ''}" onclick="actions.navigate('vendor', 'vendor-orders')">
        <span class="bottom-nav-icon">🍳</span>
        <span>Kitchen</span>
      </button>
      <button class="bottom-nav-item ${screenId === 'vendor-catalog' ? 'active' : ''}" onclick="actions.navigate('vendor', 'vendor-catalog')">
        <span class="bottom-nav-icon">📋</span>
        <span>Menu</span>
      </button>
      <button class="bottom-nav-item ${screenId === 'vendor-settlements' ? 'active' : ''}" onclick="actions.navigate('vendor', 'vendor-settlements')">
        <span class="bottom-nav-icon">💰</span>
        <span>Payouts</span>
      </button>
    </nav>
    <div class="device-home-bar">
      <div class="home-bar-pill"></div>
    </div>
  `;
}
