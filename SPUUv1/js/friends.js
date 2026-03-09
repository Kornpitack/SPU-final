/* ============================================
   FreshEcoCleanFuture — Friends System
   Search, Add, Remove, Leaderboard
   ============================================ */

const FriendSystem = {
    /* ── Demo Users (Offline Mode) ── */
    demoUsers: [
        { uid: 'demo_1', name: 'GreenWarrior', email: 'green@demo.com', avatar: '🧝', level: 12, totalXP: 4200, totalCarbonSaved: 85.3, streak: 14 },
        { uid: 'demo_2', name: 'EcoNinja', email: 'eco@demo.com', avatar: '🥷', level: 8, totalXP: 2100, totalCarbonSaved: 45.7, streak: 5 },
        { uid: 'demo_3', name: 'PlanetSaver', email: 'planet@demo.com', avatar: '🦸', level: 20, totalXP: 8900, totalCarbonSaved: 210.4, streak: 30 },
        { uid: 'demo_4', name: 'TreeHugger', email: 'tree@demo.com', avatar: '🧑‍🌾', level: 5, totalXP: 900, totalCarbonSaved: 22.1, streak: 3 },
        { uid: 'demo_5', name: 'CarbonZero', email: 'zero@demo.com', avatar: '🧙', level: 15, totalXP: 5600, totalCarbonSaved: 132.8, streak: 21 },
        { uid: 'demo_6', name: 'SolarKid', email: 'solar@demo.com', avatar: '👩‍🚀', level: 3, totalXP: 450, totalCarbonSaved: 10.5, streak: 2 },
        { uid: 'demo_7', name: 'WindRider', email: 'wind@demo.com', avatar: '🧑‍✈️', level: 18, totalXP: 7200, totalCarbonSaved: 178.9, streak: 25 },
        { uid: 'demo_8', name: 'OceanGuard', email: 'ocean@demo.com', avatar: '🧜', level: 10, totalXP: 3100, totalCarbonSaved: 67.2, streak: 9 },
    ],

    /* ── Search Users ── */
    searchUsers(query) {
        if (!query || query.trim().length < 2) return [];
        const q = query.toLowerCase().trim();
        const currentUser = getCurrentUser();
        const userData = JSON.parse(localStorage.getItem('ecoUserData') || '{}');
        const friends = userData.friends || [];

        return this.demoUsers.filter(u => {
            if (currentUser && u.uid === currentUser.uid) return false;
            if (friends.includes(u.uid)) return false;
            return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
        });
    },

    /* ── Send Friend Request ── */
    sendRequest(targetUid) {
        const data = JSON.parse(localStorage.getItem('ecoUserData') || '{}');
        if (!data.sentRequests) data.sentRequests = [];
        if (!data.friends) data.friends = [];

        if (data.friends.includes(targetUid)) {
            if (typeof showToast === 'function') showToast('เป็นเพื่อนกันอยู่แล้ว', 'info');
            return false;
        }
        if (data.sentRequests.includes(targetUid)) {
            if (typeof showToast === 'function') showToast('ส่งคำขอไปแล้ว', 'info');
            return false;
        }

        data.sentRequests.push(targetUid);
        // In offline mode, auto-accept
        data.friends.push(targetUid);
        data.sentRequests = data.sentRequests.filter(id => id !== targetUid);

        localStorage.setItem('ecoUserData', JSON.stringify(data));

        // Check social badges
        if (typeof GamificationSystem !== 'undefined') {
            if (data.friends.length >= 1) GamificationSystem.unlockBadge('social_1');
            if (data.friends.length >= 5) GamificationSystem.unlockBadge('social_5');
            GamificationSystem.addXP(15, 'social');
        }

        if (typeof showToast === 'function') showToast('✅ เพิ่มเพื่อนสำเร็จ!', 'success');
        return true;
    },

    /* ── Remove Friend ── */
    removeFriend(friendUid) {
        const data = JSON.parse(localStorage.getItem('ecoUserData') || '{}');
        if (!data.friends) data.friends = [];
        data.friends = data.friends.filter(id => id !== friendUid);
        localStorage.setItem('ecoUserData', JSON.stringify(data));
        if (typeof showToast === 'function') showToast('ลบเพื่อนแล้ว', 'info');
        return true;
    },

    /* ── Get Friends List with Data ── */
    getFriends() {
        const data = JSON.parse(localStorage.getItem('ecoUserData') || '{}');
        const friendIds = data.friends || [];
        return friendIds.map(id => this.demoUsers.find(u => u.uid === id)).filter(Boolean);
    },

    /* ── Get Leaderboard (Friends + Me) ── */
    getLeaderboard(sortBy = 'totalXP') {
        const friends = this.getFriends();
        const userData = JSON.parse(localStorage.getItem('ecoUserData') || '{}');
        const currentUser = getCurrentUser();

        const me = {
            uid: currentUser?.uid || 'me',
            name: userData.name || 'คุณ',
            avatar: userData.avatar || '🧑‍🌾',
            level: userData.level || 1,
            totalXP: userData.totalXP || 0,
            totalCarbonSaved: userData.totalCarbonSaved || 0,
            streak: userData.streak || 0,
            isMe: true
        };

        const all = [me, ...friends];
        all.sort((a, b) => (b[sortBy] || 0) - (a[sortBy] || 0));
        return all;
    }
};

