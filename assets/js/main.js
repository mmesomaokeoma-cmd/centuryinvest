/* ============================================================
   CENTURYINVEST – MAIN JAVASCRIPT
   Navigation, Ticker, Animations, FAQ, Calculator
   ============================================================ */

'use strict';

// ── Ticker Data ──────────────────────────────────────────────
const TICKER_DATA = [
  { symbol: 'BTC/USD',  price: '67,234.12', change: '+2.41%',  up: true  },
  { symbol: 'ETH/USD',  price: '3,891.05',  change: '+1.87%',  up: true  },
  { symbol: 'S&P 500',  price: '5,429.31',  change: '+0.63%',  up: true  },
  { symbol: 'NASDAQ',   price: '17,891.24', change: '+0.82%',  up: true  },
  { symbol: 'GOLD',     price: '2,341.80',  change: '-0.24%',  up: false },
  { symbol: 'EUR/USD',  price: '1.0847',    change: '+0.12%',  up: true  },
  { symbol: 'OIL/WTI',  price: '79.42',     change: '-0.58%',  up: false },
  { symbol: 'MSFT',     price: '432.11',    change: '+1.24%',  up: true  },
  { symbol: 'AAPL',     price: '213.07',    change: '+0.91%',  up: true  },
  { symbol: 'BNB/USD',  price: '612.34',    change: '+3.12%',  up: true  },
];

function buildTicker() {
  const inner = document.querySelector('.ticker-inner');
  if (!inner) return;

  // Build twice for seamless loop
  const items = [...TICKER_DATA, ...TICKER_DATA]
    .map(d => `
      <span class="ticker-item">
        <span class="symbol">${d.symbol}</span>
        <span class="price">$${d.price}</span>
        <span class="change ${d.up ? 'up' : 'down'}">${d.change}</span>
      </span>`)
    .join('<span style="color:var(--border-default);margin:0 8px">|</span>');

  inner.innerHTML = items;
}

// ── Navbar ────────────────────────────────────────────────────
function initNavbar() {
  const navbar    = document.querySelector('.navbar');
  const toggle    = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const closeBtn  = document.querySelector('.mobile-nav-close');

  // Scroll effect
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile toggle
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  if (closeBtn && mobileNav) {
    closeBtn.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      toggle?.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (mobileNav?.classList.contains('open') &&
        !mobileNav.contains(e.target) &&
        !toggle?.contains(e.target)) {
      mobileNav.classList.remove('open');
      toggle?.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // Active nav link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href')?.split('/').pop();
    if (href === path) link.classList.add('active');
  });
}

// ── FAQ Accordion ─────────────────────────────────────────────
function initFAQ() {
  document.querySelectorAll('.faq-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
      // Toggle current
      if (!isOpen) item.classList.add('open');
    });
  });
}

// ── Investment Calculator ─────────────────────────────────────
function initCalculator() {
  const amountSlider = document.getElementById('calc-amount');
  const daysSlider   = document.getElementById('calc-days');
  const planSelect   = document.getElementById('calc-plan');
  const resultEl     = document.getElementById('calc-result');
  const principalEl  = document.getElementById('calc-principal');
  const profitEl     = document.getElementById('calc-profit');
  const totalEl      = document.getElementById('calc-total');
  const amountDisplay = document.getElementById('amount-display');
  const daysDisplay   = document.getElementById('days-display');

  if (!amountSlider) return;

  const plans = {
    starter:    { rate: 0.018 },
    growth:     { rate: 0.028 },
    premium:    { rate: 0.042 },
    elite:      { rate: 0.060 },
  };

  function calculate() {
    const amount = parseFloat(amountSlider.value);
    const days   = parseInt(daysSlider.value);
    const plan   = plans[planSelect?.value] || plans.growth;

    const profit = amount * plan.rate * days;
    const total  = amount + profit;

    if (amountDisplay) amountDisplay.textContent = '$' + amount.toLocaleString();
    if (daysDisplay)   daysDisplay.textContent   = days + ' days';
    if (principalEl)   principalEl.textContent   = '$' + amount.toLocaleString();
    if (profitEl)      profitEl.textContent       = '$' + profit.toFixed(2);
    if (totalEl)       totalEl.textContent        = '$' + total.toFixed(2);
    if (resultEl)      resultEl.textContent       = '$' + total.toLocaleString('en', { maximumFractionDigits: 2 });
  }

  [amountSlider, daysSlider, planSelect].forEach(el => {
    if (el) el.addEventListener('input', calculate);
  });

  calculate();
}

// ── Count-Up Animations ───────────────────────────────────────
function initCountUp() {
  const els = document.querySelectorAll('[data-countup]');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseFloat(el.dataset.countup);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const dur    = parseInt(el.dataset.duration) || 2000;
      const dec    = parseInt(el.dataset.decimals) || 0;

      let start    = null;
      const step   = ts => {
        if (!start) start = ts;
        const prog = Math.min((ts - start) / dur, 1);
        const ease = 1 - Math.pow(1 - prog, 3);
        const val  = (target * ease).toFixed(dec);
        el.textContent = prefix + parseFloat(val).toLocaleString() + suffix;
        if (prog < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.3 });

  els.forEach(el => observer.observe(el));
}

