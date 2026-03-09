/* ============================================
   FreshEcoCleanFuture — Component Loader
   Embeds header & footer directly (works with file:// protocol)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  loadComponents();
});

/* ── Header HTML Template ── */
function getHeaderHTML() {
  return `
  <header class="site-header" id="siteHeader">
    <div class="header-inner">
      <a href="index.html" class="header-logo">
        <div class="logo-icon">🌿</div>
        <div>
          <div class="logo-text">FreshEcoClean</div>
          <div class="logo-sub">Eco Adventure</div>
        </div>
      </a>
      <nav class="header-nav" id="headerNav">
        <a href="dashboard.html" class="nav-link" data-page="dashboard">
          <span class="nav-icon">🏠</span> Dashboard
        </a>
        <a href="map.html" class="nav-link" data-page="map">
          <span class="nav-icon">🗺️</span> แผนที่
        </a>
        <a href="receipt-scan.html" class="nav-link" data-page="receipt-scan">
          <span class="nav-icon">📸</span> สแกนใบเสร็จ
        </a>
        <a href="daily-log.html" class="nav-link" data-page="daily-log">
          <span class="nav-icon">📝</span> บันทึกประจำวัน
        </a>
        <a href="advice.html" class="nav-link" data-page="advice">
          <span class="nav-icon">⚔️</span> ภารกิจ
        </a>
        <a href="eco-food.html" class="nav-link" data-page="eco-food">
          <span class="nav-icon">🍽️</span> เมนู Eco
        </a>
        <a href="contacts.html" class="nav-link" data-page="contacts">
          <span class="nav-icon">📞</span> ติดต่อ
        </a>
        <a href="alerts.html" class="nav-link" data-page="alerts">
          <span class="nav-icon">🔔</span> แจ้งเตือน
        </a>
        <a href="friends.html" class="nav-link" data-page="friends">
          <span class="nav-icon">👥</span> เพื่อน
        </a>
      </nav>
      <div class="header-user">
        <div class="user-xp-bar" id="headerXpBar">
          <span class="xp-level" id="headerLevel">LV.1</span>
          <div class="xp-bar-mini">
            <div class="xp-bar-mini-fill" id="headerXpFill" style="width: 0%"></div>
          </div>
        </div>
        <div class="user-coins" id="headerCoins">
          <span>🪙</span>
          <span id="headerCoinCount">0</span>
        </div>
        <button class="user-avatar-btn" id="headerAvatarBtn" title="โปรไฟล์">🧑‍🌾</button>
        <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
    <nav class="mobile-nav" id="mobileNav">
      <a href="dashboard.html" class="nav-link" data-page="dashboard">
        <span class="nav-icon">🏠</span> Dashboard
      </a>
      <a href="map.html" class="nav-link" data-page="map">
        <span class="nav-icon">🗺️</span> แผนที่
      </a>
      <a href="receipt-scan.html" class="nav-link" data-page="receipt-scan">
        <span class="nav-icon">📸</span> สแกนใบเสร็จ
      </a>
      <a href="daily-log.html" class="nav-link" data-page="daily-log">
        <span class="nav-icon">📝</span> บันทึกประจำวัน
      </a>
      <a href="advice.html" class="nav-link" data-page="advice">
        <span class="nav-icon">⚔️</span> ภารกิจ
      </a>
      <a href="eco-food.html" class="nav-link" data-page="eco-food">
        <span class="nav-icon">🍽️</span> เมนู Eco
      </a>
      <a href="contacts.html" class="nav-link" data-page="contacts">
        <span class="nav-icon">📞</span> ติดต่อหน่วยงาน
      </a>
      <a href="alerts.html" class="nav-link" data-page="alerts">
        <span class="nav-icon">🔔</span> แจ้งเตือน
      </a>
      <a href="friends.html" class="nav-link" data-page="friends">
        <span class="nav-icon">👥</span> เพื่อน
      </a>
      <div style="padding: var(--space-3) var(--space-4); border-top: 1px solid var(--color-border); margin-top: var(--space-2);">
        <div class="user-xp-bar" style="margin-bottom: var(--space-2);">
          <span class="xp-level" id="mobileLevel">LV.1</span>
          <div class="xp-bar-mini" style="flex:1">
            <div class="xp-bar-mini-fill" id="mobileXpFill" style="width: 0%"></div>
          </div>
        </div>
        <div class="user-coins">
          <span>🪙</span>
          <span id="mobileCoinCount">0</span> coins
        </div>
      </div>
    </nav>
  </header>`;
}

