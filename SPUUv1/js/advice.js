/* ============================================
   FreshEcoCleanFuture — Personal Carbon Advice
   Quest Generation & Management
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initAdvice();
});

/* ── Quest Templates ── */
const questTemplates = [
    // Transport quests
    {
        id: 'walk_week',
        title: '🚶 เดินหรือปั่นจักรยาน 7 วัน',
        description: 'เปลี่ยนวิธีเดินทางเป็นเดินเท้าหรือจักรยานตลอดสัปดาห์ ลดคาร์บอนจากการเดินทาง',
        rarity: 'rare',
        category: 'transport',
        xp: 80,
        coins: 40,
        condition: (logs) => logs.filter(l => l.transport?.includes('walk') || l.transport?.includes('bike')).length >= 7
    },
    {
        id: 'public_transport',
        title: '🚌 ใช้ขนส่งสาธารณะ 5 วัน',
        description: 'เลือกรถเมล์หรือรถไฟฟ้าแทนรถส่วนตัว ช่วยลด CO₂ ได้มหาศาล',
        rarity: 'common',
        category: 'transport',
        xp: 50,
        coins: 25,
        condition: (logs) => logs.filter(l => l.transport?.includes('bus')).length >= 5
    },
    {
        id: 'no_car_3',
        title: '🚫 งดรถยนต์ 3 วันติดต่อกัน',
        description: 'ไม่ใช้รถยนต์ส่วนตัวติดต่อกัน 3 วัน หาวิธีเดินทางทางเลือกอื่น',
        rarity: 'common',
        category: 'transport',
        xp: 40,
        coins: 20,
        condition: (logs) => {
            let streak = 0;
            for (const l of logs) {
                if (!l.transport?.includes('car')) streak++;
                else streak = 0;
                if (streak >= 3) return true;
            }
            return false;
        }
    },
    // Food quests
    {
        id: 'veg_day',
        title: '🥗 วันมังสวิรัติ',
        description: 'เลือกกินมังสวิรัติทั้งวัน ลดคาร์บอนจากอุตสาหกรรมเนื้อสัตว์',
        rarity: 'common',
        category: 'food',
        xp: 30,
        coins: 15,
        condition: (logs) => logs.some(l => l.food?.includes('veg') && !l.food?.includes('meat'))
    },
    {
        id: 'no_fastfood',
        title: '🚫 งดฟาสต์ฟู้ด 1 สัปดาห์',
        description: 'ไม่กินฟาสต์ฟู้ดตลอดสัปดาห์ ลดบรรจุภัณฑ์และ CO₂ จากห่วงโซ่อุปทาน',
        rarity: 'rare',
        category: 'food',
        xp: 60,
        coins: 30,
        condition: (logs) => logs.filter(l => !l.food?.includes('fastfood')).length >= 7
    },
    {
        id: 'local_food',
        title: '🍛 กินอาหารท้องถิ่น 5 วัน',
        description: 'เลือกอาหารตามสั่งท้องถิ่นแทนอาหารนำเข้า ลด food miles',
        rarity: 'common',
        category: 'food',
        xp: 35,
        coins: 18,
        condition: (logs) => logs.filter(l => l.food?.includes('thai')).length >= 5
    },
    // Energy quests
    {
        id: 'low_energy',
        title: '💡 ใช้ไฟฟ้าต่ำกว่า 3 kWh 5 วัน',
        description: 'จำกัดการใช้ไฟฟ้าไม่เกิน 3 kWh ต่อวัน ปิดไฟเมื่อไม่ใช้',
        rarity: 'rare',
        category: 'energy',
        xp: 70,
        coins: 35,
        condition: (logs) => logs.filter(l => (l.electricityKWh || 5) <= 3).length >= 5
    },
    {
        id: 'power_off',
        title: '🔌 ถอดปลั๊กก่อนนอน',
        description: 'ถอดปลั๊กอุปกรณ์ที่ไม่ใช้ 7 วันติดกัน ลด standby power',
        rarity: 'common',
        category: 'energy',
        xp: 30,
        coins: 15,
        condition: () => false // Manual completion
    },
    // Special quests
    {
        id: 'streak_7',
        title: '🔥 Streak 7 วัน!',
        description: 'บันทึกไลฟ์สไตล์ติดต่อกัน 7 วัน แสดงถึงความมุ่งมั่นลดคาร์บอน',
        rarity: 'epic',
        category: 'special',
        xp: 100,
        coins: 50,
        condition: () => {
            const userData = JSON.parse(localStorage.getItem('ecoUserData') || '{}');
            return (userData.streak || 0) >= 7;
        }
    },
    {
        id: 'under_5kg',
        title: '🌟 คาร์บอนต่ำกว่า 5kg 3 วัน',
        description: 'รักษาระดับ Carbon Footprint ต่ำกว่า 5 kg CO₂/วัน ติดต่อกัน 3 วัน',
        rarity: 'epic',
        category: 'special',
        xp: 120,
        coins: 60,
        condition: (logs) => {
            let streak = 0;
            for (const l of logs) {
                if ((l.totalCarbon || 99) < 5) streak++;
                else streak = 0;
                if (streak >= 3) return true;
            }
            return false;
        }
    },
    {
        id: 'scan_3_receipts',
        title: '📸 สแกนใบเสร็จ 3 ครั้ง',
        description: 'สแกนใบเสร็จ 3 ครั้งเพื่อติดตามคาร์บอนจากการซื้อสินค้า',
        rarity: 'common',
        category: 'special',
        xp: 40,
        coins: 20,
        condition: () => {
            const receipts = JSON.parse(localStorage.getItem('ecoReceipts') || '[]');
            return receipts.length >= 3;
        }
    },
    {
        id: 'zero_carbon_day',
        title: '🏆 Zero Carbon Day',
        description: 'บรรลุวันที่ไม่มีคาร์บอนจากการเดินทาง — เดินหรือจักรยานเท่านั้น',
        rarity: 'legendary',
        category: 'special',
        xp: 150,
        coins: 75,
        condition: (logs) => logs.some(l =>
            (l.transport?.every(t => ['walk', 'bike'].includes(t))) &&
            (l.totalCarbon || 99) < 3
        )
    }
];

