/* ============================================
   FreshEcoCleanFuture — Community Alerts Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initAlerts();
});

/* ── Sample Community Alerts ── */
const communityAlerts = [
  {
    id: 1, type: 'critical',
    title: '🗑️ ถังขยะล้นหนัก — ซอยรามอินทรา 34',
    body: 'ถังขยะบริเวณปากซอยล้นเต็มมาก 3 วัน ยังไม่มีรถเก็บขยะมาจัดเก็บ มีกลิ่นเหม็นรุนแรงโดยเฉพาะช่วงกลางคืน',
    location: 'ซอยรามอินทรา 34, บางเขน',
    reporter: 'สมชาย ก.',
    time: '2 ชั่วโมงที่แล้ว',
    confirmations: 12
  },
  {
    id: 2, type: 'critical',
    title: '🏭 น้ำคลองเปลี่ยนสีดำ — คลองบางบัว',
    body: 'น้ำในคลองบางบัวเปลี่ยนเป็นสีดำตั้งแต่เมื่อวาน สงสัยว่ามีการปล่อยน้ำเสียจากโรงงานใกล้เคียง ปลาตายลอยน้ำจำนวนมาก',
    location: 'คลองบางบัว, บางเขน',
    reporter: 'วิภา ม.',
    time: '5 ชั่วโมงที่แล้ว',
    confirmations: 24
  },
  {
    id: 3, type: 'warning',
    title: '💧 น้ำท่วมขัง — หน้าโรงเรียนวัดพระศรี',
    body: 'น้ำขังหนักบริเวณหน้าโรงเรียนหลังฝนตกเมื่อคืน เด็กนักเรียนเดินทางลำบาก มีความเสี่ยงเรื่องยุงลาย',
    location: 'หน้าโรงเรียนวัดพระศรีมหาธาตุ',
    reporter: 'มานะ ว.',
    time: '8 ชั่วโมงที่แล้ว',
    confirmations: 8
  },
  {
    id: 4, type: 'warning',
    title: '🚬 ค่าฝุ่น PM2.5 สูง — แยกลาดพร้าว',
    body: 'วัดค่าฝุ่น PM2.5 ได้ 85 µg/m³ สูงกว่ามาตรฐานความปลอดภัย ควรสวมหน้ากากอนามัยเมื่อออกนอกบ้าน',
    location: 'แยกลาดพร้าว',
    reporter: 'ระบบตรวจวัดอัตโนมัติ',
    time: '1 วันที่แล้ว',
    confirmations: 31
  },
  {
    id: 5, type: 'info',
    title: '🌳 ต้นไม้ใหญ่ล้มขวางถนน — ถนนพหลโยธิน',
    body: 'ต้นไม้ใหญ่ล้มขวางทางเดินเท้าหลังพายุเมื่อคืน ยังไม่มีหน่วยงานมาจัดการ',
    location: 'ถนนพหลโยธิน ซอย 45',
    reporter: 'กมลพร จ.',
    time: '1 วันที่แล้ว',
    confirmations: 5
  },
  {
    id: 6, type: 'info',
    title: '♻️ เปิดจุดรับรีไซเคิลชุมชนแห่งใหม่!',
    body: 'ชุมชนเปิดจุดรับรีไซเคิลใหม่ที่ศาลาอเนกประสงค์ เปิดทุกวันเสาร์-อาทิตย์ 8:00-16:00 น. รับขวดพลาสติก กระดาษ โลหะ',
    location: 'ศาลาอเนกประสงค์หมู่บ้านสุขสันต์',
    reporter: 'ผู้ใหญ่บ้าน',
    time: '2 วันที่แล้ว',
    confirmations: 18
  },
];

function initAlerts() {
  renderAlertStats();
  renderAlertFeed();
  renderLeaderboard();
}

function renderAlertStats() {
  const critical = communityAlerts.filter(a => a.type === 'critical').length;
  const warning = communityAlerts.filter(a => a.type === 'warning').length;
  const total = communityAlerts.length;

  setEl('alertCritical', critical);
  setEl('alertWarning', warning);
  setEl('alertTotal', total);
}

