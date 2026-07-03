# CenturyInvest — Premium Investment Platform

A complete, production-ready fintech investment platform built with semantic HTML5, modern CSS3 (Grid/Flexbox), and vanilla ES6+ JavaScript. No frameworks, no build step — open and run.

## 🚀 Quick Start

No installation required. This is a static site.

**Option 1 — Open directly**
Double-click `index.html` to open in your browser.

**Option 2 — Local server (recommended, fixes relative-path issues)**
```bash
# Python
python3 -m http.server 8080

# Node
npx serve .

# VS Code
Right-click index.html → "Open with Live Server"
```
Then visit `http://localhost:8080`.

**Option 3 — Deploy**
Drag the entire folder into Netlify, Vercel, or any static host. No build command needed.

## 📁 Project Structure

```
centuryinvest/
├── index.html                  Homepage
├── assets/
│   ├── css/
│   │   ├── design-system.css   Tokens: colors, spacing, radius, shadows, typography, buttons, cards
│   │   ├── nav.css             Navbar, mega-menu, ticker, mobile drawer, footer
│   │   ├── home.css            Hero, plans, calculator, markets, features, testimonials, FAQ
│   │   ├── auth.css            Login/signup/2FA/OTP layouts
│   │   ├── dashboard.css       Investor dashboard sidebar, KPI cards, tables, charts
│   │   └── admin.css           Admin panel, modals, CMS editor, settings tabs
│   └── js/
│       ├── main.js             Ticker, nav, FAQ accordion, calculator, count-up, scroll reveal
│       └── dashboard.js        Chart.js configs, sidebar toggle, table sort, modals
├── pages/
│   ├── plans.html, markets.html, about.html, security.html, careers.html,
│   │   contact.html, resources.html, blog.html, faq.html, privacy.html, terms.html
│   ├── auth/
│   │   ├── signup.html, login.html, forgot-password.html, reset-password.html,
│   │   │   verify-email.html, 2fa-setup.html
│   ├── dashboard/   (investor-facing, requires login in production)
│   │   ├── overview.html, portfolio.html, investments.html, deposits.html,
│   │   │   withdrawals.html, transactions.html, notifications.html,
│   │   │   referrals.html, kyc.html, profile.html, security-settings.html
│   └── admin/       (staff-facing, requires admin auth in production)
│       ├── overview.html, users.html, plans.html, deposits.html, withdrawals.html,
│       │   kyc.html, cms.html, support.html, reports.html, settings.html
```

## 🎨 Design System

| Token | Value |
|---|---|
| Primary | `#1B6FE8` (blue) |
| Accent | `#00D4AA` (teal) |
| Highlight | `#F5C842` (gold) |
| Background | `#050B18` |
| Surface | `#0A1628` |
| Font (display) | Syne |
| Font (body) | Inter |
| Spacing scale | 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px |
| Radius scale | 4, 8, 12, 16, 20, 24px |

All tokens live in `assets/css/design-system.css` as CSS custom properties — change once, updates everywhere.

## ⚙️ Functional Highlights

- **Live ticker bar** — scrolling market prices (mock data, swap in a real feed via `assets/js/main.js → TICKER_DATA`)
- **ROI calculator** — live-updating investment projections on homepage and Plans page
- **Chart.js dashboards** — portfolio performance, allocation doughnut, earnings bar charts (investor + admin)
- **Full auth flow** — signup → email verification (OTP) → 2FA setup → dashboard
- **Admin approval workflows** — one-click approve/reject for deposits, withdrawals, KYC with toast feedback
- **Responsive** — mobile-first breakpoints at 640px, 768px, 1024px, 1280px
- **Accessible** — semantic landmarks, ARIA labels, visible focus states, keyboard-navigable menus

## 🔌 Connecting a Real Backend

This is a frontend-only build. To make it functional:
1. Replace mock data in `assets/js/dashboard.js` (chart datasets) and table rows with API calls.
2. Wire up `signupForm`, `loginForm`, deposit/withdrawal forms in each page's inline `<script>` to your backend endpoints (see Master README V5 spec, section 8, for suggested REST routes).
3. Add real authentication/session guards before `dashboard/` and `admin/` routes.
4. Replace the Chart.js CDN data with live portfolio data from your database.

## 📱 Responsive Breakpoints

| Breakpoint | Target |
|---|---|
| 320px+ | Mobile |
| 768px+ | Tablet |
| 1024px+ | Laptop |
| 1280px+ | Desktop |

## ♿ Accessibility

WCAG 2.2-conscious: semantic `<header>`/`<nav>`/`<main>`/`<footer>`, skip-friendly heading hierarchy, `aria-label`s on icon-only buttons, visible `:focus-visible` outlines, and `prefers-reduced-motion` support baked into the design system.

---
Built for CenturyInvest · 2025
