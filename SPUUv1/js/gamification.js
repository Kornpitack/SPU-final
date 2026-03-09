/* ============================================
   FreshEcoCleanFuture — Gamification System
   XP, Levels, Coins, Badges, Achievements, Tiers
   ============================================ */

const GamificationSystem = {
    /* ── Tier Definitions ── */
    tiers: [
        { id: 'bronze', name: 'Bronze', icon: '🥉', color: '#CD7F32', glow: '0 0 20px rgba(205,127,50,0.5)', minLevel: 1, maxLevel: 4 },
        { id: 'silver', name: 'Silver', icon: '🥈', color: '#C0C0C0', glow: '0 0 20px rgba(192,192,192,0.5)', minLevel: 5, maxLevel: 9 },
        { id: 'gold', name: 'Gold', icon: '🥇', color: '#FFD700', glow: '0 0 20px rgba(255,215,0,0.5)', minLevel: 10, maxLevel: 14 },
        { id: 'platinum', name: 'Platinum', icon: '💠', color: '#E5E4E2', glow: '0 0 20px rgba(229,228,226,0.6)', minLevel: 15, maxLevel: 19 },
        { id: 'diamond', name: 'Diamond', icon: '💎', color: '#48CAE4', glow: '0 0 20px rgba(72,202,228,0.6)', minLevel: 20, maxLevel: 24 },
        { id: 'legend', name: 'Legend', icon: '👑', color: '#E5383B', glow: '0 0 25px rgba(229,56,59,0.6)', minLevel: 25, maxLevel: 999 }
    ],

    /* ── Level Thresholds ── */
    getLevelXP(level) {
        return level * 100;
    },

    /* ── Get Tier from Level ── */
    getTier(level) {
        for (let i = this.tiers.length - 1; i >= 0; i--) {
            if (level >= this.tiers[i].minLevel) return this.tiers[i];
        }
        return this.tiers[0];
    },

    /* ── Get Next Tier ── */
    getNextTier(level) {
        const current = this.getTier(level);
        const idx = this.tiers.indexOf(current);
        return idx < this.tiers.length - 1 ? this.tiers[idx + 1] : null;
    },

    /* ── Tier Progress (0-100%) ── */
    getTierProgress(level) {
        const tier = this.getTier(level);
        const nextTier = this.getNextTier(level);
        if (!nextTier) return 100;
        const range = nextTier.minLevel - tier.minLevel;
        const progress = level - tier.minLevel;
        return Math.min((progress / range) * 100, 100);
    },

    /* ── Get Total XP (all-time) ── */
    getTotalXP() {
        const data = this.getUserData();
        return data.totalXP || 0;
    },

    /* ── Badges ── */
    badges: [
        { id: 'first_login', name: '🌱 ผู้เริ่มต้น', desc: 'เข้าใช้งานครั้งแรก', xp: 10 },
        { id: 'first_log', name: '📝 นักบันทึก', desc: 'บันทึกไลฟ์สไตล์ครั้งแรก', xp: 20 },
        { id: 'first_scan', name: '📸 นักสแกน', desc: 'สแกนใบเสร็จครั้งแรก', xp: 25 },
        { id: 'week_streak', name: '🔥 สายไฟ 7 วัน', desc: 'บันทึกติดต่อกัน 7 วัน', xp: 100 },
        { id: 'carbon_saver_100', name: '🌍 ผู้พิทักษ์โลก', desc: 'ลดคาร์บอนรวม 100 kg', xp: 200 },
        { id: 'carbon_saver_500', name: '🦸 ฮีโร่สิ่งแวดล้อม', desc: 'ลดคาร์บอนรวม 500 kg', xp: 500 },
        { id: 'quest_master_10', name: '⚔️ นักผจญภัย', desc: 'ทำภารกิจสำเร็จ 10 ครั้ง', xp: 150 },
        { id: 'quest_master_50', name: '👑 ราชานักรบ', desc: 'ทำภารกิจสำเร็จ 50 ครั้ง', xp: 500 },
        { id: 'eco_diet', name: '🥗 สายกรีน', desc: 'เลือกอาหารคาร์บอนต่ำ 7 วันติด', xp: 100 },
        { id: 'walker', name: '🚶 นักเดิน', desc: 'เลือกเดินเท้าหรือจักรยาน 7 วันติด', xp: 100 },
        { id: 'level_5', name: '⭐ เลเวล 5', desc: 'ถึงเลเวล 5', xp: 50 },
        { id: 'level_10', name: '💎 เลเวล 10', desc: 'ถึงเลเวล 10', xp: 100 },
        { id: 'level_25', name: '🏆 เลเวล 25', desc: 'ถึงเลเวล 25', xp: 250 },
        { id: 'social_1', name: '👥 สายสังคม', desc: 'เพิ่มเพื่อนคนแรก', xp: 30 },
        { id: 'social_5', name: '🤝 ทีมเวิร์ค', desc: 'มีเพื่อน 5 คน', xp: 100 },
    ],

    /* ── Get User Data ── */
    getUserData() {
        return JSON.parse(localStorage.getItem('ecoUserData') || JSON.stringify({
            level: 1,
            xp: 0,
            totalXP: 0,
            coins: 0,
            totalCarbonSaved: 0,
            streak: 0,
            questsCompleted: 0,
            badges: ['first_login'],
            friends: [],
            friendRequests: [],
            xpHistory: [],
            joinDate: new Date().toISOString()
        }));
    },

    saveUserData(data) {
        localStorage.setItem('ecoUserData', JSON.stringify(data));
    },

    /* ── XP History Log ── */
    addXPLog(amount, source) {
        const data = this.getUserData();
        if (!data.xpHistory) data.xpHistory = [];
        const today = new Date().toISOString().split('T')[0];

        // Find today's entry or create one
        let todayEntry = data.xpHistory.find(e => e.date === today);
        if (!todayEntry) {
            todayEntry = { date: today, total: 0, sources: {} };
            data.xpHistory.push(todayEntry);
        }
        todayEntry.total += amount;
        todayEntry.sources[source] = (todayEntry.sources[source] || 0) + amount;

        // Keep only last 30 days
        if (data.xpHistory.length > 30) {
            data.xpHistory = data.xpHistory.slice(-30);
        }

        this.saveUserData(data);
    },

    getXPHistory(days = 7) {
        const data = this.getUserData();
        const history = data.xpHistory || [];
        const result = [];

        for (let i = days - 1; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];
            const entry = history.find(e => e.date === dateStr);
            result.push({
                date: dateStr,
                dayName: ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'][d.getDay()],
                total: entry ? entry.total : 0,
                sources: entry ? entry.sources : {}
            });
        }
        return result;
    },

    /* ── Add XP ── */
    addXP(amount, source = 'general') {
        const data = this.getUserData();
        data.xp += amount;
        data.totalXP = (data.totalXP || 0) + amount;

        let leveled = false;
        while (data.xp >= this.getLevelXP(data.level)) {
            data.xp -= this.getLevelXP(data.level);
            data.level++;
            data.coins += 50;
            leveled = true;
        }

        this.saveUserData(data);
        this.addXPLog(amount, source);
        this.checkLevelBadges(data);

        if (typeof updateHeaderStats === 'function') {
            updateHeaderStats();
        }

        return { leveled, newLevel: data.level, xp: data.xp };
    },

    /* ── Add Coins ── */
    addCoins(amount) {
        const data = this.getUserData();
        data.coins += amount;
        this.saveUserData(data);
        if (typeof updateHeaderStats === 'function') {
            updateHeaderStats();
        }
    },

    /* ── Badge System ── */
    unlockBadge(badgeId) {
        const data = this.getUserData();
        if (!data.badges) data.badges = [];
        if (data.badges.includes(badgeId)) return false;

        data.badges.push(badgeId);
        const badge = this.badges.find(b => b.id === badgeId);
        if (badge) {
            data.xp += badge.xp;
            data.totalXP = (data.totalXP || 0) + badge.xp;
            while (data.xp >= this.getLevelXP(data.level)) {
                data.xp -= this.getLevelXP(data.level);
                data.level++;
                data.coins += 50;
            }
        }
        this.saveUserData(data);

        if (badge && typeof showToast === 'function') {
            showToast(`🏅 ปลดล็อคเหรียญ: ${badge.name}!`, 'xp', 4000);
        }

        return true;
    },

    checkLevelBadges(data) {
        if (data.level >= 5) this.unlockBadge('level_5');
        if (data.level >= 10) this.unlockBadge('level_10');
        if (data.level >= 25) this.unlockBadge('level_25');
    },

    /* ── Streak System ── */
    updateStreak() {
        const data = this.getUserData();
        const today = new Date().toISOString().split('T')[0];
        const lastLog = data.lastLogDate;

        if (lastLog === today) return data.streak;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        if (lastLog === yesterdayStr) {
            data.streak = (data.streak || 0) + 1;
        } else {
            data.streak = 1;
        }

        data.lastLogDate = today;
        this.saveUserData(data);

        if (data.streak >= 7) this.unlockBadge('week_streak');

        return data.streak;
    },

    /* ── Complete Quest ── */
    completeQuest(questId, xpReward, coinReward) {
        const data = this.getUserData();
        data.questsCompleted = (data.questsCompleted || 0) + 1;
        this.saveUserData(data);

        if (xpReward) this.addXP(xpReward, 'quest');
        if (coinReward) this.addCoins(coinReward);

        if (data.questsCompleted >= 10) this.unlockBadge('quest_master_10');
        if (data.questsCompleted >= 50) this.unlockBadge('quest_master_50');

        return data.questsCompleted;
    },

    /* ── Get Statistics ── */
    getStats() {
        const data = this.getUserData();
        const level = data.level || 1;
        const tier = this.getTier(level);
        const nextTier = this.getNextTier(level);

        return {
            level,
            xp: data.xp || 0,
            xpNeeded: this.getLevelXP(level),
            totalXP: data.totalXP || 0,
            coins: data.coins || 0,
            totalCarbonSaved: data.totalCarbonSaved || 0,
            streak: data.streak || 0,
            questsCompleted: data.questsCompleted || 0,
            badgeCount: (data.badges || []).length,
            totalBadges: this.badges.length,
            badges: (data.badges || []).map(id => this.badges.find(b => b.id === id)).filter(Boolean),
            tier,
            nextTier,
            tierProgress: this.getTierProgress(level),
            friendCount: (data.friends || []).length
        };
    }
};
