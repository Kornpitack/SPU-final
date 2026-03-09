/* ============================================
   FreshEcoCleanFuture — Receipt Scan Logic
   OCR + Carbon Footprint Calculation
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initReceiptScan();
});

/* ── Product Carbon Database ── */
const carbonDatabase = {
    // Food items (kg CO₂ per unit/kg)
    'ข้าว': { carbon: 1.2, unit: 'kg', icon: '🍚', alt: { name: 'ข้าวกล้อง', carbon: 0.9, icon: '🌾' } },
    'เนื้อวัว': { carbon: 27.0, unit: 'kg', icon: '🥩', alt: { name: 'เต้าหู้', carbon: 2.0, icon: '🧈' } },
    'เนื้อหมู': { carbon: 12.0, unit: 'kg', icon: '🥓', alt: { name: 'ไก่', carbon: 6.9, icon: '🍗' } },
    'ไก่': { carbon: 6.9, unit: 'kg', icon: '🍗', alt: { name: 'ถั่วเลนทิล', carbon: 0.9, icon: '🫘' } },
    'ปลา': { carbon: 6.1, unit: 'kg', icon: '🐟', alt: { name: 'ปลาท้องถิ่น', carbon: 3.0, icon: '🎣' } },
    'กุ้ง': { carbon: 12.0, unit: 'kg', icon: '🦐', alt: { name: 'ปลา', carbon: 6.1, icon: '🐟' } },
    'นม': { carbon: 3.2, unit: 'ลิตร', icon: '🥛', alt: { name: 'นมถั่วเหลือง', carbon: 1.0, icon: '🫘' } },
    'ชีส': { carbon: 13.5, unit: 'kg', icon: '🧀', alt: { name: 'ถั่วบด', carbon: 2.5, icon: '🥜' } },
    'ไข่': { carbon: 4.8, unit: 'kg', icon: '🥚', alt: { name: 'เต้าหู้ไข่', carbon: 2.0, icon: '🥘' } },
    'ผัก': { carbon: 0.4, unit: 'kg', icon: '🥬', alt: null },
    'ผลไม้': { carbon: 0.7, unit: 'kg', icon: '🍎', alt: { name: 'ผลไม้ท้องถิ่น', carbon: 0.3, icon: '🥭' } },
    'น้ำอัดลม': { carbon: 0.4, unit: 'ขวด', icon: '🥤', alt: { name: 'น้ำเปล่า', carbon: 0.1, icon: '💧' } },
    'กาแฟ': { carbon: 0.3, unit: 'แก้ว', icon: '☕', alt: { name: 'ชาสมุนไพร', carbon: 0.05, icon: '🍵' } },
    'ขนมปัง': { carbon: 0.8, unit: 'ถุง', icon: '🍞', alt: null },
    'บะหมี่': { carbon: 0.5, unit: 'ห่อ', icon: '🍜', alt: null },
    'น้ำมัน': { carbon: 3.0, unit: 'ขวด', icon: '🫒', alt: null },
    'เบียร์': { carbon: 0.8, unit: 'ขวด', icon: '🍺', alt: { name: 'น้ำผลไม้', carbon: 0.3, icon: '🧃' } },
    'ขนม': { carbon: 1.5, unit: 'ถุง', icon: '🍪', alt: { name: 'ผลไม้อบแห้ง', carbon: 0.5, icon: '🍇' } },
    'ทูน่า': { carbon: 6.1, unit: 'กระป๋อง', icon: '🐟', alt: { name: 'ถั่วกระป๋อง', carbon: 1.0, icon: '🫘' } },
    'เครื่องดื่ม': { carbon: 0.5, unit: 'ขวด', icon: '🧃', alt: { name: 'น้ำเปล่า', carbon: 0.1, icon: '💧' } },
};

function initReceiptScan() {
    const uploadZone = document.getElementById('uploadZone');
    const fileInput = document.getElementById('fileInput');

    if (!uploadZone || !fileInput) return;

    // Click to upload
    uploadZone.addEventListener('click', () => fileInput.click());

    // File selected
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    // Drag and drop
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('dragging');
    });

    uploadZone.addEventListener('dragleave', () => {
        uploadZone.classList.remove('dragging');
    });

    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('dragging');
        if (e.dataTransfer.files.length > 0) {
            handleFile(e.dataTransfer.files[0]);
        }
    });
}

function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        showToast('กรุณาอัปโหลดรูปภาพ', 'error');
        return;
    }

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
        const preview = document.getElementById('uploadPreview');
        if (preview) {
            preview.style.display = 'block';
            preview.innerHTML = `<img src="${e.target.result}" alt="Receipt preview">`;
        }
    };
    reader.readAsDataURL(file);

    // Start scanning
    startScanning(file);
}

