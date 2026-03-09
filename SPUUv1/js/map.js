/* ============================================
   FreshEcoCleanFuture — Real Map Engine
   Leaflet.js + OpenStreetMap with Game Markers
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initRealMap();
});

/* ── Default Location (Bangkok, Thailand) ── */
const DEFAULT_LAT = 13.7563;
const DEFAULT_LNG = 100.5018;
const DEFAULT_ZOOM = 16;

let map;
let playerMarker;
let playerLat = DEFAULT_LAT;
let playerLng = DEFAULT_LNG;
let issueMarkers = [];
let playerCircle;

/* ── Environmental Issues (with real lat/lng near Bangkok) ── */
const environmentalIssues = [
  {
    id: 1, lat: 13.7580, lng: 100.5000,
    title: '🗑️ ถังขยะเต็มล้น', location: 'บริเวณตลาดนัด', severity: 'critical',
    description: 'ถังขยะในบริเวณตลาดนัดเต็มและมีกลิ่นเหม็น ต้องการการจัดเก็บเร่งด่วน',
    quest: 'แยกขยะช่วยชุมชน', xp: 30, coins: 15
  },
  {
    id: 2, lat: 13.7550, lng: 100.5035,
    title: '🏭 คลองน้ำเสีย', location: 'คลองกลางเมือง', severity: 'critical',
    description: 'น้ำในคลองมีสีดำ กลิ่นเหม็น สันนิษฐานว่ามีการปล่อยน้ำเสียจากโรงงาน',
    quest: 'รายงานแหล่งน้ำเสีย', xp: 50, coins: 25
  },
  {
    id: 3, lat: 13.7575, lng: 100.5055,
    title: '💧 น้ำขังสะสม', location: 'ซอยใกล้โรงเรียน', severity: 'warning',
    description: 'น้ำขังหลังฝนตก ทำให้ยุงลายวางไข่ เสี่ยงต่อโรคไข้เลือดออก',
    quest: 'กำจัดแหล่งเพาะพันธุ์ยุง', xp: 25, coins: 10
  },
  {
    id: 4, lat: 13.7540, lng: 100.4990,
    title: '🚬 มลพิษทางอากาศ', location: 'ถนนหลักหน้าโรงเรียน', severity: 'warning',
    description: 'ควันจากรถยนต์หนาแน่น ค่า PM2.5 สูงกว่ามาตรฐาน',
    quest: 'ใช้จักรยาน 1 สัปดาห์', xp: 40, coins: 20
  },
  {
    id: 5, lat: 13.7595, lng: 100.5040,
    title: '🌳 พื้นที่สีเขียวลดลง', location: 'ฝั่งตะวันตกของเมือง', severity: 'info',
    description: 'ต้นไม้ในพื้นที่ถูกตัดเพื่อสร้างอาคาร ส่งผลต่อระบบนิเวศ',
    quest: 'ปลูกต้นไม้ 5 ต้น', xp: 60, coins: 30
  },
  {
    id: 6, lat: 13.7530, lng: 100.5060,
    title: '♻️ จุดรีไซเคิลขาดแคลน', location: 'ฝั่งตะวันออก', severity: 'info',
    description: 'ไม่มีจุดรับรีไซเคิลใกล้ชุมชน ทำให้ผู้คนไม่แยกขยะ',
    quest: 'แยกขยะรีไซเคิล 1 สัปดาห์', xp: 20, coins: 10
  },
  {
    id: 7, lat: 13.7568, lng: 100.4975,
    title: '🦠 จุดเสี่ยงเชื้อโรค', location: 'ตลาดสดเก่า', severity: 'critical',
    description: 'พื้นที่ตลาดสดเก่าไม่ได้ทำความสะอาดสม่ำเสมอ มีเสี่ยงเรื่องสุขอนามัย',
    quest: 'ร่วม Big Cleaning Day', xp: 35, coins: 15
  },
  {
    id: 8, lat: 13.7555, lng: 100.5075,
    title: '🔊 มลพิษทางเสียง', location: 'บริเวณถนนวงแหวน', severity: 'info',
    description: 'เสียงจากการก่อสร้างและจราจรหนาแน่น',
    quest: 'รณรงค์ลดเสียง', xp: 15, coins: 8
  },
  {
    id: 9, lat: 13.7585, lng: 100.5025,
    title: '🔥 จุดเสี่ยงไฟไหม้', location: 'ชุมชนบ้านไม้เก่า', severity: 'critical',
    description: 'พื้นที่ชุมชนแออัดมีบ้านไม้เก่าเรียงชิดกัน เสี่ยงเกิดเพลิงไหม้ลุกลาม',
    quest: 'ตรวจสอบอุปกรณ์ดับเพลิงชุมชน', xp: 45, coins: 22
  },
  {
    id: 10, lat: 13.7545, lng: 100.5050,
    title: '🌫️ จุด PM2.5 สูง', location: 'แยกถนนใหญ่', severity: 'warning',
    description: 'ค่าฝุ่น PM2.5 วัดได้ 78 µg/m³ สูงกว่ามาตรฐาน ควรสวมหน้ากากเมื่ออยู่ในพื้นที่',
    quest: 'ใช้หน้ากากป้องกัน & แจ้งเตือนชุมชน', xp: 30, coins: 15
  },
  {
    id: 11, lat: 13.7570, lng: 100.5065,
    title: '🚲 จุดยืมจักรยาน', location: 'สวนสาธารณะกลางเมือง', severity: 'service',
    description: 'จุดให้บริการจักรยานสาธารณะ มีจักรยาน 12 คัน พร้อมให้ยืมฟรี!',
    quest: 'ยืมจักรยานแทนรถยนต์ 1 วัน', xp: 35, coins: 18
  },
];

