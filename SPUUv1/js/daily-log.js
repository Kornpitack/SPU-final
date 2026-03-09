/* ============================================
   FreshEcoCleanFuture — Daily Lifestyle Log
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initDailyLog();
});

/* ── Carbon Factors ── */
const carbonFactors = {
    food: {
        'rice': { icon: '🍚', label: 'ข้าว/ก๋วยเตี๋ยว', carbon: 1.2 },
        'meat': { icon: '🥩', label: 'เนื้อสัตว์ใหญ่', carbon: 7.0 },
        'chicken': { icon: '🍗', label: 'ไก่/หมู', carbon: 3.5 },
        'fish': { icon: '🐟', label: 'ปลา/อาหารทะเล', carbon: 2.5 },
        'veg': { icon: '🥗', label: 'มังสวิรัติ', carbon: 0.5 },
        'fastfood': { icon: '🍔', label: 'ฟาสต์ฟู้ด', carbon: 5.0 },
        'thai': { icon: '🍛', label: 'อาหารตามสั่ง', carbon: 2.0 },
        'fruit': { icon: '🍎', label: 'ผลไม้/สลัด', carbon: 0.3 },
    },
    transport: {
        'walk': { icon: '🚶', label: 'เดินเท้า', carbon: 0.0 },
        'bike': { icon: '🚲', label: 'จักรยาน', carbon: 0.0 },
        'bus': { icon: '🚌', label: 'รถเมล์/รถไฟฟ้า', carbon: 0.5 },
        'motorbike': { icon: '🏍️', label: 'มอเตอร์ไซค์', carbon: 1.5 },
        'car': { icon: '🚗', label: 'รถยนต์', carbon: 4.0 },
        'carpool': { icon: '🚙', label: 'คาร์พูล', carbon: 1.5 },
        'taxi': { icon: '🚕', label: 'แท็กซี่/Grab', carbon: 3.0 },
        'ev': { icon: '⚡', label: 'รถไฟฟ้า (EV)', carbon: 0.5 },
    },
};

let selectedFood = [];
let selectedTransport = [];
let electricityKWh = 5;

function initDailyLog() {
    renderFoodOptions();
    renderTransportOptions();
    setupSlider();
    loadTodayLog();
}

function renderFoodOptions() {
    const container = document.getElementById('foodOptions');
    if (!container) return;

    container.innerHTML = Object.entries(carbonFactors.food).map(([key, data]) => `
    <div class="icon-option" data-key="${key}" data-category="food" onclick="toggleOption(this, 'food', '${key}')">
      <span class="item-icon">${data.icon}</span>
      <span class="item-label">${data.label}</span>
      <span class="item-carbon">${data.carbon} kg CO₂</span>
    </div>
  `).join('');
}

function renderTransportOptions() {
    const container = document.getElementById('transportOptions');
    if (!container) return;

    container.innerHTML = Object.entries(carbonFactors.transport).map(([key, data]) => `
    <div class="icon-option" data-key="${key}" data-category="transport" onclick="toggleOption(this, 'transport', '${key}')">
      <span class="item-icon">${data.icon}</span>
      <span class="item-label">${data.label}</span>
      <span class="item-carbon">${data.carbon} kg CO₂</span>
    </div>
  `).join('');
}

function toggleOption(el, category, key) {
    el.classList.toggle('selected');

    if (category === 'food') {
        if (selectedFood.includes(key)) {
            selectedFood = selectedFood.filter(k => k !== key);
        } else {
            selectedFood.push(key);
        }
    } else {
        if (selectedTransport.includes(key)) {
            selectedTransport = selectedTransport.filter(k => k !== key);
        } else {
            selectedTransport.push(key);
        }
    }

    updateDailySummary();
}

function setupSlider() {
    const slider = document.getElementById('electricitySlider');
    const valueDisplay = document.getElementById('electricityValue');

    if (slider && valueDisplay) {
        slider.addEventListener('input', (e) => {
            electricityKWh = parseFloat(e.target.value);
            valueDisplay.textContent = `${electricityKWh} kWh`;
            updateDailySummary();
        });
    }
}