let currentTab = 'all';

function initAdvice() {
    loadBehaviorSummary();
    renderQuests();
    setupQuestTabs();
}

function loadBehaviorSummary() {
    const logs = JSON.parse(localStorage.getItem('ecoDailyLogs') || '{}');
    const logArray = Object.values(logs);

    // Last 7 days average
    const recent = logArray.slice(-7);
    const avgCarbon = recent.length > 0
        ? (recent.reduce((sum, l) => sum + (l.totalCarbon || 0), 0) / recent.length).toFixed(1)
        : '—';

    const topFood = getMostCommon(recent.flatMap(l => l.food || []));
    const topTransport = getMostCommon(recent.flatMap(l => l.transport || []));
    const avgElec = recent.length > 0
        ? (recent.reduce((sum, l) => sum + (l.electricityKWh || 0), 0) / recent.length).toFixed(1)
        : '—';

    setEl('behaviorCarbon', `${avgCarbon} kg/วัน`);
    setEl('behaviorFood', topFood || '—');
    setEl('behaviorTransport', topTransport || '—');
    setEl('behaviorElec', `${avgElec} kWh/วัน`);
}

function getMostCommon(arr) {
    if (!arr.length) return null;
    const freq = {};
    arr.forEach(v => freq[v] = (freq[v] || 0) + 1);
    return Object.entries(freq).sort((a, b) => b[1] - a[1])[0]?.[0];
}

function setEl(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

function renderQuests() {
    const container = document.getElementById('questList');
    if (!container) return;

    const completedQuests = JSON.parse(localStorage.getItem('ecoCompletedQuests') || '[]');
    const logs = Object.values(JSON.parse(localStorage.getItem('ecoDailyLogs') || '{}'));

    let quests = questTemplates;

    // Filter by tab
    if (currentTab === 'active') {
        quests = quests.filter(q => !completedQuests.includes(q.id));
    } else if (currentTab === 'completed') {
        quests = quests.filter(q => completedQuests.includes(q.id));
    } else if (currentTab !== 'all') {
        quests = quests.filter(q => q.category === currentTab);
    }

    container.innerHTML = quests.map(quest => {
        const isCompleted = completedQuests.includes(quest.id);
        const canComplete = !isCompleted && quest.condition(logs);

        return `
      <div class="quest-card-full ${quest.rarity} ${isCompleted ? 'completed' : ''}" 
           id="quest-${quest.id}">
        <div class="quest-header">
          <div class="quest-title-area">
            <span class="quest-rarity ${quest.rarity}">
              ${quest.rarity === 'common' ? '⚪ ธรรมดา' :
                quest.rarity === 'rare' ? '🔵 หายาก' :
                    quest.rarity === 'epic' ? '🟡 มหากาพย์' : '🔴 ตำนาน'}
            </span>
            <span class="quest-title">${quest.title}</span>
          </div>
          <div class="quest-rewards">
            <span class="quest-reward xp">⭐ ${quest.xp} XP</span>
            <span class="quest-reward coins">🪙 ${quest.coins}</span>
          </div>
        </div>
        <p class="quest-description">${quest.description}</p>
        <div class="quest-actions">
          ${isCompleted
                ? '<span class="badge badge-green">✅ สำเร็จแล้ว</span>'
                : canComplete
                    ? `<button class="btn btn-gold btn-sm" onclick="completeQuestAction('${quest.id}')">🏆 รับรางวัล!</button>`
                    : '<span class="badge badge-blue">🔄 กำลังดำเนินการ</span>'
            }
        </div>
      </div>
    `;
    }).join('');

    if (quests.length === 0) {
        container.innerHTML = `
      <div style="text-align:center; padding:var(--space-8); color:var(--color-text-secondary);">
        <span style="font-size:3rem; display:block; margin-bottom:var(--space-4);">🏜️</span>
        <p>ไม่มีภารกิจในหมวดนี้</p>
      </div>
    `;
    }
}

function setupQuestTabs() {
    document.querySelectorAll('.quest-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.quest-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentTab = tab.dataset.tab;
            renderQuests();
        });
    });
}

function completeQuestAction(questId) {
    const quest = questTemplates.find(q => q.id === questId);
    if (!quest) return;

    // Mark as completed
    const completed = JSON.parse(localStorage.getItem('ecoCompletedQuests') || '[]');
    completed.push(questId);
    localStorage.setItem('ecoCompletedQuests', JSON.stringify(completed));

    // Award rewards
    if (typeof GamificationSystem !== 'undefined') {
        GamificationSystem.completeQuest(questId, quest.xp, quest.coins);
    }

    // Animate card
    const card = document.getElementById(`quest-${questId}`);
    if (card) {
        card.classList.add('accepting');
        setTimeout(() => {
            renderQuests();
        }, 600);
    }

    showToast(`🏆 ภารกิจ "${quest.title}" สำเร็จ! +${quest.xp} XP +${quest.coins} 🪙`, 'xp', 4000);
}