/* ── Custom Marker Icons ── */
function createMarkerIcon(severity) {
  const colors = {
    critical: { bg: '#FF3333', border: '#CC0000', glow: 'rgba(255,51,51,0.4)' },
    warning: { bg: '#FF9900', border: '#CC7700', glow: 'rgba(255,153,0,0.4)' },
    info: { bg: '#4488FF', border: '#2266CC', glow: 'rgba(68,136,255,0.4)' },
    service: { bg: '#52B788', border: '#2D6A4F', glow: 'rgba(82,183,136,0.4)' }
  };
  const c = colors[severity] || colors.info;

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div class="marker-pin" style="--marker-color:${c.bg};--marker-border:${c.border};--marker-glow:${c.glow}">
        <div class="marker-pulse"></div>
        <div class="marker-icon">!</div>
      </div>
    `,
    iconSize: [40, 50],
    iconAnchor: [20, 50],
    popupAnchor: [0, -50]
  });
}

function createPlayerIcon() {
  const userData = JSON.parse(localStorage.getItem('ecoUserData') || '{}');
  const avatar = userData.avatar || '🧑‍🌾';

  return L.divIcon({
    className: 'player-marker',
    html: `
      <div class="player-pin">
        <div class="player-ring"></div>
        <div class="player-dot">${avatar}</div>
      </div>
    `,
    iconSize: [48, 48],
    iconAnchor: [24, 24]
  });
}

/* ── Initialize Map ── */
function initRealMap() {
  // Create Leaflet map
  map = L.map('leafletMap', {
    center: [DEFAULT_LAT, DEFAULT_LNG],
    zoom: DEFAULT_ZOOM,
    zoomControl: false,
    attributionControl: false
  });

  // OpenStreetMap tile layer with game-like styling
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
  }).addTo(map);

  // Add zoom control to bottom-right
  L.control.zoom({ position: 'bottomright' }).addTo(map);

  // Attribution bottom-left small
  L.control.attribution({ position: 'bottomleft', prefix: false })
    .addAttribution('© <a href="https://www.openstreetmap.org/copyright">OSM</a>')
    .addTo(map);

  // Add player marker
  playerMarker = L.marker([playerLat, playerLng], { icon: createPlayerIcon(), zIndexOffset: 1000 }).addTo(map);

  // Add player radius circle
  playerCircle = L.circle([playerLat, playerLng], {
    radius: 100,
    color: 'rgba(72, 202, 228, 0.5)',
    fillColor: 'rgba(72, 202, 228, 0.15)',
    fillOpacity: 0.3,
    weight: 2
  }).addTo(map);

  // Add issue markers
  addIssueMarkers();

  // Load sidebar
  loadIssueCards();

  // Setup sidebar toggle
  setupSidebar();

  // Update HUD
  updateHUD();

  // Try to get user's real location
  locateUser();

  // Button: locate me
  const locateBtn = document.getElementById('btnLocateMe');
  if (locateBtn) {
    locateBtn.addEventListener('click', () => locateUser());
  }

  // Hide the CSS player pulse (use Leaflet marker instead)
  const pulse = document.getElementById('playerPulse');
  if (pulse) pulse.style.display = 'none';
}

/* ── Get User Location ── */
function locateUser() {
  if (!navigator.geolocation) {
    if (typeof showToast === 'function') showToast('เบราว์เซอร์ไม่รองรับ GPS', 'error');
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      playerLat = pos.coords.latitude;
      playerLng = pos.coords.longitude;

      map.setView([playerLat, playerLng], DEFAULT_ZOOM, { animate: true });
      playerMarker.setLatLng([playerLat, playerLng]);
      playerCircle.setLatLng([playerLat, playerLng]);

      if (typeof showToast === 'function') showToast('📍 อัปเดตตำแหน่งแล้ว!', 'success');

      // Move issues near player location
      repositionIssuesAroundPlayer();
    },
    (err) => {
      console.log('Geolocation error:', err.message);
      // Stay at default location
      repositionIssuesAroundPlayer();
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );

  // Watch position for real-time updates
  navigator.geolocation.watchPosition(
    (pos) => {
      playerLat = pos.coords.latitude;
      playerLng = pos.coords.longitude;
      playerMarker.setLatLng([playerLat, playerLng]);
      playerCircle.setLatLng([playerLat, playerLng]);
    },
    null,
    { enableHighAccuracy: true }
  );
}

/* ── Reposition Issues Around Player ── */
function repositionIssuesAroundPlayer() {
  const offsets = [
    { dlat: 0.0020, dlng: -0.0020 },
    { dlat: -0.0015, dlng: 0.0018 },
    { dlat: 0.0018, dlng: 0.0035 },
    { dlat: -0.0025, dlng: -0.0010 },
    { dlat: 0.0035, dlng: 0.0020 },
    { dlat: -0.0010, dlng: 0.0045 },
    { dlat: 0.0008, dlng: -0.0038 },
    { dlat: -0.0030, dlng: 0.0055 },
  ];

  environmentalIssues.forEach((issue, i) => {
    const offset = offsets[i % offsets.length];
    issue.lat = playerLat + offset.dlat;
    issue.lng = playerLng + offset.dlng;
  });

  // Remove old markers and re-add
  issueMarkers.forEach(m => map.removeLayer(m));
  issueMarkers = [];
  addIssueMarkers();
}

/* ── Add Issue Markers to Map ── */
function addIssueMarkers() {
  environmentalIssues.forEach(issue => {
    const marker = L.marker([issue.lat, issue.lng], {
      icon: createMarkerIcon(issue.severity)
    }).addTo(map);

    // Popup content
    const popupContent = `
      <div class="issue-popup">
        <h4>${issue.title}</h4>
        <p class="popup-location">📍 ${issue.location}</p>
        <p class="popup-desc">${issue.description}</p>
        <div class="popup-quest">
          <span>⚔️ ${issue.quest}</span>
          <span class="popup-reward">+${issue.xp} XP | +${issue.coins} 🪙</span>
        </div>
        <button class="popup-btn" onclick="acceptQuest(${issue.id})">⚔️ รับภารกิจ</button>
      </div>
    `;

    marker.bindPopup(popupContent, {
      maxWidth: 300,
      className: 'game-popup'
    });

    marker.on('click', () => {
      highlightIssueCard(issue.id);
    });

    issueMarkers.push(marker);
  });
}

/* ── HUD Update ── */
function updateHUD() {
  const userData = JSON.parse(localStorage.getItem('ecoUserData') || '{}');
  const el = document.getElementById('hudPlayerName');
  if (el) el.textContent = userData.name || 'นักผจญภัย';

  const levelEl = document.getElementById('hudLevel');
  if (levelEl) levelEl.textContent = `LV.${userData.level || 1}`;

  const issueEl = document.getElementById('hudIssueCount');
  if (issueEl) issueEl.textContent = environmentalIssues.length;
}

/* ── Sidebar Issue Cards ── */
function loadIssueCards() {
  const container = document.getElementById('issueCards');
  if (!container) return;

  container.innerHTML = environmentalIssues.map(issue => `
    <div class="issue-card" data-id="${issue.id}" onclick="goToIssue(${issue.id})">
      <div class="issue-header">
        <span class="issue-title">${issue.title}</span>
        <span class="issue-severity ${issue.severity}">${issue.severity === 'critical' ? '🔴 วิกฤต' :
      issue.severity === 'warning' ? '🟡 เตือน' : '🔵 ทั่วไป'
    }</span>
      </div>
      <p class="issue-desc">📍 ${issue.location}</p>
      <div class="issue-quest">
        <span>⚔️ ${issue.quest}</span>
        <span style="margin-left:auto">+${issue.xp} XP</span>
      </div>
    </div>
  `).join('');
}

function goToIssue(id) {
  const issue = environmentalIssues.find(i => i.id === id);
  if (issue && map) {
    map.setView([issue.lat, issue.lng], 18, { animate: true });

    // Open the popup
    const idx = environmentalIssues.indexOf(issue);
    if (issueMarkers[idx]) {
      issueMarkers[idx].openPopup();
    }
  }
}

function highlightIssueCard(id) {
  document.querySelectorAll('.issue-card').forEach(card => card.style.borderColor = 'rgba(255,255,255,0.1)');
  const card = document.querySelector(`.issue-card[data-id="${id}"]`);
  if (card) {
    card.style.borderColor = '#52B788';
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

/* ── Accept Quest ── */
function acceptQuest(issueId) {
  const issue = environmentalIssues.find(i => i.id === issueId);
  if (!issue) return;

  const quests = JSON.parse(localStorage.getItem('ecoQuests') || '{}');
  quests[`env_${issueId}`] = {
    id: `env_${issueId}`, title: issue.quest, description: issue.description,
    xp: issue.xp, coins: issue.coins, status: 'active', acceptedAt: new Date().toISOString()
  };
  localStorage.setItem('ecoQuests', JSON.stringify(quests));

  // Close popup
  map.closePopup();

  if (typeof showToast === 'function') {
    showToast(`⚔️ รับภารกิจ "${issue.quest}" แล้ว!`, 'success');
  }
}

/* ── Sidebar Toggle ── */
function setupSidebar() {
  const toggle = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('mapSidebar');
  if (toggle && sidebar) {
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('collapsed');
      toggle.textContent = sidebar.classList.contains('collapsed') ? '◀' : '▶';
      // Invalidate map size after sidebar toggle
      setTimeout(() => { if (map) map.invalidateSize(); }, 300);
    });
  }
}

/* ── Submit Report ── */
function submitReport() {
  const type = document.getElementById('reportType')?.value;
  const desc = document.getElementById('reportDesc')?.value;

  if (!desc || !type) {
    showToast('กรุณากรอกข้อมูลให้ครบ', 'error');
    return;
  }

  // Save report
  const reports = JSON.parse(localStorage.getItem('ecoReports') || '[]');
  reports.push({
    type, description: desc,
    location: { lat: playerLat, lng: playerLng },
    timestamp: Date.now()
  });
  localStorage.setItem('ecoReports', JSON.stringify(reports));

  // Add marker for the report
  const typeIcons = {
    trash: '🗑️', water: '💧', air: '🚬', noise: '🔊',
    disease: '🦠', deforest: '🌳', fire: '🔥', pm25: '🌫️',
    bicycle: '🚲', other: '📋'
  };

  const reportMarker = L.marker([playerLat, playerLng], {
    icon: createMarkerIcon('warning')
  }).addTo(map);

  reportMarker.bindPopup(`
    <div class="issue-popup">
      <h4>${typeIcons[type] || '📋'} รายงานใหม่</h4>
      <p class="popup-desc">${desc}</p>
    </div>
  `, { className: 'game-popup' });

  issueMarkers.push(reportMarker);

  // Clear form
  document.getElementById('reportDesc').value = '';

  // Award XP
  if (typeof GamificationSystem !== 'undefined') {
    GamificationSystem.addXP(20, 'report');
  }

  showToast('📍 ส่งรายงานสำเร็จ! +20 XP', 'success');
}

/* ══════════════════════════════════════════
   Route Planner — Low-Carbon Route Comparison
   ══════════════════════════════════════════ */

let routeStartLatLng = null;
let routeEndLatLng = null;
let routeDestMarker = null;
let routeControl = null;
let isPickingDest = false;
let selectedRouteMode = 'walk';

// Carbon emission per km (kg CO₂)
const CARBON_PER_KM = {
  walk: 0,
  bike: 0,
  bus: 0.089,
  car: 0.21
};

const MODE_LABELS = {
  walk: '🚶 เดินเท้า',
  bike: '🚴 จักรยาน',
  bus: '🚌 ขนส่งสาธารณะ',
  car: '🚗 รถยนต์'
};

const MODE_SPEEDS = {
  walk: 5,    // km/h
  bike: 15,
  bus: 25,
  car: 40
};

/* ── Set Route Start to Current Position ── */
function setRouteStart() {
  routeStartLatLng = L.latLng(playerLat, playerLng);
  const input = document.getElementById('routeStart');
  if (input) input.value = `📍 ${playerLat.toFixed(4)}, ${playerLng.toFixed(4)}`;
  if (typeof showToast === 'function') showToast('📍 ตั้งจุดเริ่มต้นแล้ว!', 'success');
}

/* ── Enable Destination Pick (click on map) ── */
function enableDestinationPick() {
  isPickingDest = true;
  const btn = document.getElementById('btnPickDest');
  if (btn) {
    btn.style.background = 'rgba(229,56,59,0.4)';
    btn.style.color = '#FF6B6B';
    btn.textContent = '⏳ คลิกแมพ...';
  }
  if (typeof showToast === 'function') showToast('🖱️ คลิกบนแผนที่เพื่อปักมุดจุดหมาย', 'info');

  // Add one-time click handler
  map.once('click', (e) => {
    routeEndLatLng = e.latlng;

    // Remove old dest marker
    if (routeDestMarker) map.removeLayer(routeDestMarker);

    // Add destination marker
    routeDestMarker = L.marker(e.latlng, {
      icon: L.divIcon({
        className: 'dest-marker',
        html: '<div style="font-size:1.8rem;text-align:center;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.3));">🏁</div>',
        iconSize: [36, 36],
        iconAnchor: [18, 36]
      }),
      zIndexOffset: 900
    }).addTo(map);

    const input = document.getElementById('routeEnd');
    if (input) input.value = `🏁 ${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}`;

    isPickingDest = false;
    if (btn) {
      btn.style.background = 'rgba(255,214,10,0.3)';
      btn.style.color = '#FFD60A';
      btn.textContent = '🖱️ ปักมุด';
    }

    if (typeof showToast === 'function') showToast('🏁 ตั้งจุดหมายแล้ว!', 'success');
  });
}

/* ── Select Route Mode ── */
function selectRouteMode(mode, btn) {
  selectedRouteMode = mode;
  document.querySelectorAll('.route-mode-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

/* ── Calculate Route ── */
function calculateRoute() {
  // Auto-set start if not set
  if (!routeStartLatLng) {
    routeStartLatLng = L.latLng(playerLat, playerLng);
    const input = document.getElementById('routeStart');
    if (input) input.value = `📍 ${playerLat.toFixed(4)}, ${playerLng.toFixed(4)}`;
  }

  if (!routeEndLatLng) {
    if (typeof showToast === 'function') showToast('กรุณาปักมุดจุดหมายก่อน', 'error');
    return;
  }

  // Remove old route
  if (routeControl) {
    map.removeControl(routeControl);
    routeControl = null;
  }

  // Add Leaflet Routing Machine route
  try {
    routeControl = L.Routing.control({
      waypoints: [routeStartLatLng, routeEndLatLng],
      routeWhileDragging: false,
      addWaypoints: false,
      show: false,          // Hide default instructions panel
      createMarker: () => null, // We use our own markers
      lineOptions: {
        styles: [
          { color: '#52B788', weight: 6, opacity: 0.8 },
          { color: '#2D6A4F', weight: 2, opacity: 0.5 }
        ]
      },
      router: L.Routing.osrmv1({
        serviceUrl: 'https://router.project-osrm.org/route/v1'
      })
    }).addTo(map);

    routeControl.on('routesfound', (e) => {
      const route = e.routes[0];
      const distKm = (route.summary.totalDistance / 1000);
      showRouteResults(distKm);
    });

    routeControl.on('routingerror', () => {
      // Fallback: calculate straight-line distance
      const distKm = routeStartLatLng.distanceTo(routeEndLatLng) / 1000;
      showRouteResults(distKm * 1.3); // Multiply by 1.3 for road approximation
    });
  } catch (err) {
    // Fallback if routing machine fails
    const distKm = routeStartLatLng.distanceTo(routeEndLatLng) / 1000;
    showRouteResults(distKm * 1.3);
  }

  // Fit map to show both points
  map.fitBounds(L.latLngBounds(routeStartLatLng, routeEndLatLng).pad(0.3));
}

/* ── Show Route Results ── */
function showRouteResults(distKm) {
  const container = document.getElementById('routeResults');
  if (!container) return;

  container.style.display = 'block';

  const modes = ['walk', 'bike', 'bus', 'car'];
  const results = modes.map(mode => {
    const carbon = distKm * CARBON_PER_KM[mode];
    const timeMin = (distKm / MODE_SPEEDS[mode]) * 60;
    return { mode, carbon, timeMin, distKm };
  });

  // Sort by carbon (lowest first)
  results.sort((a, b) => a.carbon - b.carbon);
  const maxCarbon = Math.max(...results.map(r => r.carbon), 0.1);

  container.innerHTML = `
    <h4 style="margin:var(--space-4) 0 var(--space-3);font-size:var(--text-sm);color:rgba(255,255,255,0.8);">
      📊 เปรียบเทียบเส้นทาง (${distKm.toFixed(1)} km)
    </h4>
    ${results.map((r, i) => {
    const pct = maxCarbon > 0 ? (r.carbon / maxCarbon) * 100 : 0;
    const isSelected = r.mode === selectedRouteMode;
    const isBest = i === 0;
    const timeStr = r.timeMin < 60
      ? `${Math.round(r.timeMin)} นาที`
      : `${Math.floor(r.timeMin / 60)} ชม. ${Math.round(r.timeMin % 60)} น.`;

    return `
        <div class="route-result-card ${isSelected ? 'selected' : ''} ${isBest ? 'best' : ''}"
             onclick="selectRouteMode('${r.mode}', document.querySelector('[data-mode=${r.mode}]'))">
          ${isBest ? '<span class="route-best-badge">🌿 คาร์บอนต่ำสุด</span>' : ''}
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-2);">
            <span style="font-weight:700;">${MODE_LABELS[r.mode]}</span>
            <span style="font-size:var(--text-xs);color:rgba(255,255,255,0.5);">⏱ ${timeStr}</span>
          </div>
          <div class="route-carbon-bar">
            <div class="route-carbon-fill" style="width:${Math.max(pct, 3)}%;background:${r.carbon === 0 ? '#52B788' : r.carbon < 0.5 ? '#48CAE4' : r.carbon < 1 ? '#FF9900' : '#E5383B'};"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:var(--text-xs);margin-top:var(--space-1);">
            <span style="color:${r.carbon === 0 ? '#52B788' : 'rgba(255,255,255,0.7)'}; font-weight:700;">
              ${r.carbon === 0 ? '0 kg CO₂ ✨' : r.carbon.toFixed(2) + ' kg CO₂'}
            </span>
            <span style="color:rgba(255,255,255,0.4);">${r.distKm.toFixed(1)} km</span>
          </div>
        </div>
      `;
  }).join('')}
    <button class="btn btn-sm btn-block" onclick="clearRoute()" style="margin-top:var(--space-3);background:rgba(255,255,255,0.1);color:rgba(255,255,255,0.6);border:1px solid rgba(255,255,255,0.15);">
      🗑️ ล้างเส้นทาง
    </button>
  `;
}

/* ── Clear Route ── */
function clearRoute() {
  if (routeControl) { map.removeControl(routeControl); routeControl = null; }
  if (routeDestMarker) { map.removeLayer(routeDestMarker); routeDestMarker = null; }
  routeStartLatLng = null;
  routeEndLatLng = null;

  const startInput = document.getElementById('routeStart');
  const endInput = document.getElementById('routeEnd');
  const results = document.getElementById('routeResults');
  if (startInput) startInput.value = '';
  if (endInput) endInput.value = '';
  if (results) { results.style.display = 'none'; results.innerHTML = ''; }

  if (typeof showToast === 'function') showToast('🗑️ ล้างเส้นทางแล้ว', 'info');
}