/* ── Page Initialization ── */
document.addEventListener('DOMContentLoaded', () => {
    initFriendsPage();
});

function initFriendsPage() {
    setupSearch();
    renderFriendsList();
    renderLeaderboard();
    setupSortTabs();
}

/* ── Search ── */
function setupSearch() {
    const input = document.getElementById('friendSearchInput');
    const results = document.getElementById('searchResults');
    if (!input || !results) return;

    let debounce;
    input.addEventListener('input', () => {
        clearTimeout(debounce);
        debounce = setTimeout(() => {
            const query = input.value;
            if (query.length < 2) {
                results.innerHTML = '<div class="search-hint">พิมพ์อย่างน้อย 2 ตัวอักษรเพื่อค้นหา</div>';
                return;
            }
            const users = FriendSystem.searchUsers(query);
            if (users.length === 0) {
                results.innerHTML = '<div class="search-hint">ไม่พบผู้ใช้</div>';
                return;
            }
            results.innerHTML = users.map(u => `
                <div class="search-result-card">
                    <div class="result-avatar">${u.avatar}</div>
                    <div class="result-info">
                        <div class="result-name">${u.name}</div>
                        <div class="result-meta">LV.${u.level} · ${u.totalCarbonSaved.toFixed(1)} kg CO₂ ลดได้</div>
                    </div>
                    <button class="btn-add-friend" onclick="addFriendAction('${u.uid}')">
                        <span>➕</span> เพิ่มเพื่อน
                    </button>
                </div>
            `).join('');
        }, 300);
    });
}

function addFriendAction(uid) {
    FriendSystem.sendRequest(uid);
    renderFriendsList();
    renderLeaderboard();
    // Clear search
    const input = document.getElementById('friendSearchInput');
    const results = document.getElementById('searchResults');
    if (input) input.value = '';
    if (results) results.innerHTML = '<div class="search-hint">พิมพ์อย่างน้อย 2 ตัวอักษรเพื่อค้นหา</div>';
}

