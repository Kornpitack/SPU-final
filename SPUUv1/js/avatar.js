/* ============================================
   FreshEcoCleanFuture — Avatar System
   RPG-style avatar selection
   ============================================ */

const AvatarSystem = {
    characters: [
        '🧑‍🌾', '🧑‍🔬', '🦸', '🧝', '🧑‍🚀',
        '🧑‍🎓', '🦹', '🧙', '🥷', '🧑‍🎨',
        '👨‍🌾', '👩‍🌾', '👨‍🔬', '👩‍🔬', '🦸‍♂️',
        '🦸‍♀️', '🧝‍♂️', '🧝‍♀️', '🧙‍♂️', '🧙‍♀️'
    ],

    accessories: [
        '🌿', '🌻', '🌊', '⭐', '🔥',
        '💎', '🍃', '☀️', '🌈', '🦋'
    ],

    titles: [
        'นักผจญภัยสีเขียว',
        'ผู้พิทักษ์โลก',
        'นักรบสิ่งแวดล้อม',
        'ผู้กล้าคาร์บอนต่ำ',
        'ฮีโร่ธรรมชาติ'
    ],

    currentAvatar: '🧑‍🌾',
    currentAccessory: '🌿',

    init() {
        this.renderCharacterChoices();
        this.renderAccessoryChoices();
        this.updatePreview();
    },

    renderCharacterChoices() {
        const container = document.getElementById('characterChoices');
        if (!container) return;

        container.innerHTML = this.characters.map((char, i) => `
      <div class="avatar-choice ${i === 0 ? 'selected' : ''}" 
           data-type="character" data-value="${char}"
           onclick="AvatarSystem.selectCharacter(this, '${char}')">
        ${char}
      </div>
    `).join('');
    },

    renderAccessoryChoices() {
        const container = document.getElementById('accessoryChoices');
        if (!container) return;

        container.innerHTML = this.accessories.map((acc, i) => `
      <div class="avatar-choice ${i === 0 ? 'selected' : ''}" 
           data-type="accessory" data-value="${acc}"
           onclick="AvatarSystem.selectAccessory(this, '${acc}')">
        ${acc}
      </div>
    `).join('');
    },

    selectCharacter(el, char) {
        document.querySelectorAll('.avatar-choice[data-type="character"]').forEach(c => c.classList.remove('selected'));
        el.classList.add('selected');
        this.currentAvatar = char;
        this.updatePreview();
    },

    selectAccessory(el, acc) {
        document.querySelectorAll('.avatar-choice[data-type="accessory"]').forEach(c => c.classList.remove('selected'));
        el.classList.add('selected');
        this.currentAccessory = acc;
        this.updatePreview();
    },

    updatePreview() {
        const preview = document.getElementById('avatarPreview');
        if (preview) {
            preview.textContent = this.currentAvatar;
        }

        const accPreview = document.getElementById('accessoryPreview');
        if (accPreview) {
            accPreview.textContent = this.currentAccessory;
        }

        // Save to localStorage
        const userData = JSON.parse(localStorage.getItem('ecoUserData') || '{}');
        userData.avatar = this.currentAvatar;
        userData.accessory = this.currentAccessory;
        localStorage.setItem('ecoUserData', JSON.stringify(userData));
    },

    getRandomTitle() {
        return this.titles[Math.floor(Math.random() * this.titles.length)];
    }
};