/* ── Footer HTML Template ── */
function getFooterHTML() {
  return `
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-logo">
            <div class="logo-icon-footer">🌿</div>
            <span class="logo-text-footer">FreshEcoCleanFuture</span>
          </div>
          <p>ร่วมผจญภัยเพื่อโลกที่ดีกว่า! ติดตาม Carbon Footprint ของคุณ ทำภารกิจลดคาร์บอน และเลเวลอัปไปพร้อมกัน</p>
          <div class="footer-eco-badge">
            <span>🌱</span> ร่วมลดคาร์บอนเพื่อโลกเขียว
          </div>
        </div>
        <div class="footer-col">
          <h4>เมนูหลัก</h4>
          <ul>
            <li><a href="dashboard.html">🏠 Dashboard</a></li>
            <li><a href="map.html">🗺️ แผนที่</a></li>
            <li><a href="receipt-scan.html">📸 สแกนใบเสร็จ</a></li>
            <li><a href="daily-log.html">📝 บันทึกประจำวัน</a></li>
            <li><a href="advice.html">⚔️ ภารกิจ</a></li>
            <li><a href="alerts.html">🔔 แจ้งเตือนชุมชน</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>ฟีเจอร์</h4>
          <ul>
            <li><a href="#">🤖 AI วิเคราะห์คาร์บอน</a></li>
            <li><a href="#">🏆 ระบบเลเวลและเหรียญ</a></li>
            <li><a href="#">📊 รายงานประจำสัปดาห์</a></li>
            <li><a href="#">🎯 ภารกิจส่วนบุคคล</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>เกี่ยวกับ</h4>
          <ul>
            <li><a href="#">📖 วิธีการใช้งาน</a></li>
            <li><a href="#">💡 เกี่ยวกับโปรเจกต์</a></li>
            <li><a href="#">📧 ติดต่อเรา</a></li>
            <li><a href="#">🔒 ความเป็นส่วนตัว</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 FreshEcoCleanFuture — โปรเจกต์เพื่อสิ่งแวดล้อม 🌍</p>
        <div class="footer-social">
          <a href="#" title="Facebook">📘</a>
          <a href="#" title="Twitter">🐦</a>
          <a href="#" title="Instagram">📷</a>
          <a href="#" title="GitHub">💻</a>
        </div>
      </div>
    </div>
  </footer>`;
}

/* ── Load Components ── */
function loadComponents() {
  const headerPlaceholder = document.getElementById('header-placeholder');
  if (headerPlaceholder) {
    headerPlaceholder.innerHTML = getHeaderHTML();
    initHeader();
  }

  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = getFooterHTML();
  }

  setActiveNav();
  updateHeaderStats();
  initScrollReveal();
}

function initHeader() {
  const header = document.getElementById('siteHeader');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', () => {
      mobileBtn.classList.toggle('active');
      mobileNav.classList.toggle('open');
    });

    mobileNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileBtn.classList.remove('active');
        mobileNav.classList.remove('open');
      });
    });
  }

  const avatarBtn = document.getElementById('headerAvatarBtn');
  if (avatarBtn) {
    avatarBtn.addEventListener('click', () => {
      const user = localStorage.getItem('ecoUser');
      if (user) {
        window.location.href = 'dashboard.html';
      } else {
        window.location.href = 'index.html';
      }
    });
  }
}

function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
  document.querySelectorAll('.nav-link[data-page]').forEach(link => {
    if (link.getAttribute('data-page') === currentPage) {
      link.classList.add('active');
    }
  });
}

function updateHeaderStats() {
  try {
    const userData = JSON.parse(localStorage.getItem('ecoUserData') || '{}');
    const level = userData.level || 1;
    const xp = userData.xp || 0;
    const xpNeeded = level * 100;
    const coins = userData.coins || 0;
    const avatar = userData.avatar || '🧑‍🌾';

    document.querySelectorAll('#headerLevel, #mobileLevel').forEach(el => {
      el.textContent = `LV.${level}`;
    });

    document.querySelectorAll('#headerXpFill, #mobileXpFill').forEach(el => {
      el.style.width = `${Math.min((xp / xpNeeded) * 100, 100)}%`;
    });

    document.querySelectorAll('#headerCoinCount, #mobileCoinCount').forEach(el => {
      el.textContent = coins;
    });

    document.querySelectorAll('#headerAvatarBtn').forEach(el => {
      el.textContent = avatar;
    });
  } catch (e) { }
}

function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => observer.observe(el));
}

/* ── Toast Notification System ── */
function showToast(message, type = 'info', duration = 3000) {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icons = { success: '✅', error: '❌', info: 'ℹ️', xp: '⭐' };
  toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><span>${message}</span>`;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'fadeIn 0.3s ease reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ── XP Award ── */
function awardXP(amount) {
  const userData = JSON.parse(localStorage.getItem('ecoUserData') || '{}');
  userData.xp = (userData.xp || 0) + amount;
  const xpNeeded = (userData.level || 1) * 100;
  if (userData.xp >= xpNeeded) {
    userData.level = (userData.level || 1) + 1;
    userData.xp -= xpNeeded;
    userData.coins = (userData.coins || 0) + 50;
    showToast(`🎉 เลเวลอัป! คุณถึงเลเวล ${userData.level} แล้ว!`, 'xp', 4000);
  } else {
    showToast(`+${amount} XP earned!`, 'xp', 2000);
  }
  localStorage.setItem('ecoUserData', JSON.stringify(userData));
  updateHeaderStats();
}

function awardCoins(amount) {
  const userData = JSON.parse(localStorage.getItem('ecoUserData') || '{}');
  userData.coins = (userData.coins || 0) + amount;
  localStorage.setItem('ecoUserData', JSON.stringify(userData));
  updateHeaderStats();
  showToast(`+${amount} 🪙 coins!`, 'success', 2000);
}
