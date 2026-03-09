/* ============================================
   FreshEcoCleanFuture — Auth Logic
   Sign-up, Login, Profile Setup
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initAuthPage();
});

function initAuthPage() {
    // Check if already logged in
    const user = getCurrentUser();
    if (user) {
        const userData = JSON.parse(localStorage.getItem('ecoUserData') || '{}');
        if (userData.profileComplete) {
            window.location.href = 'dashboard.html';
            return;
        }
    }

    setupAuthTabs();
    setupAuthForms();
    createLeafParticles();
}

/* ── Tab Switching ── */
function setupAuthTabs() {
    const tabs = document.querySelectorAll('.auth-tab');
    const forms = document.querySelectorAll('.auth-form-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            forms.forEach(f => f.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(tab.dataset.target)?.classList.add('active');
        });
    });
}

/* ── Form Handlers ── */
function setupAuthForms() {
    // Sign Up Form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('signupName').value.trim();
            const email = document.getElementById('signupEmail').value.trim();
            const password = document.getElementById('signupPassword').value;

            if (!name || !email || !password) {
                showToast('กรุณากรอกข้อมูลให้ครบ', 'error');
                return;
            }

            if (password.length < 6) {
                showToast('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร', 'error');
                return;
            }

            const btn = signupForm.querySelector('button[type="submit"]');
            btn.textContent = '⏳ กำลังสร้างบัญชี...';
            btn.disabled = true;

            const result = await signUpWithEmail(email, password);
            if (result.success) {
                // Save initial user data
                const userData = {
                    name,
                    email,
                    level: 1,
                    xp: 0,
                    coins: 100,
                    avatar: '🧑‍🌾',
                    joinDate: new Date().toISOString(),
                    profileComplete: false,
                    badges: ['first_login']
                };

                localStorage.setItem('ecoUser', JSON.stringify({ uid: result.user.uid, email }));
                localStorage.setItem('ecoUserData', JSON.stringify(userData));

                if (typeof saveUserProfile === 'function') {
                    await saveUserProfile(result.user.uid, userData);
                }

                showToast('🎉 สร้างบัญชีสำเร็จ!', 'success');
                showProfileSetup();
            } else {
                showToast(result.error || 'เกิดข้อผิดพลาด', 'error');
                btn.textContent = '🚀 เริ่มผจญภัย!';
                btn.disabled = false;
            }
        });
    }

    // Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;

            if (!email || !password) {
                showToast('กรุณากรอกอีเมลและรหัสผ่าน', 'error');
                return;
            }

            const btn = loginForm.querySelector('button[type="submit"]');
            btn.textContent = '⏳ กำลังเข้าสู่ระบบ...';
            btn.disabled = true;

            const result = await loginWithEmail(email, password);
            if (result.success) {
                localStorage.setItem('ecoUser', JSON.stringify({ uid: result.user.uid, email }));
                showToast('✅ เข้าสู่ระบบสำเร็จ!', 'success');
                setTimeout(() => window.location.href = 'dashboard.html', 1000);
            } else {
                showToast(result.error || 'อีเมลหรือรหัสผ่านไม่ถูกต้อง', 'error');
                btn.textContent = '🔑 เข้าสู่ระบบ';
                btn.disabled = false;
            }
        });
    }
}

/* ── Profile Setup Wizard ── */
let currentWizardStep = 1;
const maxWizardSteps = 3;

function showProfileSetup() {
    document.getElementById('authSection').style.display = 'none';
    document.getElementById('setupSection').classList.add('active');
    updateWizardUI();
}

function nextWizardStep() {
    if (currentWizardStep < maxWizardSteps) {
        // Save current step data
        saveWizardStepData(currentWizardStep);
        currentWizardStep++;
        updateWizardUI();
    }
}

function prevWizardStep() {
    if (currentWizardStep > 1) {
        currentWizardStep--;
        updateWizardUI();
    }
}

function updateWizardUI() {
    // Update step indicators
    document.querySelectorAll('.wizard-step').forEach((step, idx) => {
        step.classList.remove('active', 'done');
        if (idx + 1 === currentWizardStep) step.classList.add('active');
        if (idx + 1 < currentWizardStep) step.classList.add('done');
    });

    // Show current step content
    document.querySelectorAll('.wizard-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`wizardStep${currentWizardStep}`)?.classList.add('active');
}

function saveWizardStepData(step) {
    const userData = JSON.parse(localStorage.getItem('ecoUserData') || '{}');

    if (step === 1) {
        // Travel preferences
        const selected = document.querySelector('.lifestyle-option.selected[data-category="travel"]');
        userData.travelMode = selected?.dataset.value || 'car';
    } else if (step === 2) {
        // Electricity usage
        const selected = document.querySelector('.lifestyle-option.selected[data-category="electricity"]');
        userData.electricityUsage = selected?.dataset.value || 'medium';
    }

    localStorage.setItem('ecoUserData', JSON.stringify(userData));
}

function completeSetup() {
    saveWizardStepData(currentWizardStep);

    const userData = JSON.parse(localStorage.getItem('ecoUserData') || '{}');

    // Save avatar
    const avatarEl = document.getElementById('avatarPreview');
    if (avatarEl) {
        userData.avatar = avatarEl.textContent.trim();
    }

    userData.profileComplete = true;
    localStorage.setItem('ecoUserData', JSON.stringify(userData));

    const user = getCurrentUser();
    if (user && typeof saveUserProfile === 'function') {
        saveUserProfile(user.uid, userData);
    }

    showToast('🎮 พร้อมผจญภัย! ไปกันเลย!', 'success');

    if (typeof GamificationSystem !== 'undefined') {
        GamificationSystem.addXP(50);
    }

    setTimeout(() => window.location.href = 'dashboard.html', 1500);
}

/* ── Lifestyle Option Selection ── */
function selectLifestyle(element) {
    const category = element.dataset.category;
    document.querySelectorAll(`.lifestyle-option[data-category="${category}"]`).forEach(opt => {
        opt.classList.remove('selected');
    });
    element.classList.add('selected');
}

/* ── Leaf Particles ── */
function createLeafParticles() {
    const container = document.querySelector('.leaf-particles');
    if (!container) return;

    const leaves = ['🍃', '🌿', '☘️', '🌱', '💚', '🍀'];
    for (let i = 0; i < 15; i++) {
        const leaf = document.createElement('span');
        leaf.className = 'leaf';
        leaf.textContent = leaves[Math.floor(Math.random() * leaves.length)];
        leaf.style.left = `${Math.random() * 100}%`;
        leaf.style.animationDuration = `${8 + Math.random() * 12}s`;
        leaf.style.animationDelay = `${Math.random() * 10}s`;
        leaf.style.fontSize = `${1 + Math.random() * 1.5}rem`;
        container.appendChild(leaf);
    }
}
