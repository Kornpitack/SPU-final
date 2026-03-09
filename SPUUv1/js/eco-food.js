/* ============================================
   FreshEcoCleanFuture — Eco Food Recommendations
   Low-Carbon Menu Guide
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initEcoFood();
});

/* ── Food Database (kg CO₂ per serving) ── */
const foodDatabase = [
    // Low Carbon (< 1.0 kg CO₂)
    {
        id: 1, name: 'ข้าวผัดผัก', emoji: '🥬', carbonKg: 0.3,
        type: 'อาหารจานเดียว', level: 'low',
        description: 'ข้าวผัดกับผักรวม ไม่มีเนื้อสัตว์ ใช้น้ำมันพืชเล็กน้อย',
        alternative: null
    },
    {
        id: 2, name: 'ส้มตำ', emoji: '🥗', carbonKg: 0.2,
        type: 'อาหารเพื่อสุขภาพ', level: 'low',
        description: 'ส้มตำมะละกอ ใช้วัตถุดิบท้องถิ่น คาร์บอนต่ำมาก',
        alternative: null
    },
    {
        id: 3, name: 'ต้มจืดเต้าหู้ผัก', emoji: '🍲', carbonKg: 0.4,
        type: 'แกง/น้ำ', level: 'low',
        description: 'ต้มจืดจากเต้าหู้และผักสด โปรตีนพืชทดแทนเนื้อสัตว์',
        alternative: null
    },
    {
        id: 4, name: 'ผัดไทยผัก', emoji: '🍜', carbonKg: 0.5,
        type: 'อาหารจานเดียว', level: 'low',
        description: 'ผัดไทยเส้นจันท์กับเต้าหู้และผัก ไม่ใช้เนื้อสัตว์',
        alternative: null
    },
    {
        id: 5, name: 'ข้าวเหนียวมะม่วง', emoji: '🥭', carbonKg: 0.3,
        type: 'ของหวาน', level: 'low',
        description: 'ของหวานไทยจากข้าวเหนียว กะทิ และมะม่วงสด',
        alternative: null
    },
    {
        id: 6, name: 'แกงเลียง', emoji: '🥣', carbonKg: 0.4,
        type: 'แกง/น้ำ', level: 'low',
        description: 'แกงเลียงผักรวม อาหารไทยดั้งเดิม คาร์บอนต่ำมาก',
        alternative: null
    },
    {
        id: 7, name: 'ยำวุ้นเส้น (ไม่ใส่เนื้อ)', emoji: '🥗', carbonKg: 0.3,
        type: 'ยำ/สลัด', level: 'low',
        description: 'ยำวุ้นเส้นกับผักสด ไม่ใส่เนื้อสัตว์ เปลี่ยนเป็นเห็ดแทน',
        alternative: null
    },
    // Medium Carbon (1.0 - 3.0 kg CO₂)
    {
        id: 8, name: 'ข้าวมันไก่', emoji: '🍗', carbonKg: 1.5,
        type: 'อาหารจานเดียว', level: 'medium',
        description: 'ข้าวมันไก่ต้ม/ทอด ใช้ไก่ซึ่งมีคาร์บอนปานกลาง',
        alternative: 'ลองเปลี่ยนเป็น ข้าวผัดผัก (-1.2 kg CO₂)'
    },
    {
        id: 9, name: 'ผัดกะเพราไก่', emoji: '🌶️', carbonKg: 1.8,
        type: 'อาหารจานเดียว', level: 'medium',
        description: 'ผัดกะเพราไก่ราดข้าว เมนูยอดนิยมของคนไทย',
        alternative: 'ลองเปลี่ยนเป็น ผัดกะเพราเห็ด (-1.3 kg CO₂)'
    },
    {
        id: 10, name: 'ต้มยำกุ้ง', emoji: '🍜', carbonKg: 2.0,
        type: 'แกง/น้ำ', level: 'medium',
        description: 'ต้มยำกุ้งน้ำข้น อาหารไทยระดับโลก กุ้งมีคาร์บอนปานกลาง',
        alternative: 'ลองเปลี่ยนเป็น ต้มยำเห็ด (-1.5 kg CO₂)'
    },
    {
        id: 11, name: 'แกงเขียวหวานไก่', emoji: '🍛', carbonKg: 2.2,
        type: 'แกง/น้ำ', level: 'medium',
        description: 'แกงเขียวหวานกับไก่และผัก ใช้กะทิสด',
        alternative: 'ลองเปลี่ยนเป็น แกงเขียวหวานลูกชิ้นปลา (-0.8 kg CO₂)'
    },
    {
        id: 12, name: 'ข้าวผัดหมู', emoji: '🍳', carbonKg: 2.5,
        type: 'อาหารจานเดียว', level: 'medium',
        description: 'ข้าวผัดหมูกับไข่ หมูมีคาร์บอนสูงกว่าไก่',
        alternative: 'ลองเปลี่ยนเป็น ข้าวผัดผัก (-2.2 kg CO₂)'
    },
    {
        id: 13, name: 'ข้าวคลุกกะปิ', emoji: '🍚', carbonKg: 1.2,
        type: 'อาหารจานเดียว', level: 'medium',
        description: 'ข้าวคลุกกะปิกับเครื่องเคียงหลากหลาย กุ้งแห้ง หมูหวาน',
        alternative: 'ลองเปลี่ยนเป็น ข้าวคลุกกะปิผัก (-0.7 kg CO₂)'
    },
    // High Carbon (> 3.0 kg CO₂)
    {
        id: 14, name: 'สเต็กเนื้อวัว', emoji: '🥩', carbonKg: 6.5,
        type: 'อาหารตะวันตก', level: 'high',
        description: 'สเต็กเนื้อวัว อุตสาหกรรมเนื้อวัวปล่อย CO₂ มากที่สุดในอาหารทั้งหมด',
        alternative: 'ลองเปลี่ยนเป็น สเต็กไก่ (-4.5 kg CO₂) หรือ สเต็กเห็ด (-6.0 kg CO₂)'
    },
    {
        id: 15, name: 'แฮมเบอร์เกอร์เนื้อ', emoji: '🍔', carbonKg: 5.0,
        type: 'ฟาสต์ฟู้ด', level: 'high',
        description: 'เบอร์เกอร์เนื้อวัว รวมขั้นตอนการผลิตปล่อย CO₂ สูงมาก',
        alternative: 'ลองเปลี่ยนเป็น เบอร์เกอร์ไก่ (-3.0 kg CO₂) หรือ เบอร์เกอร์ถั่ว (-4.5 kg CO₂)'
    },
    {
        id: 16, name: 'หมูกระทะ', emoji: '🥓', carbonKg: 4.5,
        type: 'ปิ้งย่าง', level: 'high',
        description: 'บุฟเฟ่ต์หมูกระทะ ใช้เนื้อสัตว์มาก + พลังงานจากเตาย่าง',
        alternative: 'ลองเปลี่ยนเป็น ชาบูผัก (-3.5 kg CO₂)'
    },
    {
        id: 17, name: 'พิซซ่าเนื้อ', emoji: '🍕', carbonKg: 3.8,
        type: 'ฟาสต์ฟู้ด', level: 'high',
        description: 'พิซซ่าหน้าเนื้อสัตว์รวม ชีส + เนื้อ = คาร์บอนสูง',
        alternative: 'ลองเปลี่ยนเป็น พิซซ่าผัก (-2.8 kg CO₂)'
    },
    {
        id: 18, name: 'ข้าวหน้าเนื้อวัว', emoji: '🍖', carbonKg: 5.5,
        type: 'อาหารจานเดียว', level: 'high',
        description: 'ข้าวหน้าเนื้อวัวสไตล์ญี่ปุ่น เนื้อวัวนำเข้ามี food miles สูง',
        alternative: 'ลองเปลี่ยนเป็น ข้าวหน้าไก่ (-3.5 kg CO₂)'
    },
    {
        id: 19, name: 'ยำเนื้อย่าง', emoji: '🥩', carbonKg: 4.0,
        type: 'ยำ/สลัด', level: 'high',
        description: 'ยำเนื้อย่าง เนื้อวัวย่างกับสมุนไพรไทย',
        alternative: 'ลองเปลี่ยนเป็น ยำวุ้นเส้น (-3.7 kg CO₂)'
    },
    {
        id: 20, name: 'บุฟเฟ่ต์ซีฟู้ด', emoji: '🦀', carbonKg: 3.5,
        type: 'อาหารทะเล', level: 'high',
        description: 'บุฟเฟ่ต์อาหารทะเล ปริมาณมาก + วิธีจับปลาบางอย่างทำลายระบบนิเวศ',
        alternative: 'ลองเลือก เมนูปลาท้องถิ่น (-2.5 kg CO₂)'
    }
];

