/* ============================================================
   CENTURYINVEST – DASHBOARD JAVASCRIPT
   Charts, sidebar, notifications, data
   ============================================================ */

'use strict';

// ── Chart Defaults ────────────────────────────────────────────
function setChartDefaults() {
  if (!window.Chart) return;
  Chart.defaults.color = '#94A3B8';
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.font.size = 12;
  Chart.defaults.plugins.legend.display = false;
  Chart.defaults.elements.line.borderWidth = 2;
  Chart.defaults.elements.point.radius = 0;
  Chart.defaults.elements.point.hoverRadius = 5;
}

// ── Portfolio Performance Chart ───────────────────────────────
function initPortfolioChart() {
  const canvas = document.getElementById('portfolioChart');
  if (!canvas || !window.Chart) return;

  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const portfolio = [10000, 11200, 10800, 12500, 13100, 14800, 13900, 15600, 16200, 17100, 18400, 20150];
  const benchmark = [10000, 10400, 10600, 11000, 11200, 11800, 11500, 12100, 12400, 12900, 13200, 13800];

  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.offsetHeight || 260);
  grad.addColorStop(0, 'rgba(27,111,232,0.25)');
  grad.addColorStop(1, 'rgba(27,111,232,0)');

  const grad2 = ctx.createLinearGradient(0, 0, 0, canvas.offsetHeight || 260);
  grad2.addColorStop(0, 'rgba(148,163,184,0.08)');
  grad2.addColorStop(1, 'rgba(148,163,184,0)');

  new Chart(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Portfolio',
          data: portfolio,
          borderColor: '#1B6FE8',
          backgroundColor: grad,
          fill: true,
          tension: 0.4,
        },
        {
          label: 'Benchmark',
          data: benchmark,
          borderColor: 'rgba(148,163,184,0.4)',
          backgroundColor: grad2,
          fill: true,
          tension: 0.4,
          borderDash: [4, 4],
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          display: true,
          labels: {
            color: '#94A3B8',
            usePointStyle: true,
            pointStyle: 'circle',
            padding: 20,
          },
        },
        tooltip: {
          backgroundColor: '#0F1E38',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          padding: 12,
          callbacks: {
            label: ctx => ` $${ctx.parsed.y.toLocaleString()}`,
          },
        },
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          border: { display: false },
          ticks: { color: '#4A5568' },
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          border: { display: false },
          ticks: {
            color: '#4A5568',
            callback: v => '$' + (v / 1000).toFixed(0) + 'k',
          },
        },
      },
    },
  });
}

// ── Asset Allocation Doughnut ─────────────────────────────────
function initAllocationChart() {
  const canvas = document.getElementById('allocationChart');
  if (!canvas || !window.Chart) return;

  new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels: ['Crypto', 'Stocks', 'Forex', 'Commodities', 'Cash'],
      datasets: [{
        data: [35, 30, 15, 12, 8],
        backgroundColor: ['#1B6FE8', '#00D4AA', '#F5C842', '#8B5CF6', '#4A5568'],
        borderWidth: 0,
        hoverOffset: 4,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '72%',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0F1E38',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          callbacks: {
            label: ctx => ` ${ctx.label}: ${ctx.parsed}%`,
          },
        },
      },
    },
  });
}

// ── Monthly Earnings Bar Chart ────────────────────────────────
function initEarningsChart() {
  const canvas = document.getElementById('earningsChart');
  if (!canvas || !window.Chart) return;

  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const earnings = [420, 580, 510, 740, 690, 920, 780, 1050, 980, 1120, 1340, 1680];

  new Chart(canvas, {
    type: 'bar',
    data: {
      labels: months,
      datasets: [{
        label: 'Earnings',
        data: earnings,
        backgroundColor: months.map((_, i) => i === months.length - 1
          ? '#1B6FE8'
          : 'rgba(27,111,232,0.25)'),
        borderRadius: 6,
        borderSkipped: false,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          backgroundColor: '#0F1E38',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          callbacks: { label: ctx => ` $${ctx.parsed.y.toLocaleString()}` },
        },
      },
      scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { color: '#4A5568' } },
        y: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          border: { display: false },
          ticks: { color: '#4A5568', callback: v => '$' + v },
        },
      },
    },
  });
}

// ── Admin Revenue Chart ───────────────────────────────────────
function initRevenueChart() {
  const canvas = document.getElementById('revenueChart');
  if (!canvas || !window.Chart) return;

  const labels = ['Jan','Feb','Mar','Apr','May','Jun'];
  const revenue   = [84000, 96000, 88000, 120000, 115000, 148000];
  const deposits  = [120000, 145000, 132000, 168000, 155000, 195000];
  const withdrawals = [36000, 49000, 44000, 48000, 40000, 47000];

  const ctx = canvas.getContext('2d');
  const revenueGrad = ctx.createLinearGradient(0, 0, 0, 300);
  revenueGrad.addColorStop(0, 'rgba(27,111,232,0.3)');
  revenueGrad.addColorStop(1, 'rgba(27,111,232,0)');

  new Chart(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Revenue',
          data: revenue,
          borderColor: '#1B6FE8',
          backgroundColor: revenueGrad,
          fill: true,
          tension: 0.4,
        },
        {
          label: 'Deposits',
          data: deposits,
          borderColor: '#00D4AA',
          backgroundColor: 'transparent',
          tension: 0.4,
        },
        {
          label: 'Withdrawals',
          data: withdrawals,
          borderColor: '#EF4444',
          backgroundColor: 'transparent',
          tension: 0.4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          display: true,
          labels: { color: '#94A3B8', usePointStyle: true, pointStyle: 'circle', padding: 20 },
        },
        tooltip: {
          backgroundColor: '#0F1E38',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          callbacks: { label: ctx => ` $${ctx.parsed.y.toLocaleString()}` },
        },
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, border: { display: false }, ticks: { color: '#4A5568' } },
        y: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          border: { display: false },
          ticks: { color: '#4A5568', callback: v => '$' + (v/1000).toFixed(0) + 'k' },
        },
      },
    },
  });
}

