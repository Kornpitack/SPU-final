/* ============================================
   FreshEcoCleanFuture — Emergency Contacts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initContacts();
});

/* ── Contact Data ── */
const contactData = [
    // Fire
    {
        name: 'สถานีดับเพลิง (สายด่วน)',
        icon: '🚒',
        category: 'fire',
        categoryLabel: '🔥 ไฟไหม้',
        phone: '199',
        description: 'แจ้งเหตุเพลิงไหม้ทุกประเภท ตลอด 24 ชั่วโมง สามารถโทรได้ฟรีจากทุกเครือข่าย'
    },
    {
        name: 'ป้องกันและบรรเทาสาธารณภัย (ปภ.)',
        icon: '🛡️',
        category: 'fire',
        categoryLabel: '🔥 ไฟไหม้',
        phone: '1784',
        description: 'กรมป้องกันและบรรเทาสาธารณภัย แจ้งเหตุภัยพิบัติ น้ำท่วม ไฟไหม้ แผ่นดินไหว'
    },
    // Water
    {
        name: 'กรมชลประทาน (สายด่วนน้ำ)',
        icon: '💧',
        category: 'water',
        categoryLabel: '💧 น้ำ/คลอง',
        phone: '1460',
        description: 'แจ้งปัญหาน้ำท่วม น้ำแล้ง ระบบชลประทาน และสถานการณ์น้ำทั่วประเทศ'
    },
    {
        name: 'การประปานครหลวง',
        icon: '🚰',
        category: 'water',
        categoryLabel: '💧 น้ำ/คลอง',
        phone: '1125',
        description: 'แจ้งท่อประปาแตก น้ำไม่ไหล คุณภาพน้ำประปา พื้นที่ กทม. นนทบุรี สมุทรปราการ'
    },
    {
        name: 'สำนักระบายน้ำ กทม.',
        icon: '🌊',
        category: 'water',
        categoryLabel: '💧 น้ำ/คลอง',
        phone: '02-246-0259',
        description: 'แจ้งปัญหาน้ำท่วมขัง คลองอุดตัน ระบบระบายน้ำในกรุงเทพมหานคร'
    },
    // Air
    {
        name: 'กรมควบคุมมลพิษ',
        icon: '🌫️',
        category: 'air',
        categoryLabel: '🌫️ อากาศ',
        phone: '1650',
        description: 'แจ้งปัญหามลพิษทางอากาศ ค่าฝุ่น PM2.5 กลิ่นเหม็น ควันพิษ มลพิษจากโรงงาน'
    },
    {
        name: 'กรมโรงงานอุตสาหกรรม',
        icon: '🏭',
        category: 'air',
        categoryLabel: '🌫️ อากาศ',
        phone: '1564',
        description: 'แจ้งเหตุมลพิษจากโรงงาน ควันเสีย น้ำเสีย กลิ่นเหม็นจากอุตสาหกรรม'
    },
    // Trash
    {
        name: 'ศูนย์บริการ กทม. (Traffy Fondue)',
        icon: '🗑️',
        category: 'trash',
        categoryLabel: '🗑️ ขยะ',
        phone: '1555',
        description: 'แจ้งปัญหาขยะล้น ถังขยะเสียหาย ขยะตกค้าง ทำความสะอาดพื้นที่สาธารณะ กทม.'
    },
    {
        name: 'สำนักงานเขต (สำนักสิ่งแวดล้อม)',
        icon: '🏢',
        category: 'trash',
        categoryLabel: '🗑️ ขยะ',
        phone: '02-203-2345',
        description: 'แจ้งปัญหาขยะ สิ่งปฏิกูล การจัดเก็บขยะในพื้นที่ ติดต่อสำนักงานเขตใกล้บ้าน'
    },
    // Health
    {
        name: 'ศูนย์เอราวัณ (สายด่วนการแพทย์)',
        icon: '🚑',
        category: 'health',
        categoryLabel: '🏥 สุขภาพ',
        phone: '1669',
        description: 'แจ้งเหตุฉุกเฉินทางการแพทย์ อุบัติเหตุ เจ็บป่วยฉุกเฉิน ขอรถพยาบาล ตลอด 24 ชม.'
    },
    {
        name: 'สายด่วนสุขภาพจิต',
        icon: '💚',
        category: 'health',
        categoryLabel: '🏥 สุขภาพ',
        phone: '1323',
        description: 'ให้คำปรึกษาด้านสุขภาพจิต ความเครียม ภาวะซึมเศร้า ตลอด 24 ชั่วโมง ไม่เสียค่าใช้จ่าย'
    },
    {
        name: 'กรมอนามัย',
        icon: '🏥',
        category: 'health',
        categoryLabel: '🏥 สุขภาพ',
        phone: '1478',
        description: 'สอบถามข้อมูลสุขภาพ โรคระบาด อนามัยชุมชน คุณภาพน้ำดื่ม อาหารปลอดภัย'
    },
    // Nature
    {
        name: 'กรมอุทยานแห่งชาติ สัตว์ป่า และพันธุ์พืช',
        icon: '🌿',
        category: 'nature',
        categoryLabel: '🌳 ธรรมชาติ',
        phone: '1362',
        description: 'แจ้งเหตุลักลอบตัดไม้ ล่าสัตว์ป่า บุกรุกพื้นที่ป่า ทำลายทรัพยากรธรรมชาติ'
    },
    {
        name: 'กรมทรัพยากรทางทะเลและชายฝั่ง',
        icon: '🐚',
        category: 'nature',
        categoryLabel: '🌳 ธรรมชาติ',
        phone: '1362',
        secondaryPhone: '02-141-1299',
        description: 'แจ้งเหตุทำลายป่าชายเลน ทรัพยากรทางทะเล สัตว์ทะเลเกยตื้น มลพิษทางทะเล'
    },
    // General
    {
        name: 'ตำรวจ (สายด่วน)',
        icon: '🚔',
        category: 'general',
        categoryLabel: '📋 ทั่วไป',
        phone: '191',
        description: 'แจ้งเหตุอาชญากรรม เหตุฉุกเฉินทั่วไป ปัญหาความปลอดภัย ตลอด 24 ชั่วโมง'
    },
    {
        name: 'ศูนย์ดำรงธรรม (ร้องเรียนทั่วไป)',
        icon: '⚖️',
        category: 'general',
        categoryLabel: '📋 ทั่วไป',
        phone: '1567',
        description: 'รับเรื่องร้องเรียนทุกประเภท ปัญหาที่ดิน สิ่งแวดล้อม การบริการสาธารณะ ความไม่เป็นธรรม'
    },
    {
        name: 'สายด่วนรัฐบาล',
        icon: '🏛️',
        category: 'general',
        categoryLabel: '📋 ทั่วไป',
        phone: '1111',
        description: 'สอบถามข้อมูลหน่วยงานราชการ ร้องเรียนบริการสาธารณะ แนะนำติชมหน่วยงานรัฐ'
    },
];