async function startScanning(file) {
    const scanOverlay = document.getElementById('scanOverlay');
    if (scanOverlay) {
        scanOverlay.classList.add('active');
    }

    showToast('📸 กำลังสแกนใบเสร็จ...', 'info');

    // Simulate OCR processing (in real app, use Tesseract.js)
    // To use real OCR, uncomment the Tesseract code below
    setTimeout(() => {
        // Simulated receipt items
        const items = simulateReceiptItems();
        displayResults(items);

        if (scanOverlay) scanOverlay.classList.remove('active');
        showToast('✅ สแกนเสร็จสิ้น!', 'success');

        // Award XP for scanning
        if (typeof GamificationSystem !== 'undefined') {
            GamificationSystem.addXP(25);
            GamificationSystem.unlockBadge('first_scan');
        }
    }, 3000);

    /* 
    // Real Tesseract.js OCR (uncomment to use):
    try {
      const { data: { text } } = await Tesseract.recognize(file, 'tha+eng', {
        logger: m => console.log(m)
      });
      const items = parseReceiptText(text);
      displayResults(items);
    } catch (err) {
      console.error('OCR Error:', err);
      showToast('❌ ไม่สามารถอ่านใบเสร็จได้', 'error');
    }
    */
}

function simulateReceiptItems() {
    // Simulate common receipt items
    const possibleItems = [
        { name: 'ข้าว', qty: 2 },
        { name: 'เนื้อหมู', qty: 0.5 },
        { name: 'ไก่', qty: 0.3 },
        { name: 'ผัก', qty: 0.8 },
        { name: 'ไข่', qty: 0.5 },
        { name: 'นม', qty: 1 },
        { name: 'น้ำอัดลม', qty: 2 },
        { name: 'ขนมปัง', qty: 1 },
        { name: 'กาแฟ', qty: 1 },
        { name: 'ผลไม้', qty: 1 }
    ];

    // Pick 4-7 random items
    const count = 4 + Math.floor(Math.random() * 4);
    const shuffled = possibleItems.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count).map(item => ({
        ...item,
        ...carbonDatabase[item.name],
        totalCarbon: (carbonDatabase[item.name].carbon * item.qty).toFixed(2)
    }));
}

function parseReceiptText(text) {
    // Basic parsing — match known product names
    const items = [];
    const keywords = Object.keys(carbonDatabase);

    keywords.forEach(keyword => {
        if (text.includes(keyword)) {
            const data = carbonDatabase[keyword];
            items.push({
                name: keyword,
                qty: 1,
                ...data,
                totalCarbon: data.carbon.toFixed(2)
            });
        }
    });

    return items.length > 0 ? items : simulateReceiptItems();
}

function displayResults(items) {
    const resultsSection = document.getElementById('resultsSection');
    if (resultsSection) resultsSection.classList.add('active');

    // Product list
    const productList = document.getElementById('productList');
    if (productList) {
        productList.innerHTML = items.map(item => `
      <div class="product-item">
        <span class="product-icon">${item.icon}</span>
        <div class="product-info">
          <span class="product-name">${item.name}</span>
          <span class="product-qty">${item.qty} ${item.unit}</span>
        </div>
        <span class="product-carbon">${item.totalCarbon} kg CO₂</span>
      </div>
    `).join('');
    }

    // Total carbon
    const totalCarbon = items.reduce((sum, item) => sum + parseFloat(item.totalCarbon), 0);
    const carbonTotal = document.getElementById('carbonTotal');
    if (carbonTotal) {
        animateNumber(carbonTotal, 0, totalCarbon, 1500);
    }

    // Alternatives
    const altContainer = document.getElementById('alternativesList');
    if (altContainer) {
        const alts = items.filter(item => carbonDatabase[item.name]?.alt).map(item => {
            const altData = carbonDatabase[item.name].alt;
            const saving = (parseFloat(item.totalCarbon) - altData.carbon * item.qty).toFixed(2);
            return { ...altData, original: item.name, saving, qty: item.qty };
        });

        altContainer.innerHTML = alts.map(alt => `
      <div class="alternative-card">
        <span class="alt-icon">${alt.icon}</span>
        <div class="alt-info">
          <span class="alt-name">เปลี่ยนจาก ${alt.original} → ${alt.name}</span>
          <span class="alt-save">ลดคาร์บอนได้ ${alt.saving} kg CO₂</span>
        </div>
        <span class="alt-reduce">-${alt.saving} kg</span>
      </div>
    `).join('');
    }

    // Save receipt data
    const user = getCurrentUser();
    if (user && typeof saveReceipt === 'function') {
        saveReceipt(user.uid, {
            items: items.map(i => ({ name: i.name, qty: i.qty, carbon: i.totalCarbon })),
            totalCarbon,
            date: new Date().toISOString()
        });
    }
}

function animateNumber(el, start, end, duration) {
    const range = end - start;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease out
        const current = start + range * eased;
        el.textContent = current.toFixed(2);

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// Demo scan with preset data
function demoScan() {
    const scanOverlay = document.getElementById('scanOverlay');
    if (scanOverlay) scanOverlay.classList.add('active');

    showToast('🎮 โหมดสาธิต — กำลังสแกน...', 'info');

    setTimeout(() => {
        const items = simulateReceiptItems();
        displayResults(items);
        if (scanOverlay) scanOverlay.classList.remove('active');
        showToast('✅ สแกนสาธิตเสร็จสิ้น!', 'success');

        if (typeof GamificationSystem !== 'undefined') {
            GamificationSystem.addXP(25);
            GamificationSystem.unlockBadge('first_scan');
        }
    }, 2000);
}