function updateDailySummary() {
    // Calculate food carbon
    const foodCarbon = selectedFood.reduce((sum, key) => {
        return sum + (carbonFactors.food[key]?.carbon || 0);
    }, 0);

    // Calculate transport carbon
    const transportCarbon = selectedTransport.reduce((sum, key) => {
        return sum + (carbonFactors.transport[key]?.carbon || 0);
    }, 0);

    // Calculate electricity carbon (0.5 kg CO₂ per kWh for Thailand grid)
    const electricityCarbon = electricityKWh * 0.5;

    const totalCarbon = foodCarbon + transportCarbon + electricityCarbon;

    // Update display
    const totalDisplay = document.getElementById('dailyCarbonTotal');
    if (totalDisplay) {
        totalDisplay.textContent = totalCarbon.toFixed(1);
    }

    // Breakdown
    setBreakdownValue('foodCarbon', foodCarbon.toFixed(1));
    setBreakdownValue('transportCarbon', transportCarbon.toFixed(1));
    setBreakdownValue('electricityCarbon', electricityCarbon.toFixed(1));

    // Color indicator
    const display = document.getElementById('dailyCarbonDisplay');
    if (display) {
        if (totalCarbon < 5) {
            display.style.color = 'var(--color-primary-600)';
        } else if (totalCarbon < 10) {
            display.style.color = 'var(--color-accent-600)';
        } else {
            display.style.color = 'var(--color-danger-500)';
        }
    }

    // Prediction
    updatePrediction(totalCarbon);
}

function setBreakdownValue(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = `${value} kg`;
}

function updatePrediction(dailyCarbon) {
    const predEl = document.getElementById('weeklyPrediction');
    if (predEl) {
        const weekly = (dailyCarbon * 7).toFixed(1);
        const monthly = (dailyCarbon * 30).toFixed(1);
        predEl.innerHTML = `
      <span>📈 หากใช้ชีวิตแบบนี้ทั้งสัปดาห์: <strong>${weekly} kg CO₂</strong></span>
      <span style="margin-left: var(--space-4);">ทั้งเดือน: <strong>${monthly} kg CO₂</strong></span>
    `;
    }
}

function saveDailyLogData() {
    const foodCarbon = selectedFood.reduce((sum, key) => sum + (carbonFactors.food[key]?.carbon || 0), 0);
    const transportCarbon = selectedTransport.reduce((sum, key) => sum + (carbonFactors.transport[key]?.carbon || 0), 0);
    const electricityCarbon = electricityKWh * 0.5;
    const totalCarbon = foodCarbon + transportCarbon + electricityCarbon;

    const today = new Date().toISOString().split('T')[0];
    const logData = {
        date: today,
        food: selectedFood,
        transport: selectedTransport,
        electricityKWh,
        foodCarbon,
        transportCarbon,
        electricityCarbon,
        totalCarbon,
        timestamp: Date.now()
    };

    // Save locally
    const logs = JSON.parse(localStorage.getItem('ecoDailyLogs') || '{}');
    logs[today] = logData;
    localStorage.setItem('ecoDailyLogs', JSON.stringify(logs));

    // Save to Firebase
    const user = getCurrentUser();
    if (user && typeof saveDailyLog === 'function') {
        saveDailyLog(user.uid, today, { ...logData, uid: user.uid });
    }

    // Gamification
    if (typeof GamificationSystem !== 'undefined') {
        GamificationSystem.addXP(15);
        GamificationSystem.updateStreak();
        GamificationSystem.unlockBadge('first_log');

        // Carbon saving tracking
        const userData = GamificationSystem.getUserData();
        const avgCarbon = 8; // Average Thai person daily
        if (totalCarbon < avgCarbon) {
            userData.totalCarbonSaved = (userData.totalCarbonSaved || 0) + (avgCarbon - totalCarbon);
            GamificationSystem.saveUserData(userData);

            if (userData.totalCarbonSaved >= 100) GamificationSystem.unlockBadge('carbon_saver_100');
            if (userData.totalCarbonSaved >= 500) GamificationSystem.unlockBadge('carbon_saver_500');
        }
    }

    showToast('✅ บันทึกประจำวันสำเร็จ! +15 XP', 'success');
}

function loadTodayLog() {
    const today = new Date().toISOString().split('T')[0];
    const logs = JSON.parse(localStorage.getItem('ecoDailyLogs') || '{}');
    const todayLog = logs[today];

    if (todayLog) {
        // Restore selections
        selectedFood = todayLog.food || [];
        selectedTransport = todayLog.transport || [];
        electricityKWh = todayLog.electricityKWh || 5;

        // Update UI
        selectedFood.forEach(key => {
            const el = document.querySelector(`.icon-option[data-key="${key}"][data-category="food"]`);
            if (el) el.classList.add('selected');
        });

        selectedTransport.forEach(key => {
            const el = document.querySelector(`.icon-option[data-key="${key}"][data-category="transport"]`);
            if (el) el.classList.add('selected');
        });

        const slider = document.getElementById('electricitySlider');
        const valueDisplay = document.getElementById('electricityValue');
        if (slider) slider.value = electricityKWh;
        if (valueDisplay) valueDisplay.textContent = `${electricityKWh} kWh`;

        updateDailySummary();
    }
}