let currentCategory = 'all';

function initContacts() {
    renderContacts();
    setupSearch();
    setupCategoryFilter();
}

function renderContacts() {
    const container = document.getElementById('contactsGrid');
    if (!container) return;

    const search = (document.getElementById('contactSearch')?.value || '').toLowerCase();
    let contacts = contactData;

    // Filter by category
    if (currentCategory !== 'all') {
        contacts = contacts.filter(c => c.category === currentCategory);
    }

    // Filter by search
    if (search.length > 0) {
        contacts = contacts.filter(c =>
            c.name.toLowerCase().includes(search) ||
            c.description.toLowerCase().includes(search) ||
            c.phone.includes(search) ||
            c.categoryLabel.toLowerCase().includes(search)
        );
    }

    if (contacts.length === 0) {
        container.innerHTML = `
            <div class="contacts-empty" style="grid-column:1/-1;">
                <span>🔍</span>
                <p>ไม่พบหน่วยงานที่ค้นหา</p>
            </div>
        `;
        return;
    }

    container.innerHTML = contacts.map((c, index) => `
        <div class="contact-card animate-fade-in-up" data-category="${c.category}" style="animation-duration: 0.4s; animation-delay: ${index * 0.05}s;">
            <div class="contact-header">
                <div class="contact-icon">${c.icon}</div>
                <div>
                    <div class="contact-name">${c.name}</div>
                    <div class="contact-category-tag">${c.categoryLabel}</div>
                </div>
            </div>
            <p class="contact-desc">${c.description}</p>
            <div class="contact-actions">
                <a href="tel:${c.phone}" class="contact-phone-btn">
                    📞 ${c.phone}
                </a>
                ${c.secondaryPhone ? `
                    <a href="tel:${c.secondaryPhone}" class="contact-phone-btn secondary">
                        📱 ${c.secondaryPhone}
                    </a>
                ` : ''}
            </div>
        </div>
    `).join('');
}

function setupSearch() {
    const input = document.getElementById('contactSearch');
    if (!input) return;

    let debounce;
    input.addEventListener('input', () => {
        clearTimeout(debounce);
        debounce = setTimeout(() => renderContacts(), 200);
    });
}

function setupCategoryFilter() {
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.cat;
            renderContacts();
        });
    });
}