const MAX_CARBON = 7.0; // For meter bar calculation

let currentLevel = 'all';

function initEcoFood() {
    renderFoodGrid();
    renderSummary();
    setupSearch();
    setupTabs();
}

function renderSummary() {
    const lowCount = foodDatabase.filter(f => f.level === 'low').length;
    const avgC = (foodDatabase.reduce((s, f) => s + f.carbonKg, 0) / foodDatabase.length).toFixed(1);
    const maxSave = Math.max(...foodDatabase.filter(f => f.alternative).map(f => {
        const match = f.alternative?.match(/(-[\d.]+)/);
        return match ? Math.abs(parseFloat(match[1])) : 0;
    }));

    const el1 = document.getElementById('lowCarbonCount');
    const el2 = document.getElementById('avgCarbon');
    const el3 = document.getElementById('saveTip');
    if (el1) el1.textContent = lowCount;
    if (el2) el2.textContent = avgC;
    if (el3) el3.textContent = maxSave > 0 ? `-${maxSave} kg` : '—';
}

function renderFoodGrid() {
    const container = document.getElementById('foodGrid');
    if (!container) return;

    const search = (document.getElementById('foodSearch')?.value || '').toLowerCase();
    let foods = [...foodDatabase];

    // Filter by level
    if (currentLevel !== 'all') {
        foods = foods.filter(f => f.level === currentLevel);
    }

    // Filter by search
    if (search.length > 0) {
        foods = foods.filter(f =>
            f.name.toLowerCase().includes(search) ||
            f.type.toLowerCase().includes(search) ||
            f.description.toLowerCase().includes(search)
        );
    }

    // Sort: low carbon first
    foods.sort((a, b) => a.carbonKg - b.carbonKg);

    if (foods.length === 0) {
        container.innerHTML = `
            <div class="food-empty">
                <span>🔍</span>
                <p>ไม่พบเมนูที่ค้นหา</p>
            </div>
        `;
        return;
    }

    const loggedMeals = JSON.parse(localStorage.getItem('ecoFoodLog') || '[]');

    container.innerHTML = foods.map((food, index) => {
        const pct = Math.min((food.carbonKg / MAX_CARBON) * 100, 100);
        const isLogged = loggedMeals.includes(food.id);

        return `
        <div class="food-card animate-fade-in-up" style="animation-duration: 0.4s; animation-delay: ${index * 0.05}s;">
            <div class="food-card-header">
                <div class="food-name-area">
                    <div class="food-emoji">${food.emoji}</div>
                    <div>
                        <div class="food-name">${food.name}</div>
                        <div class="food-type">${food.type}</div>
                    </div>
                </div>
                <span class="carbon-badge ${food.level}">
                    ${food.level === 'low' ? '🌿 ต่ำ' : food.level === 'medium' ? '⚠️ กลาง' : '🔴 สูง'}
                </span>
            </div>

            <p style="font-size:var(--text-sm);color:var(--color-text-secondary);margin-bottom:var(--space-2);line-height:1.5;">
                ${food.description}
            </p>

            <div class="food-carbon-meter">
                <div class="carbon-meter-bar">
                    <div class="carbon-meter-fill ${food.level}" style="width:${pct}%"></div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span class="carbon-value">${food.carbonKg} kg CO₂</span>
                    <span class="carbon-comparison">/ 1 จาน</span>
                </div>
            </div>

            ${food.alternative ? `
                <div class="food-alternative">
                    💡 <strong>ทางเลือก:</strong> ${food.alternative}
                </div>
            ` : ''}

            <button class="food-log-btn ${isLogged ? 'logged' : ''}" onclick="logMeal(${food.id}, this)">
                ${isLogged ? '✅ บันทึกแล้ว' : '📝 บันทึกว่ากินวันนี้'}
            </button>
        </div>
        `;
    }).join('');
}

