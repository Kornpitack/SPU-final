/* ============================================
   FreshEcoCleanFuture — Dashboard Logic
   Charts, Stats, Badges, Tier, Gamification Display
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initDashboard();
});

function initDashboard() {
    loadDashboardStats();
    loadTierProgress();
    loadWeeklyChart();
    loadXPActivityChart();
    loadCategoryChart();
    loadScoreBreakdown();
    loadBadges();
    animateStats();
}

function loadDashboardStats() {
    const stats = GamificationSystem.getStats();
    const userData = GamificationSystem.getUserData();

    // Welcome
    const welcome = document.getElementById('welcomeName');
    if (welcome) welcome.textContent = userData.name || 'นักผจญภัย';

    const welcomeAvatar = document.getElementById('welcomeAvatar');
    if (welcomeAvatar) welcomeAvatar.textContent = userData.avatar || '🧑‍🌾';

    // Stats
    setStatValue('statLevel', stats.level);
    setStatValue('statCarbon', `${(stats.totalCarbonSaved || 0).toFixed(1)} kg`);
    setStatValue('statStreak', `${stats.streak} วัน`);
    setStatValue('statQuests', stats.questsCompleted);
}

function setStatValue(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

function getLevelTitle(level) {
    const tier = GamificationSystem.getTier(level);
    const titles = {
        'bronze': '🌱 ผู้เริ่มต้น',
        'silver': '🌿 ผู้พิทักษ์ป่า',
        'gold': '⚔️ นักรบคาร์บอนต่ำ',
        'platinum': '🦸 ฮีโร่สิ่งแวดล้อม',
        'diamond': '👑 ราชาแห่งโลกเขียว',
        'legend': '🏆 ตำนานสีเขียว'
    };
    return titles[tier.id] || '🌱 ผู้เริ่มต้น';
}

/* ── Tier Progress Section ── */
function loadTierProgress() {
    const stats = GamificationSystem.getStats();

    // Tier badge
    const tierIcon = document.getElementById('tierBadgeIcon');
    if (tierIcon) {
        tierIcon.textContent = stats.tier.icon;
        tierIcon.style.boxShadow = stats.tier.glow;
    }

    const tierName = document.getElementById('tierName');
    if (tierName) {
        tierName.textContent = stats.tier.name;
        tierName.style.color = stats.tier.color;
    }

    // Total XP
    setStatValue('totalXPValue', stats.totalXP.toLocaleString());
    setStatValue('currentLevelValue', stats.level);
    setStatValue('dashCoins', stats.coins);

    // Level progress
    const levelBadge = document.getElementById('levelBadge');
    if (levelBadge) levelBadge.textContent = `LV.${stats.level}`;

    const levelTitle = document.getElementById('levelTitle');
    if (levelTitle) levelTitle.textContent = getLevelTitle(stats.level);

    const xpText = document.getElementById('xpText');
    if (xpText) xpText.textContent = `${stats.xp} / ${stats.xpNeeded} XP`;

    const xpFill = document.getElementById('xpProgressFill');
    if (xpFill) {
        setTimeout(() => {
            xpFill.style.width = `${(stats.xp / stats.xpNeeded) * 100}%`;
        }, 300);
    }

    // Tier progress
    const tierLabel = document.getElementById('tierProgressLabel');
    if (tierLabel) {
        if (stats.nextTier) {
            tierLabel.textContent = `${stats.tier.icon} ${stats.tier.name} → ${stats.nextTier.icon} ${stats.nextTier.name}`;
        } else {
            tierLabel.textContent = `${stats.tier.icon} ${stats.tier.name} (MAX)`;
        }
    }

    const tierPercent = document.getElementById('tierProgressPercent');
    if (tierPercent) tierPercent.textContent = `${Math.round(stats.tierProgress)}%`;

    const tierFill = document.getElementById('tierProgressFill');
    if (tierFill) {
        setTimeout(() => {
            tierFill.style.width = `${stats.tierProgress}%`;
            tierFill.style.background = `linear-gradient(90deg, ${stats.tier.color}, ${stats.nextTier ? stats.nextTier.color : stats.tier.color})`;
        }, 500);
    }
}

