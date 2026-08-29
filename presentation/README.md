# Duggu Client Presentation Website

An interactive, high-end HTML/CSS/JS presentation website tailored for non-technical business owners, investors, and stakeholders in Hisar, Haryana.

---

## 🌟 Key Features

1. **Four Synchronized Device Mockups**:
   - Customer Android App (Sector 13 ordering flow)
   - Vendor Merchant App (Loud order alerts & prep timers)
   - Rider Delivery Partner App (Turn-by-turn routing & OTP proof)
   - Admin Operations Web Hub (Live KPIs, COD reconciliation & dispatch)
2. **Interactive Order Simulator**:
   - 15-stage animated business orchestration demonstrating what happens behind the scenes when a customer taps **"Place Order"**.
3. **Interactive Duggu Ecosystem**:
   - Dynamic component inspector highlighting the 4 frontends and 7 core backend engines (Payments, Dispatch, COD, Settlements, Support, Ledgers, Reporting).
4. **Resilient Failure & Exception Simulator**:
   - 6 real-world edge cases (Payment app crashes, merchant timeouts, rider dropouts, missing grocery items) demonstrating robust engineering.
5. **Business & Financial Clarity**:
   - Why development costs what it costs (8 value pillars)
   - One-time build vs. monthly operating expenses
   - Maintenance & Operations ("Vehicle on the road" analogy)
   - Lean Day-1 Team vs. Scaling Team structure
   - 100% Client Intellectual Property & Source Code Ownership
   - 21-Question Executive FAQ
6. **Presentation & PDF Ready**:
   - Built-in Fullscreen Presentation Mode with keyboard arrow shortcuts (`F`, `←`, `→`, `Space`, `Esc`).
   - Clean Print / PDF stylesheet for high-resolution executive proposals.

---

## 🚀 How to View & Present

### Option 1: Direct File Opening (Offline)
Simply open `presentation/index.html` in any modern web browser (Chrome, Edge, Safari, Firefox). Zero build step or internet connection required.

```bash
# macOS
open presentation/index.html

# Linux
xdg-open presentation/index.html

# Windows
start presentation/index.html
```

### Option 2: Local HTTP Server
```bash
# Using Python
python3 -m http.server 8000 --directory presentation

# Then open http://localhost:8000 in your browser
```

---

## ⌨️ Presentation Keyboard Shortcuts

| Key | Action |
|---|---|
| `F` | Toggle Fullscreen Presentation Mode |
| `→` or `Space` | Next Slide / Section |
| `←` | Previous Slide / Section |
| `Esc` | Exit Presentation Mode |
| `Ctrl+P` / `Cmd+P` | Export / Print to PDF |

---

## 📄 Exporting to PDF

1. Open `presentation/index.html` in Google Chrome or Safari.
2. Press `Cmd+P` (macOS) or `Ctrl+P` (Windows).
3. Set Destination to **"Save as PDF"**.
4. Enable **"Background graphics"**.
5. Click **Save**. The custom print stylesheet will automatically format the proposal into an elegant executive document with navigation and widgets hidden.