function logMeal(foodId, btn) {
    const food = foodDatabase.find(f => f.id === foodId);
    if (!food) return;

    const loggedMeals = JSON.parse(localStorage.getItem('ecoFoodLog') || '[]');
    if (!loggedMeals.includes(foodId)) {
        loggedMeals.push(foodId);
        localStorage.setItem('ecoFoodLog', JSON.stringify(loggedMeals));
    }

    // Award XP
    if (typeof GamificationSystem !== 'undefined') {
        const xp = food.level === 'low' ? 15 : food.level === 'medium' ? 5 : 0;
        if (xp > 0) GamificationSystem.addXP(xp, 'food_log');
    }

    // Update button
    btn.textContent = '✅ บันทึกแล้ว';
    btn.classList.add('logged');

    if (typeof showToast === 'function') {
        const msg = food.level === 'low'
            ? `🌿 บันทึก "${food.name}" แล้ว! +15 XP (เมนูคาร์บอนต่ำ!)`
            : food.level === 'medium'
                ? `📝 บันทึก "${food.name}" แล้ว! +5 XP`
                : `📝 บันทึก "${food.name}" แล้ว — ลองเลือกเมนูคาร์บอนต่ำครั้งหน้านะ!`;
        showToast(msg, food.level === 'low' ? 'success' : 'info');
    }
}

function setupSearch() {
    const input = document.getElementById('foodSearch');
    if (!input) return;

    let debounce;
    input.addEventListener('input', () => {
        clearTimeout(debounce);
        debounce = setTimeout(() => renderFoodGrid(), 200);
    });
}

function setupTabs() {
    document.querySelectorAll('.food-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.food-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentLevel = tab.dataset.level;
            renderFoodGrid();
        });
    });
}
