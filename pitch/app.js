/**
 * Duggu Executive Vision & Investor Pitch Deck — Master Controller
 * Features: 16-Slide Navigator, Live Unit Economics Calculator, One-Order Animator
 */

document.addEventListener('DOMContentLoaded', () => {
  initSlideNavigator();
  initRevenueCalculator();
  initOneOrderFlow();
});

/* ==========================================================================
   1. Slide Navigator & HUD Controller
   ========================================================================== */
let activeSlideIndex = 0;
let slideElements = [];

function initSlideNavigator() {
  slideElements = Array.from(document.querySelectorAll('.slide-page'));
  const counterEl = document.getElementById('hud-counter');
  const prevBtn = document.getElementById('hud-prev');
  const nextBtn = document.getElementById('hud-next');
  const quickSelect = document.getElementById('hud-select');

  // Populate quick select options
  if (quickSelect) {
    quickSelect.innerHTML = slideElements.map((slide, idx) => {
      const title = slide.querySelector('.slide-title')?.textContent?.trim() || `Slide ${idx + 1}`;
      const shortTitle = title.length > 28 ? title.substring(0, 26) + '...' : title;
      return `<option value="${idx}">Page ${idx + 1}: ${shortTitle}</option>`;
    }).join('');

    quickSelect.addEventListener('change', (e) => {
      goToSlide(parseInt(e.target.value, 10));
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => navigateSlide(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => navigateSlide(1));

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'SELECT') return;

    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      navigateSlide(1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      navigateSlide(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(slideElements.length - 1);
    }
  });

  // Intersection Observer for scroll tracking
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = slideElements.indexOf(entry.target);
        if (idx !== -1) {
          activeSlideIndex = idx;
          updateHudDisplay();
        }
      }
    });
  }, { threshold: 0.5 });

  slideElements.forEach(s => observer.observe(s));
}

function navigateSlide(direction) {
  const targetIndex = Math.max(0, Math.min(slideElements.length - 1, activeSlideIndex + direction));
  goToSlide(targetIndex);
}

function goToSlide(index) {
  activeSlideIndex = index;
  if (slideElements[index]) {
    slideElements[index].scrollIntoView({ behavior: 'smooth' });
    updateHudDisplay();
  }
}

function updateHudDisplay() {
  const counterEl = document.getElementById('hud-counter');
  const quickSelect = document.getElementById('hud-select');

  if (counterEl) counterEl.textContent = `${activeSlideIndex + 1} / ${slideElements.length}`;
  if (quickSelect) quickSelect.value = activeSlideIndex;
}

/* ==========================================================================
   2. Page 9: Interactive Unit Economics Calculator
   ========================================================================== */
function initRevenueCalculator() {
  const slider = document.getElementById('order-val-slider');
  const displayVal = document.getElementById('slider-order-amount');
  const vendorPayEl = document.getElementById('calc-vendor-pay');
  const riderPayEl = document.getElementById('calc-rider-pay');
  const dugguRevenueEl = document.getElementById('calc-duggu-revenue');

  if (!slider) return;

  function recalculate() {
    const orderVal = parseFloat(slider.value);
    if (displayVal) displayVal.textContent = `₹${orderVal}`;

    // 1% Commission launch model
    const commissionPct = 0.01;
    const commissionAmt = orderVal * commissionPct;
    const vendorPay = orderVal - commissionAmt;

    // Delivery assumption: ₹10 base + ₹2/km * 3km = ₹16.00 (Customer launch promo: ₹0 to ₹30)
    const riderPay = 35.00; // Flat average shift payout per delivery in Hisar
    const customerDeliveryFee = 0.00; // Promotional zero launch fee
    const dugguNet = commissionAmt; // Gross commission

    if (vendorPayEl) vendorPayEl.textContent = `₹${vendorPay.toFixed(2)}`;
    if (riderPayEl) riderPayEl.textContent = `₹${riderPay.toFixed(2)}`;
    if (dugguRevenueEl) {
      dugguRevenueEl.innerHTML = `
        <div style="font-size:1.8rem; font-weight:800; color:var(--brand-green-light);">₹${commissionAmt.toFixed(2)}</div>
        <div style="font-size:0.75rem; color:var(--text-muted); margin-top:4px;">1% Commission (₹${commissionAmt.toFixed(2)}) + Delivery Fee (₹${customerDeliveryFee.toFixed(2)})</div>
      `;
    }
  }

  slider.addEventListener('input', recalculate);
  recalculate();
}

/* ==========================================================================
   4. Lightbox Modal Controller
   ========================================================================== */
function openPitchLightbox(imgSrc, captionText) {
  const modal = document.getElementById('pitch-lightbox-modal');
  const imgEl = document.getElementById('pitch-lightbox-img');
  const captionEl = document.getElementById('pitch-lightbox-caption');

  if (modal && imgEl) {
    imgEl.src = imgSrc;
    if (captionEl) captionEl.textContent = captionText || 'Duggu Platform Screenshot';
    modal.classList.add('active');
  }
}

function closePitchLightbox() {
  const modal = document.getElementById('pitch-lightbox-modal');
  if (modal) {
    modal.classList.remove('active');
  }
}

// Global keyboard escape to close modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closePitchLightbox();
  }
});