function setEl(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function renderAlertFeed() {
  const container = document.getElementById('alertFeed');
  if (!container) return;

  // Also include user reports from localStorage
  const userReports = JSON.parse(localStorage.getItem('ecoReports') || '[]');

  container.innerHTML = communityAlerts.map(alert => `
    <div class="alert-item ${alert.type}">
      <div class="alert-header">
        <span class="alert-title">${alert.title}</span>
        <span class="alert-time">🕐 ${alert.time}</span>
      </div>
      <p class="alert-body">${alert.body}</p>
      <div class="alert-location">📍 ${alert.location}</div>
      <div style="display:flex;align-items:center;gap:var(--space-3);margin-bottom:var(--space-3);font-size:var(--text-xs);color:var(--color-text-secondary);">
        <span>👤 ${alert.reporter}</span>
        <span>•</span>
        <span>✅ ${alert.confirmations} คนยืนยัน</span>
      </div>
      <div class="alert-actions">
        <button class="btn btn-primary btn-sm" onclick="confirmAlert(${alert.id})">
          ✅ ยืนยันรายงานนี้
        </button>
        <button class="btn btn-secondary btn-sm" onclick="viewOnMap(${alert.id})">
          🗺️ ดูบนแผนที่
        </button>
      </div>
    </div>
  `).join('') + (userReports.length > 0 ? `
    <h3 style="margin-top:var(--space-6);margin-bottom:var(--space-4);">📝 รายงานของคุณ</h3>
    ${userReports.map((r, i) => `
      <div class="alert-item info">
        <div class="alert-header">
          <span class="alert-title">${getReportTypeLabel(r.type)}</span>
          <span class="alert-time">${new Date(r.timestamp).toLocaleDateString('th-TH')}</span>
        </div>
        <p class="alert-body">${r.description}</p>
      </div>
    `).join('')}
  ` : '');
}

function getReportTypeLabel(type) {
  const labels = {
    trash: '🗑️ ถังขยะเต็ม/ล้น',
    water: '💧 น้ำขัง/คลองเสีย',
    air: '🚬 มลพิษทางอากาศ',
    noise: '🔊 มลพิษทางเสียง',
    disease: '🦠 จุดเสี่ยงเชื้อโรค',
    deforest: '🌳 ตัดไม้/ทำลายป่า',
    fire: '🔥 จุดเสี่ยงไฟไหม้',
    pm25: '🌫️ PM2.5 สูง',
    bicycle: '🚲 จุดยืมจักรยาน',
    other: '📋 อื่นๆ',
  };
  return labels[type] || '📋 รายงาน';
}

function confirmAlert(id) {
  const alert = communityAlerts.find(a => a.id === id);
  if (alert) {
    alert.confirmations++;
    renderAlertFeed();
    if (typeof showToast === 'function') {
      showToast('✅ ยืนยันรายงานแล้ว! +5 XP', 'success');
    }
    if (typeof GamificationSystem !== 'undefined') {
      GamificationSystem.addXP(5);
    }
  }
}

function viewOnMap(id) {
  window.location.href = 'map.html';
}

function submitCommunityReport() {
  const type = document.getElementById('communityReportType')?.value;
  const location = document.getElementById('communityReportLocation')?.value;
  const desc = document.getElementById('communityReportDesc')?.value;

  if (!type || !location || !desc) {
    showToast('กรุณากรอกข้อมูลให้ครบ', 'error');
    return;
  }

  const reports = JSON.parse(localStorage.getItem('ecoReports') || '[]');
  reports.push({ type, location, description: desc, timestamp: Date.now() });
  localStorage.setItem('ecoReports', JSON.stringify(reports));

  // Clear form
  document.getElementById('communityReportType').value = '';
  document.getElementById('communityReportLocation').value = '';
  document.getElementById('communityReportDesc').value = '';

  if (typeof GamificationSystem !== 'undefined') {
    GamificationSystem.addXP(20);
  }

  showToast('📍 ส่งรายงานสำเร็จ! +20 XP', 'success');
  renderAlertFeed();
}

function renderLeaderboard() {
  const container = document.getElementById('leaderboard');
  if (!container) return;

  const reporters = [
    { name: 'สมชาย ก.', reports: 15, badge: '🏆' },
    { name: 'วิภา ม.', reports: 12, badge: '🥈' },
    { name: 'มานะ ว.', reports: 9, badge: '🥉' },
    { name: 'กมลพร จ.', reports: 7, badge: '⭐' },
    { name: 'คุณ', reports: JSON.parse(localStorage.getItem('ecoReports') || '[]').length, badge: '🌟' },
  ].sort((a, b) => b.reports - a.reports);

  container.innerHTML = reporters.map((r, i) => `
    <div class="reporter-item">
      <div class="reporter-rank">${i + 1}</div>
      <div class="reporter-info">
        <div class="reporter-name">${r.name}</div>
        <div class="reporter-reports">${r.reports} รายงาน</div>
      </div>
      <span class="reporter-badge">${r.badge}</span>
    </div>
  `).join('');
}