/* ── Friends List ── */
function renderFriendsList() {
    const container = document.getElementById('friendsList');
    if (!container) return;

    const friends = FriendSystem.getFriends();

    if (friends.length === 0) {
        container.innerHTML = `
            <div class="empty-friends">
                <div class="empty-icon">👥</div>
                <h3>ยังไม่มีเพื่อน</h3>
                <p>ค้นหาและเพิ่มเพื่อนเพื่อเปรียบเทียบผลงาน!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = friends.map(f => {
        const tier = GamificationSystem.getTier(f.level);
        return `
        <div class="friend-card">
            <div class="friend-avatar-wrap">
                <div class="friend-avatar">${f.avatar}</div>
                <div class="friend-tier-badge" style="background:${tier.color}">${tier.icon}</div>
            </div>
            <div class="friend-info">
                <div class="friend-name">${f.name}</div>
                <div class="friend-stats-row">
                    <span class="friend-stat">🏅 LV.${f.level}</span>
                    <span class="friend-stat">⭐ ${f.totalXP.toLocaleString()} XP</span>
                    <span class="friend-stat">🌍 ${f.totalCarbonSaved.toFixed(1)} kg</span>
                </div>
            </div>
            <button class="btn-remove-friend" onclick="removeFriendAction('${f.uid}')" title="ลบเพื่อน">
                ✕
            </button>
        </div>
        `;
    }).join('');

    // Update counter
    const counter = document.getElementById('friendCount');
    if (counter) counter.textContent = friends.length;
}

function removeFriendAction(uid) {
    if (!confirm('ต้องการลบเพื่อนคนนี้?')) return;
    FriendSystem.removeFriend(uid);
    renderFriendsList();
    renderLeaderboard();
}

/* ── Leaderboard ── */
let currentSort = 'totalXP';

function setupSortTabs() {
    document.querySelectorAll('.lb-sort-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.lb-sort-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentSort = tab.dataset.sort;
            renderLeaderboard();
        });
    });
}

function renderLeaderboard() {
    const container = document.getElementById('leaderboardList');
    if (!container) return;

    const leaderboard = FriendSystem.getLeaderboard(currentSort);

    if (leaderboard.length <= 1) {
        container.innerHTML = `
            <div class="empty-friends">
                <div class="empty-icon">🏆</div>
                <h3>เพิ่มเพื่อนเพื่อดู Leaderboard</h3>
            </div>
        `;
        return;
    }

    // Podium (Top 3)
    const top3 = leaderboard.slice(0, 3);
    const rest = leaderboard.slice(3);

    const sortLabel = { totalXP: 'XP', level: 'Level', totalCarbonSaved: 'CO₂ Saved' }[currentSort] || 'XP';

    let html = '<div class="podium">';
    const podiumOrder = top3.length >= 3 ? [1, 0, 2] : top3.length >= 2 ? [1, 0] : [0];

    podiumOrder.forEach(idx => {
        if (!top3[idx]) return;
        const u = top3[idx];
        const rank = idx + 1;
        const medals = ['🥇', '🥈', '🥉'];
        const heights = ['140px', '110px', '90px'];
        const tier = GamificationSystem.getTier(u.level);

        let displayValue;
        if (currentSort === 'totalCarbonSaved') {
            displayValue = `${(u[currentSort] || 0).toFixed(1)} kg`;
        } else {
            displayValue = (u[currentSort] || 0).toLocaleString();
        }

        html += `
            <div class="podium-item rank-${rank} ${u.isMe ? 'is-me' : ''}">
                <div class="podium-avatar">${u.avatar}</div>
                <div class="podium-medal">${medals[idx]}</div>
                <div class="podium-name">${u.isMe ? '⭐ ' + u.name : u.name}</div>
                <div class="podium-score">${displayValue} ${sortLabel}</div>
                <div class="podium-bar" style="height:${heights[idx]};background:${tier.color}20;border-color:${tier.color}">
                    <span class="podium-rank">#${rank}</span>
                </div>
            </div>
        `;
    });
    html += '</div>';

    // Remaining
    if (rest.length > 0) {
        html += '<div class="lb-rest">';
        rest.forEach((u, i) => {
            const rank = i + 4;
            let displayValue;
            if (currentSort === 'totalCarbonSaved') {
                displayValue = `${(u[currentSort] || 0).toFixed(1)} kg`;
            } else {
                displayValue = (u[currentSort] || 0).toLocaleString();
            }
            html += `
                <div class="lb-row ${u.isMe ? 'is-me' : ''}">
                    <span class="lb-rank">#${rank}</span>
                    <span class="lb-avatar">${u.avatar}</span>
                    <span class="lb-name">${u.isMe ? '⭐ ' + u.name : u.name}</span>
                    <span class="lb-score">${displayValue}</span>
                </div>
            `;
        });
        html += '</div>';
    }

    container.innerHTML = html;
}
