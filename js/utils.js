// =====================
// STORAGE HELPERS
// =====================
const Storage = {
  get: (key) => {
    try { return JSON.parse(localStorage.getItem(key)); } 
    catch { return null; }
  },
  set: (key, val) => localStorage.setItem(key, JSON.stringify(val)),
  remove: (key) => localStorage.removeItem(key)
};

// =====================
// AUTH HELPERS
// =====================
const Auth = {
  isLoggedIn: () => Storage.get('loggedIn') === true,
  getUser: () => Storage.get('currentUser'),
  logout: () => {
    Storage.remove('loggedIn');
    Storage.remove('currentUser');
    window.location.href = getBasePath() + 'pages/login.html';
  },
  requireAuth: () => {
    if (!Auth.isLoggedIn()) {
      window.location.href = getBasePath() + 'pages/login.html';
      return false;
    }
    return true;
  }
};

function getBasePath() {
  const path = window.location.pathname;
  if (path.includes('/pages/')) return '../';
  return '';
}

// =====================
// SEED MOCK DATA
// =====================
function seedMockData() {
  // Seed users if not exists
  if (!Storage.get('users')) {
    Storage.set('users', [
      { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active', created: '2024-01-15' },
      { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Editor', status: 'Active', created: '2024-02-20' },
      { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'Viewer', status: 'Inactive', created: '2024-03-10' },
      { id: 4, name: 'David Brown', email: 'david@example.com', role: 'Editor', status: 'Active', created: '2024-04-05' },
      { id: 5, name: 'Eve Davis', email: 'eve@example.com', role: 'Viewer', status: 'Suspended', created: '2024-05-18' },
    ]);
  }

  // Seed products if not exists
  if (!Storage.get('products')) {
    Storage.set('products', [
      { id: 1, name: 'Wireless Headphones', price: 89.99, status: 'In Stock', quantity: 142, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=60&h=60&fit=crop' },
      { id: 2, name: 'Mechanical Keyboard', price: 149.00, status: 'In Stock', quantity: 67, image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=60&h=60&fit=crop' },
      { id: 3, name: 'USB-C Hub', price: 39.99, status: 'Low Stock', quantity: 12, image: 'https://images.unsplash.com/photo-1625772452888-ba97cbb2a5d7?w=60&h=60&fit=crop' },
      { id: 4, name: '4K Monitor', price: 449.00, status: 'In Stock', quantity: 28, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=60&h=60&fit=crop' },
      { id: 5, name: 'Webcam HD', price: 69.99, status: 'Out of Stock', quantity: 0, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=60&h=60&fit=crop' },
    ]);
  }

  // Seed notifications if not exists
  if (!Storage.get('notifications')) {
    Storage.set('notifications', [
      { id: 1, type: 'user', title: 'New user registered', desc: 'Alice Johnson just created an account.', time: '2 min ago', read: false },
      { id: 2, type: 'order', title: 'Order placed', desc: 'Order #1042 for $149.00 received.', time: '15 min ago', read: false },
      { id: 3, type: 'product', title: 'Low stock alert', desc: 'USB-C Hub has only 12 units left.', time: '1 hour ago', read: false },
      { id: 4, type: 'user', title: 'User suspended', desc: 'Eve Davis has been suspended.', time: '3 hours ago', read: true },
      { id: 5, type: 'order', title: 'Order shipped', desc: 'Order #1038 has been shipped.', time: '1 day ago', read: true },
    ]);
  }
}

// =====================
// SIDEBAR BUILDER
// =====================
function buildSidebar(activePage) {
  const user = Auth.getUser() || { email: 'admin@example.com' };
  const users = Storage.get('users') || [];
  const notifs = (Storage.get('notifications') || []).filter(n => !n.read).length;
  const initials = user.email.substring(0, 2).toUpperCase();

  const navItems = [
    { id: 'dashboard', icon: '⬛', label: 'Dashboard', href: 'dashboard.html' },
    { id: 'users', icon: '👥', label: 'Users', href: 'users.html', badge: users.length },
    { id: 'products', icon: '📦', label: 'Products', href: 'products.html' },
    { id: 'analytics', icon: '📊', label: 'Analytics', href: 'analytics.html' },
    { id: 'notifications', icon: '🔔', label: 'Notifications', href: 'notifications.html', badge: notifs || null },
    { id: 'settings', icon: '⚙️', label: 'Settings', href: 'settings.html' },
  ];

  return `
    <div class="sidebar" id="sidebar">
      <a href="dashboard.html" class="sidebar-logo">
        <div class="sidebar-logo-icon">AD</div>
        <div class="sidebar-logo-text">Admin<span>Pro</span></div>
      </a>
      <nav class="sidebar-nav">
        <div class="nav-section-label">Navigation</div>
        ${navItems.map(item => `
          <a href="${item.href}" class="nav-item ${activePage === item.id ? 'active' : ''}">
            <span class="nav-icon">${item.icon}</span>
            ${item.label}
            ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
          </a>
        `).join('')}
        <div class="nav-section-label" style="margin-top:8px">Account</div>
        <button class="nav-item" onclick="Auth.logout()">
          <span class="nav-icon">🚪</span>
          Logout
        </button>
      </nav>
      <div class="sidebar-footer">
        <div style="display:flex;align-items:center;gap:10px">
          <div class="avatar" style="background:linear-gradient(135deg,var(--accent),var(--accent3))">${initials}</div>
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--text)">${user.name || 'Admin'}</div>
            <div style="font-size:11px;color:var(--text3);font-family:var(--font-mono)">${user.email}</div>
          </div>
        </div>
      </div>
    </div>
    <div class="sidebar-overlay" id="sidebarOverlay" onclick="closeSidebar()"></div>
  `;
}

function buildHeader(title, subtitle) {
  const notifs = (Storage.get('notifications') || []).filter(n => !n.read).length;
  return `
    <header class="header">
      <div class="header-left">
        <button class="sidebar-toggle" onclick="toggleSidebar()">☰</button>
        <div>
          <div class="header-title">${title}</div>
          ${subtitle ? `<div class="header-subtitle">${subtitle}</div>` : ''}
        </div>
      </div>
      <div class="header-right">
        <button class="header-btn" onclick="toggleTheme()" title="Toggle theme" id="themeBtn">🌙</button>
        <a href="notifications.html" class="header-btn" title="Notifications">
          🔔
          ${notifs > 0 ? '<span class="notif-dot"></span>' : ''}
        </a>
        <div class="user-pill" onclick="window.location.href='settings.html'">
          <div class="user-avatar" id="headerAvatar">AD</div>
          <span class="user-name" id="headerName">Admin</span>
        </div>
      </div>
    </header>
  `;
}

function initHeader() {
  const user = Auth.getUser() || { email: 'admin@example.com', name: 'Admin' };
  const initials = (user.name || user.email).substring(0, 2).toUpperCase();
  const avatar = document.getElementById('headerAvatar');
  const name = document.getElementById('headerName');
  if (avatar) avatar.textContent = initials;
  if (name) name.textContent = user.name || user.email.split('@')[0];
}

// =====================
// THEME
// =====================
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next === 'dark' ? '' : 'light');
  Storage.set('theme', next);
  updateThemeBtn();
}

function loadTheme() {
  const theme = Storage.get('theme') || 'dark';
  if (theme === 'light') document.documentElement.setAttribute('data-theme', 'light');
  updateThemeBtn();
}

function updateThemeBtn() {
  const btn = document.getElementById('themeBtn');
  if (!btn) return;
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  btn.textContent = isLight ? '☀️' : '🌙';
}

// =====================
// SIDEBAR MOBILE
// =====================
function toggleSidebar() {
  const s = document.getElementById('sidebar');
  const o = document.getElementById('sidebarOverlay');
  s.classList.toggle('open');
  o.classList.toggle('open');
}

function closeSidebar() {
  const s = document.getElementById('sidebar');
  const o = document.getElementById('sidebarOverlay');
  s.classList.remove('open');
  o.classList.remove('open');
}

// =====================
// HELPERS
// =====================
function generateId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function showAlert(containerId, message, type = 'error') {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `<div class="alert alert-${type}"><span>${type === 'error' ? '⚠️' : '✅'}</span> ${message}</div>`;
  setTimeout(() => { if(el) el.innerHTML = ''; }, 4000);
}

function avatarColor(str) {
  const colors = [
    'linear-gradient(135deg,#6c63ff,#a78bfa)',
    'linear-gradient(135deg,#38bdf8,#818cf8)',
    'linear-gradient(135deg,#22c55e,#16a34a)',
    'linear-gradient(135deg,#f59e0b,#ef4444)',
    'linear-gradient(135deg,#ec4899,#a855f7)',
    'linear-gradient(135deg,#14b8a6,#0ea5e9)',
  ];
  let hash = 0;
  for (let c of str) hash += c.charCodeAt(0);
  return colors[hash % colors.length];
}

function addNotification(type, title, desc) {
  const notifs = Storage.get('notifications') || [];
  notifs.unshift({ id: generateId(), type, title, desc, time: 'just now', read: false });
  Storage.set('notifications', notifs);
}