// ── User Growth Chart ─────────────────────────────────────────
function initUserGrowthChart() {
  const canvas = document.getElementById('userGrowthChart');
  if (!canvas || !window.Chart) return;

  new Chart(canvas, {
    type: 'bar',
    data: {
      labels: ['Jan','Feb','Mar','Apr','May','Jun'],
      datasets: [
        { label: 'New Users',   data: [340,510,460,680,590,820], backgroundColor: 'rgba(27,111,232,0.7)',  borderRadius: 4 },
        { label: 'Verified',    data: [280,440,390,600,510,740], backgroundColor: 'rgba(0,212,170,0.5)',  borderRadius: 4 },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: true, labels: { color: '#94A3B8', usePointStyle: true, pointStyle: 'circle', padding: 16 } },
      },
      scales: {
        x: { stacked: false, grid: { display: false }, border: { display: false }, ticks: { color: '#4A5568' } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, border: { display: false }, ticks: { color: '#4A5568' } },
      },
    },
  });
}

// ── Sidebar Toggle (Mobile/Tablet Dashboard) ─────────────────
function initSidebarToggle() {
  const toggleBtns = document.querySelectorAll('[data-sidebar-toggle]');
  const sidebar    = document.querySelector('.sidebar');
  if (!sidebar) return;

  // Inject overlay div into dash-layout if not already present
  let overlay = document.querySelector('.sidebar-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    sidebar.parentNode.insertBefore(overlay, sidebar.nextSibling);
  }

  const DESKTOP_BP = 1024; // sidebar is always visible at this width and above

  function isDesktop() {
    return window.innerWidth >= DESKTOP_BP;
  }

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.style.display = 'block';
    document.body.style.overflow = 'hidden'; // prevent background scroll
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.style.display = 'none';
    document.body.style.overflow = '';
  }

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (isDesktop()) return; // no-op on desktop
      if (sidebar.classList.contains('open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });
  });

  // Close when clicking overlay
  overlay.addEventListener('click', closeSidebar);

  // Close when pressing Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) closeSidebar();
  });

  // Auto-close sidebar and restore layout when resizing to desktop
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (isDesktop()) {
        // On desktop: always visible, remove mobile state
        sidebar.classList.remove('open');
        overlay.style.display = 'none';
        document.body.style.overflow = '';
      }
    }, 100);
  });
}

// ── Topbar Search ─────────────────────────────────────────────
function initTopbarSearch() {
  const input = document.querySelector('.topbar-search input');
  if (!input) return;

  input.addEventListener('focus', () => {
    input.closest('.topbar-search')?.classList.add('focused');
  });

  input.addEventListener('blur', () => {
    input.closest('.topbar-search')?.classList.remove('focused');
  });
}

// ── Notifications Dropdown ────────────────────────────────────
function initNotifications() {
  const btn    = document.querySelector('[data-notif-toggle]');
  const panel  = document.querySelector('[data-notif-panel]');
  if (!btn || !panel) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.toggle('open');
  });

  document.addEventListener('click', () => panel.classList.remove('open'));
}

// ── Data Table Sorting ────────────────────────────────────────
function initTableSort() {
  document.querySelectorAll('[data-sort]').forEach(th => {
    th.style.cursor = 'pointer';
    th.addEventListener('click', () => {
      const table = th.closest('table');
      const col   = [...th.parentElement.children].indexOf(th);
      const asc   = th.dataset.dir !== 'asc';
      th.dataset.dir = asc ? 'asc' : 'desc';

      const rows = [...table.querySelectorAll('tbody tr')];
      rows.sort((a, b) => {
        const aVal = a.cells[col]?.textContent.trim() || '';
        const bVal = b.cells[col]?.textContent.trim() || '';
        return asc ? aVal.localeCompare(bVal, undefined, { numeric: true }) :
                     bVal.localeCompare(aVal, undefined, { numeric: true });
      });

      const tbody = table.querySelector('tbody');
      rows.forEach(r => tbody.appendChild(r));
    });
  });
}

// ── Animate Allocation Bars ───────────────────────────────────
function initAllocationBars() {
  const bars = document.querySelectorAll('.alloc-bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.width || '0%';
        observer.unobserve(entry.target);
      }
    });
  });

  bars.forEach(bar => {
    bar.style.width = '0%';
    observer.observe(bar);
  });
}

// ── Settings Tab Navigation ───────────────────────────────────
function initSettingsTabs() {
  document.querySelectorAll('.settings-nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = link.dataset.tab;
      if (!target) return;
      e.preventDefault();

      document.querySelectorAll('.settings-nav-link').forEach(l => l.classList.remove('active'));
      document.querySelectorAll('[data-tab-panel]').forEach(p => p.style.display = 'none');

      link.classList.add('active');
      const panel = document.querySelector(`[data-tab-panel="${target}"]`);
      if (panel) panel.style.display = 'block';
    });
  });
}

// ── Modal System ──────────────────────────────────────────────
window.openModal = function(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closeModal = function(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
};

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-backdrop')) {
    e.target.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ── Initialize ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  setChartDefaults();
  initPortfolioChart();
  initAllocationChart();
  initEarningsChart();
  initRevenueChart();
  initUserGrowthChart();
  initSidebarToggle();
  initTopbarSearch();
  initNotifications();
  initTableSort();
  initAllocationBars();
  initSettingsTabs();
});