// ── Scroll Reveal ─────────────────────────────────────────────
function initScrollReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s var(--ease-out), transform 0.5s var(--ease-out)';
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const delay = parseFloat(el.dataset.delay || 0);
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, delay * 1000);
      observer.unobserve(el);
    });
  }, { threshold: 0.15 });

  elements.forEach(el => observer.observe(el));
}

// ── Hero Chart (SVG Sparkline) ─────────────────────────────────
function drawHeroChart() {
  const svg = document.querySelector('.dp-chart-line');
  if (!svg) return;

  const points = [20,45,30,65,45,70,55,80,65,85,70,90,75,88,92];
  const w = 260, h = 80;
  const step = w / (points.length - 1);

  const coords = points.map((p, i) => [i * step, h - (p / 100 * h)]);
  const pathD  = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0]},${c[1]}`).join(' ');
  const fillD  = pathD + ` L${w},${h} L0,${h} Z`;

  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.innerHTML = `
    <defs>
      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%"   stop-color="var(--primary-500)" stop-opacity="0.3"/>
        <stop offset="100%" stop-color="var(--primary-500)" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <path d="${fillD}" fill="url(#chartGrad)"/>
    <path d="${pathD}" fill="none" stroke="var(--primary-400)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${coords[coords.length-1][0]}" cy="${coords[coords.length-1][1]}" r="4" fill="var(--primary-400)" opacity="0.8"/>
  `;
}

// ── Toast Notifications ───────────────────────────────────────
window.showToast = function({ message, type = 'info', duration = 3500 }) {
  const container = document.querySelector('.toast-container') ||
    (() => {
      const c = document.createElement('div');
      c.className = 'toast-container';
      document.body.appendChild(c);
      return c;
    })();

  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideInRight 300ms var(--ease-out) reverse';
    setTimeout(() => toast.remove(), 300);
  }, duration);
};

// ── Smooth anchor scroll ──────────────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ── Password Toggle ───────────────────────────────────────────
function initPasswordToggle() {
  document.querySelectorAll('[data-toggle-password]').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.closest('.input-group')?.querySelector('input');
      if (!input) return;
      const isText = input.type === 'text';
      input.type = isText ? 'password' : 'text';
      btn.textContent = isText ? '👁️' : '🙈';
    });
  });
}

// ── OTP Input Auto-Focus ──────────────────────────────────────
function initOTPInputs() {
  const inputs = document.querySelectorAll('.otp-input');
  inputs.forEach((input, i) => {
    input.addEventListener('input', () => {
      if (input.value && inputs[i + 1]) inputs[i + 1].focus();
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Backspace' && !input.value && inputs[i - 1]) inputs[i - 1].focus();
    });
    input.addEventListener('paste', e => {
      e.preventDefault();
      const text = e.clipboardData.getData('text').slice(0, inputs.length);
      [...text].forEach((ch, j) => { if (inputs[i + j]) inputs[i + j].value = ch; });
      if (inputs[Math.min(i + text.length, inputs.length - 1)]) {
        inputs[Math.min(i + text.length, inputs.length - 1)].focus();
      }
    });
  });
}

// ── Password Strength ─────────────────────────────────────────
function initPasswordStrength() {
  const input = document.querySelector('[data-password-strength]');
  const fill  = document.querySelector('.strength-fill');
  const text  = document.querySelector('.strength-text');
  if (!input || !fill) return;

  input.addEventListener('input', () => {
    const val = input.value;
    let score = 0;
    if (val.length >= 8)   score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    const levels = ['', 'weak', 'fair', 'good', 'strong'];
    const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
    fill.className = 'strength-fill ' + (levels[score] || '');
    if (text) text.textContent = labels[score] ? `Password strength: ${labels[score]}` : '';
  });
}

// ── Method Card Selection ─────────────────────────────────────
function initMethodCards() {
  document.querySelectorAll('.method-card').forEach(card => {
    card.addEventListener('click', () => {
      card.closest('.method-cards')?.querySelectorAll('.method-card')
        .forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
    });
  });
}

// ── Copy to Clipboard ─────────────────────────────────────────
window.copyToClipboard = function(text, btnEl) {
  navigator.clipboard.writeText(text).then(() => {
    if (btnEl) {
      const orig = btnEl.textContent;
      btnEl.textContent = 'Copied!';
      setTimeout(() => { btnEl.textContent = orig; }, 2000);
    }
    showToast({ message: 'Copied to clipboard', type: 'success' });
  });
};

// ── Plan card hover glow ──────────────────────────────────────
function initPlanCards() {
  document.querySelectorAll('.plan-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.setProperty('--glow', '1');
    });
    card.addEventListener('mouseleave', () => {
      card.style.removeProperty('--glow');
    });
  });
}

// ── Initialize ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildTicker();
  initNavbar();
  initFAQ();
  initCalculator();
  initCountUp();
  initScrollReveal();
  drawHeroChart();
  initSmoothScroll();
  initPasswordToggle();
  initOTPInputs();
  initPasswordStrength();
  initMethodCards();
  initPlanCards();
});
