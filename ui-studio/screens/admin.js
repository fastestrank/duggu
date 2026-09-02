/**
 * Duggu UI Studio — Admin & Operations Web Portal Screens (Enhanced & Interactive)
 */

export function renderAdminScreen(screenId, state, actions) {
  const kpis = state.mockData.adminKpis;
  const order = state.activeOrder;

  switch (screenId) {
    case 'admin-today':
      return `
        <div class="admin-view admin-today-view">
          <div class="admin-view-header">
            <div>
              <h2>Today in Hisar (Operations Dashboard)</h2>
              <p style="color:#64748b; font-size:13px; margin-top:2px;">Real-time platform metrics for active municipal launch zone.</p>
            </div>
            <div style="display:flex; gap:10px; align-items:center;">
              <span class="status-pill success">● System Live & Healthy</span>
              <span style="background:#f1f5f9; padding:4px 10px; border-radius:6px; font-size:12px; font-weight:700; color:#475569;">Hisar, Haryana</span>
            </div>
          </div>

          <div class="admin-kpi-grid">
            <div class="kpi-box">
              <span class="kpi-label">TOTAL ORDERS TODAY</span>
              <h3 class="editable" data-edit-key="kpiOrders">${kpis.todayOrders}</h3>
              <span class="kpi-sub positive">↑ +14% vs yesterday</span>
            </div>
            <div class="kpi-box">
              <span class="kpi-label">GROSS MERCHANDISE VALUE (GMV)</span>
              <h3 class="editable" data-edit-key="kpiGmv">₹${(kpis.todayGmvPaise / 100).toFixed(2)}</h3>
              <span class="kpi-sub positive">Avg Basket: ₹388.00</span>
            </div>
            <div class="kpi-box">
              <span class="kpi-label">ACTIVE VENDORS</span>
              <h3>${kpis.activeVendors}</h3>
              <span class="kpi-sub">12 / 14 Online in Zone</span>
            </div>
            <div class="kpi-box">
              <span class="kpi-label">FLEET RIDERS ON DUTY</span>
              <h3>${kpis.activeRiders}</h3>
              <span class="kpi-sub positive">Avg Pickup SLA: 4.2m</span>
            </div>
          </div>

          <div class="admin-two-col-grid">
            <div class="admin-panel-card">
              <div class="panel-header-row">
                <h4>Live Order State Pipeline</h4>
                <button class="btn-sm" style="background:#f1f5f9; border:1px solid #cbd5e1; padding:4px 10px; border-radius:6px; font-size:11px; font-weight:700; cursor:pointer;" onclick="actions.navigate('admin', 'admin-dispatch')">View Dispatch Console →</button>
              </div>
              <div class="pipeline-row">
                <div class="pipeline-segment">
                  <strong>3</strong>
                  <small>Placed</small>
                </div>
                <div class="pipeline-segment">
                  <strong>8</strong>
                  <small>Kitchen Prep</small>
                </div>
                <div class="pipeline-segment highlight">
                  <strong style="color:#059669;">2</strong>
                  <small>60s Offer</small>
                </div>
                <div class="pipeline-segment">
                  <strong>14</strong>
                  <small>In Transit</small>
                </div>
              </div>
            </div>

            <div class="admin-panel-card">
              <div class="panel-header-row">
                <h4>Exceptions & Attention Required</h4>
                <span class="status-pill warning">2 Pending Review</span>
              </div>
              <div style="display:flex; flex-direction:column; gap:10px;">
                <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:10px; padding:12px; display:flex; gap:10px; align-items:center; cursor:pointer;" onclick="actions.navigate('admin', 'admin-sla')">
                  <span style="font-size:22px;">⏱️</span>
                  <div style="flex:1;">
                    <strong style="font-size:12px; color:#92400e; display:block;">Vendor Non-Response Alert: Store #04</strong>
                    <small style="color:#b45309;">Elapsed 11m · Manual intervention permitted</small>
                  </div>
                  <span style="font-size:11px; font-weight:800; color:#b45309;">Review →</span>
                </div>

                <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:12px; display:flex; gap:10px; align-items:center; cursor:pointer;" onclick="actions.navigate('admin', 'admin-cod')">
                  <span style="font-size:22px;">💵</span>
                  <div style="flex:1;">
                    <strong style="font-size:12px; color:#1e40af; display:block;">Rider COD Remittance Awaiting Verification</strong>
                    <small style="color:#2563eb;">Suresh Kumar · ₹650.00 UPI Deposit</small>
                  </div>
                  <span style="font-size:11px; font-weight:800; color:#2563eb;">Verify →</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

    case 'admin-dispatch':
      return `
        <div class="admin-view admin-dispatch-view">
          <div class="admin-view-header">
            <div>
              <h2>Live 3-Stage Dispatch Console (D-049, DEL-005)</h2>
              <p style="color:#64748b; font-size:13px; margin-top:2px;">Automated Rider Offers (3x60s) → Operations Intervention → T+15m Auto-Cancellation Cutoff</p>
            </div>
            <button class="btn-primary" onclick="actions.openModal('manual-dispatch-modal')">⚡ Manual Dispatch Override</button>
          </div>

          <table class="styled-data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Store Name</th>
                <th>Customer Address</th>
                <th>Dispatch Stage</th>
                <th>Current Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr style="background:#ecfdf5;">
                <td><strong>${order.orderId}</strong></td>
                <td>Model Town Rasoi</td>
                <td>Sector 13 (2.8 km route)</td>
                <td><span class="status-pill success">Stage 1: Offer 1/3 (52s)</span></td>
                <td>Offered to: Suresh Kumar</td>
                <td><button style="border:1px solid #10b981; background:white; color:#059669; font-weight:700; padding:4px 10px; border-radius:6px; cursor:pointer;" onclick="actions.openModal('manual-dispatch-modal')">Reassign</button></td>
              </tr>
              <tr>
                <td><strong>ORD-HSR-1048</strong></td>
                <td>Hisar Fresh Mart</td>
                <td>Urban Estate II (1.4 km)</td>
                <td><span class="status-pill info">Picked Up · In Transit</span></td>
                <td>Rider: Vikas Singh</td>
                <td><button style="border:1px solid #cbd5e1; background:white; font-weight:700; padding:4px 10px; border-radius:6px; cursor:pointer;">Track</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      `;

    case 'admin-sla':
      return `
        <div class="admin-view admin-sla-view">
          <div class="admin-view-header">
            <div>
              <h2>Vendor Non-Response & SLA Queue (D-063, ORD-005)</h2>
              <p style="color:#64748b; font-size:13px; margin-top:2px;">Stores with pending orders nearing 10m alert or 20m auto-cancellation cutoff.</p>
            </div>
          </div>

          <table class="styled-data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Vendor Store</th>
                <th>Amount</th>
                <th>Elapsed Wait</th>
                <th>SLA Severity</th>
                <th>Admin Action</th>
              </tr>
            </thead>
            <tbody>
              <tr style="background:#fff1f2;">
                <td><strong>ORD-HSR-1047</strong></td>
                <td>Bake N Shake (Sector 13)</td>
                <td>₹320.00 (Prepaid UPI)</td>
                <td><strong style="color:#dc2626;">12m 40s</strong></td>
                <td><span class="status-pill danger">T+10m Alert Breached</span></td>
                <td>
                  <button class="btn-danger-solid" style="padding:6px 12px; font-size:12px;" onclick="actions.openModal('cancel-refund-modal')">
                    Cancel & Refund Customer (₹320.00)
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      `;

    case 'admin-cod':
      return `
        <div class="admin-view admin-cod-view">
          <div class="admin-view-header">
            <div>
              <h2>Finance: COD Remittance Reconciliation (COD-006, D-066)</h2>
              <p style="color:#64748b; font-size:13px; margin-top:2px;">Audit and verify rider cash remittances with non-overwriting ledger integrity.</p>
            </div>
          </div>

          <table class="styled-data-table">
            <thead>
              <tr>
                <th>Remit ID</th>
                <th>Rider Partner</th>
                <th>Declared Amount</th>
                <th>Channel / Reference</th>
                <th>Status</th>
                <th>Audit Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>RMT-8841</code></td>
                <td>Suresh Kumar (🛵 Splendor)</td>
                <td><strong>₹650.00</strong></td>
                <td>UPI · UTR: <code>482910492810</code></td>
                <td><span class="status-pill warning">Pending Verification</span></td>
                <td style="display:flex; gap:6px;">
                  <button class="btn-primary" style="padding:6px 12px; font-size:12px;" onclick="actions.openModal('verify-cod-modal')">Verify ✓</button>
                  <button class="btn-danger-outline" style="padding:6px 12px; font-size:12px;">Reject</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      `;

    case 'admin-settlements':
      return `
        <div class="admin-view admin-settlements-view">
          <div class="admin-view-header">
            <div>
              <h2>Finance: Weekly Settlement Console (SET-001..012)</h2>
              <p style="color:#64748b; font-size:13px; margin-top:2px;">Monday 00:00 to Sunday 23:59 IST cycle batch payouts and UTR recording.</p>
            </div>
            <button class="btn-primary" onclick="actions.openModal('run-settlement-modal')">Run Weekly Settlement Batch</button>
          </div>

          <table class="styled-data-table">
            <thead>
              <tr>
                <th>Partner Name</th>
                <th>Category</th>
                <th>Completed Orders</th>
                <th>Gross Sales</th>
                <th>1% Commission</th>
                <th>Net Payable</th>
                <th>Payout Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Model Town Rasoi</strong></td>
                <td>Restaurant</td>
                <td>48</td>
                <td>₹18,640.00</td>
                <td>− ₹186.40</td>
                <td><strong style="color:#059669;">₹18,453.60</strong></td>
                <td><span class="status-pill success">Settled (HDFC88419201)</span></td>
              </tr>
              <tr>
                <td><strong>Hisar Fresh Mart</strong></td>
                <td>Grocery</td>
                <td>26</td>
                <td>₹9,450.00</td>
                <td>− ₹94.50</td>
                <td><strong style="color:#059669;">₹9,355.50</strong></td>
                <td><span class="status-pill warning">Pending Batch Approval</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      `;

    case 'admin-support':
      return `
        <div class="admin-view admin-support-view">
          <div class="admin-view-header">
            <div>
              <h2>Central Support Desk (SUP-001..014)</h2>
              <p style="color:#64748b; font-size:13px; margin-top:2px;">Triage customer, vendor, and rider tickets with Urgent (10m) and Normal (4h) SLA timers.</p>
            </div>
          </div>

          <table class="styled-data-table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Requester</th>
                <th>Issue Category</th>
                <th>Related Order</th>
                <th>SLA Timer</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr style="background:#fef2f2;">
                <td><code>SUP-HSR-8841</code></td>
                <td>Aman Sharma (Buyer)</td>
                <td>⏱️ Order Delayed</td>
                <td>ORD-HSR-1049</td>
                <td><strong style="color:#dc2626;">06m left (Urgent)</strong></td>
                <td><span class="status-pill danger">Open</span></td>
                <td><button class="btn-primary" style="padding:6px 12px; font-size:12px;" onclick="actions.openModal('resolve-ticket-modal')">Resolve</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      `;

    default:
      return `<div>Screen not found</div>`;
  }
}