function loadWeeklyChart() {
    const ctx = document.getElementById('weeklyChart');
    if (!ctx || typeof Chart === 'undefined') return;

    const logs = JSON.parse(localStorage.getItem('ecoDailyLogs') || '{}');
    const labels = [];
    const data = [];

    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        const dayNames = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];
        labels.push(dayNames[d.getDay()]);
        data.push(logs[dateStr]?.totalCarbon || Math.random() * 5 + 2);
    }

    new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Carbon Footprint (kg CO₂)',
                data,
                borderColor: '#2D6A4F',
                backgroundColor: 'rgba(45, 106, 79, 0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#2D6A4F',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0,0,0,0.05)' },
                    ticks: { font: { family: 'Outfit' } }
                },
                x: {
                    grid: { display: false },
                    ticks: { font: { family: 'Outfit' } }
                }
            }
        }
    });
}

/* ── XP Activity Chart ── */
function loadXPActivityChart() {
    const ctx = document.getElementById('xpActivityChart');
    if (!ctx || typeof Chart === 'undefined') return;

    const history = GamificationSystem.getXPHistory(7);
    const labels = history.map(h => h.dayName);
    const data = history.map(h => h.total);

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: 'XP ที่ได้รับ',
                data,
                backgroundColor: data.map((v, i) => {
                    const colors = [
                        'rgba(82, 183, 136, 0.8)',
                        'rgba(72, 202, 228, 0.8)',
                        'rgba(255, 214, 10, 0.8)',
                        'rgba(82, 183, 136, 0.8)',
                        'rgba(72, 202, 228, 0.8)',
                        'rgba(255, 214, 10, 0.8)',
                        'rgba(82, 183, 136, 0.8)'
                    ];
                    return colors[i % colors.length];
                }),
                borderRadius: 8,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0,0,0,0.05)' },
                    ticks: { font: { family: 'Outfit' } }
                },
                x: {
                    grid: { display: false },
                    ticks: { font: { family: 'Outfit' } }
                }
            }
        }
    });
}

function loadCategoryChart() {
    const ctx = document.getElementById('categoryChart');
    if (!ctx || typeof Chart === 'undefined') return;

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['🍽️ อาหาร', '🚗 เดินทาง', '⚡ ไฟฟ้า', '🛒 สินค้า'],
            datasets: [{
                data: [35, 30, 25, 10],
                backgroundColor: [
                    '#52B788',
                    '#48CAE4',
                    '#FFD60A',
                    '#FF6B6B'
                ],
                borderWidth: 3,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: { family: 'Outfit', size: 12 },
                        usePointStyle: true
                    }
                }
            }
        }
    });
}

/* ── Score Breakdown ── */
function loadScoreBreakdown() {
    const history = GamificationSystem.getXPHistory(30);

    const sourceTotals = { log: 0, scan: 0, quest: 0, social: 0, general: 0 };
    history.forEach(day => {
        Object.entries(day.sources).forEach(([key, val]) => {
            if (key === 'daily_log' || key === 'log') sourceTotals.log += val;
            else if (key === 'scan' || key === 'receipt') sourceTotals.scan += val;
            else if (key === 'quest') sourceTotals.quest += val;
            else if (key === 'social') sourceTotals.social += val;
            else sourceTotals.general += val;
        });
    });

    const total = Object.values(sourceTotals).reduce((a, b) => a + b, 0) || 1;

    const setSource = (barId, valId, amount) => {
        const bar = document.getElementById(barId);
        const val = document.getElementById(valId);
        if (bar) {
            setTimeout(() => {
                bar.style.width = `${(amount / total) * 100}%`;
            }, 600);
        }
        if (val) val.textContent = `${amount} XP`;
    };

    setSource('sourceBarLog', 'sourceValLog', sourceTotals.log + sourceTotals.general);
    setSource('sourceBarScan', 'sourceValScan', sourceTotals.scan);
    setSource('sourceBarQuest', 'sourceValQuest', sourceTotals.quest);
    setSource('sourceBarSocial', 'sourceValSocial', sourceTotals.social);
}

function loadBadges() {
    const container = document.getElementById('badgesGrid');
    if (!container) return;

    const stats = GamificationSystem.getStats();
    const userBadges = stats.badges.map(b => b.id);

    container.innerHTML = GamificationSystem.badges.map(badge => `
    <div class="badge-item ${userBadges.includes(badge.id) ? 'unlocked' : 'locked'}" 
         title="${badge.desc}" data-tooltip="${badge.desc}">
      <span class="badge-icon">${badge.name.split(' ')[0]}</span>
      <span class="badge-name">${badge.name.split(' ').slice(1).join(' ')}</span>
    </div>
  `).join('');
}

function animateStats() {
    document.querySelectorAll('.stat-card').forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, i * 100 + 200);
    });
}
