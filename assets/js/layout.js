/* ============================================================
   CENTURYINVEST – LAYOUT INJECTOR
   Injects shared nav + footer into every public page
   ============================================================ */
(function () {
  'use strict';

  /* ── Resolve root path ── */
  const depth = (window.location.pathname.match(/\//g) || []).length;
  const root  = depth <= 2 ? '../../' : depth === 3 ? '../../../' : '../../';

  /* ── Inject Ticker + Navbar ── */
  function navHTML() {
    const r = root;
    return `
<div class="ticker-bar" role="marquee" aria-label="Live market prices"><div class="ticker-inner"></div></div>
<header class="navbar">
  <div class="container">
    <nav class="navbar-inner" aria-label="Main navigation">
      <a href="${r}index.html" class="nav-logo" aria-label="CenturyInvest Home">
        <div class="logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M3 12l4-4 4 4 4-8 4 4" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 20h18" stroke-linecap="round"/></svg></div>
        <span class="logo-text">Century<span>Invest</span></span>
      </a>
      <ul class="nav-menu" role="list">
        <li class="nav-item">
          <a href="${r}pages/plans.html" class="nav-link">Plans <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></a>
          <div class="mega-menu">
            <a href="${r}pages/plans.html" class="mega-item"><div class="mega-icon" style="background:rgba(27,111,232,0.1)">🌱</div><div><div class="mega-item-title">Starter Plan</div><div class="mega-item-desc">From $100 · 1.8% daily ROI</div></div></a>
            <a href="${r}pages/plans.html" class="mega-item"><div class="mega-icon" style="background:rgba(0,212,170,0.1)">📈</div><div><div class="mega-item-title">Growth Plan</div><div class="mega-item-desc">From $1,000 · 2.8% daily ROI</div></div></a>
            <a href="${r}pages/plans.html" class="mega-item"><div class="mega-icon" style="background:rgba(245,200,66,0.1)">💎</div><div><div class="mega-item-title">Premium Plan</div><div class="mega-item-desc">From $5,000 · 4.2% daily ROI</div></div></a>
            <a href="${r}pages/plans.html" class="mega-item"><div class="mega-icon" style="background:rgba(139,92,246,0.1)">👑</div><div><div class="mega-item-title">Elite Plan</div><div class="mega-item-desc">From $25,000 · 6.0% daily ROI</div></div></a>
          </div>
        </li>
        <li class="nav-item"><a href="${r}pages/markets.html" class="nav-link">Markets</a></li>
        <li class="nav-item">
          <a href="${r}pages/about.html" class="nav-link">Company <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></a>
          <div class="mega-menu" style="min-width:360px">
            <a href="${r}pages/about.html"    class="mega-item"><div class="mega-icon" style="background:rgba(27,111,232,0.1)">🏛️</div><div><div class="mega-item-title">About Us</div><div class="mega-item-desc">Our mission and story</div></div></a>
            <a href="${r}pages/security.html" class="mega-item"><div class="mega-icon" style="background:rgba(34,197,94,0.1)">🔐</div><div><div class="mega-item-title">Security</div><div class="mega-item-desc">How we protect assets</div></div></a>
            <a href="${r}pages/careers.html"  class="mega-item"><div class="mega-icon" style="background:rgba(245,200,66,0.1)">🚀</div><div><div class="mega-item-title">Careers</div><div class="mega-item-desc">Join our team</div></div></a>
            <a href="${r}pages/contact.html"  class="mega-item"><div class="mega-icon" style="background:rgba(139,92,246,0.1)">💬</div><div><div class="mega-item-title">Contact</div><div class="mega-item-desc">We're here to help</div></div></a>
          </div>
        </li>
        <li class="nav-item">
          <a href="${r}pages/resources.html" class="nav-link">Learn <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></a>
          <div class="mega-menu" style="min-width:360px">
            <a href="${r}pages/resources.html" class="mega-item"><div class="mega-icon" style="background:rgba(27,111,232,0.1)">📚</div><div><div class="mega-item-title">Resources</div><div class="mega-item-desc">Guides and tools</div></div></a>
            <a href="${r}pages/blog.html"      class="mega-item"><div class="mega-icon" style="background:rgba(0,212,170,0.1)">✍️</div><div><div class="mega-item-title">Blog</div><div class="mega-item-desc">Market insights</div></div></a>
            <a href="${r}pages/faq.html"       class="mega-item"><div class="mega-icon" style="background:rgba(245,200,66,0.1)">❓</div><div><div class="mega-item-title">FAQ</div><div class="mega-item-desc">Common questions</div></div></a>
          </div>
        </li>
      </ul>
      <div class="nav-actions">
        <a href="${r}pages/auth/login.html"  class="btn btn-ghost hide-mobile">Log In</a>
        <a href="${r}pages/auth/signup.html" class="btn btn-primary">Get Started</a>
        <button class="nav-toggle" aria-label="Toggle menu"><span></span><span></span><span></span></button>
      </div>
    </nav>
  </div>
</header>
<nav class="mobile-nav">
  <div class="mobile-nav-header">
    <a href="${r}index.html" class="nav-logo"><div class="logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M3 12l4-4 4 4 4-8 4 4" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 20h18" stroke-linecap="round"/></svg></div><span class="logo-text">Century<span>Invest</span></span></a>
    <button class="mobile-nav-close" style="font-size:24px;color:var(--text-muted);cursor:pointer;background:none;border:none">✕</button>
  </div>
  <div class="mobile-nav-links">
    <p class="mobile-nav-section">Invest</p>
    <a href="${r}pages/plans.html"     class="mobile-nav-link">Investment Plans <span>→</span></a>
    <a href="${r}pages/markets.html"   class="mobile-nav-link">Markets <span>→</span></a>
    <p class="mobile-nav-section">Company</p>
    <a href="${r}pages/about.html"     class="mobile-nav-link">About Us <span>→</span></a>
    <a href="${r}pages/security.html"  class="mobile-nav-link">Security <span>→</span></a>
    <a href="${r}pages/careers.html"   class="mobile-nav-link">Careers <span>→</span></a>
    <a href="${r}pages/contact.html"   class="mobile-nav-link">Contact <span>→</span></a>
    <p class="mobile-nav-section">Learn</p>
    <a href="${r}pages/resources.html" class="mobile-nav-link">Resources <span>→</span></a>
    <a href="${r}pages/blog.html"      class="mobile-nav-link">Blog <span>→</span></a>
    <a href="${r}pages/faq.html"       class="mobile-nav-link">FAQ <span>→</span></a>
  </div>
  <div class="mobile-nav-actions">
    <a href="${r}pages/auth/login.html"  class="btn btn-outline w-full" style="justify-content:center">Log In</a>
    <a href="${r}pages/auth/signup.html" class="btn btn-primary  w-full" style="justify-content:center">Create Account</a>
  </div>
</nav>`;
  }

  /* ── Inject Footer ── */
  function footerHTML() {
    const r = root;
    return `
<footer class="footer" role="contentinfo">
  <div class="container">
    <div class="footer-main">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="${r}index.html" class="nav-logo" style="margin-bottom:var(--sp-3);display:inline-flex">
            <div class="logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M3 12l4-4 4 4 4-8 4 4" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 20h18" stroke-linecap="round"/></svg></div>
            <span class="logo-text">Century<span>Invest</span></span>
          </a>
          <p>Institutional-grade investment strategies democratized for every investor. Regulated, transparent, and built for long-term wealth creation.</p>
          <div class="footer-socials">
            <a href="#" class="social-link" aria-label="Twitter">𝕏</a>
            <a href="#" class="social-link" aria-label="Telegram">✈</a>
            <a href="#" class="social-link" aria-label="LinkedIn">in</a>
            <a href="#" class="social-link" aria-label="Discord">◈</a>
          </div>
        </div>
        <div class="footer-col"><h4>Invest</h4><div class="footer-links"><a href="${r}pages/plans.html" class="footer-link">Investment Plans</a><a href="${r}pages/markets.html" class="footer-link">Markets</a><a href="${r}index.html#plans" class="footer-link">ROI Calculator</a><a href="${r}pages/auth/signup.html" class="footer-link">Get Started</a></div></div>
        <div class="footer-col"><h4>Company</h4><div class="footer-links"><a href="${r}pages/about.html" class="footer-link">About Us</a><a href="${r}pages/security.html" class="footer-link">Security</a><a href="${r}pages/careers.html" class="footer-link">Careers</a><a href="${r}pages/contact.html" class="footer-link">Contact</a></div></div>
        <div class="footer-col"><h4>Resources</h4><div class="footer-links"><a href="${r}pages/resources.html" class="footer-link">Learning Center</a><a href="${r}pages/blog.html" class="footer-link">Blog</a><a href="${r}pages/faq.html" class="footer-link">FAQ</a></div></div>
        <div class="footer-col"><h4>Legal</h4><div class="footer-links"><a href="${r}pages/privacy.html" class="footer-link">Privacy Policy</a><a href="${r}pages/terms.html" class="footer-link">Terms of Service</a><a href="${r}pages/security.html" class="footer-link">Security Policy</a></div></div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2025 CenturyInvest Ltd. All rights reserved. Registered in the British Virgin Islands.</p>
      <div class="footer-legal">
        <a href="${r}pages/privacy.html">Privacy</a>
        <a href="${r}pages/terms.html">Terms</a>
        <a href="${r}pages/security.html">Security</a>
      </div>
    </div>
  </div>
</footer>
<div class="toast-container" aria-live="polite"></div>`;
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* Insert nav before <main> or at body start */
    const main = document.querySelector('main') || document.body.firstChild;
    if (main && main.parentNode) {
      const navDiv = document.createElement('div');
      navDiv.innerHTML = navHTML();
      main.parentNode.insertBefore(navDiv, main);
    }
    /* Insert footer after <main> or at body end */
    const mainEl = document.querySelector('main');
    if (mainEl) {
      const footDiv = document.createElement('div');
      footDiv.innerHTML = footerHTML();
      mainEl.insertAdjacentElement('afterend', footDiv);
    }
    /* Load main.js behaviour after DOM is ready */
    if (typeof buildTicker === 'function') buildTicker();
    if (typeof initNavbar  === 'function') initNavbar();
  });
})();
