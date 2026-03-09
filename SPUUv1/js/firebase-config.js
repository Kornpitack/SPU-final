/* ============================================
   FreshEcoCleanFuture — Firebase Configuration
   Replace with your own Firebase project config
   ============================================ */

// Firebase SDK imports (v9 compat mode for simplicity)
// These are loaded via CDN in the HTML files

const firebaseConfig = {
    apiKey: "AIzaSyDgIXqugwO5e-LCu0e7s1syFoyr9D3jHSs",
    authDomain: "freshecocleanfuture.firebaseapp.com",
    projectId: "freshecocleanfuture",
    storageBucket: "freshecocleanfuture.firebasestorage.app",
    messagingSenderId: "754748446806",
    appId: "1:754748446806:web:0b7d21878a065f7185c3f7",
    measurementId: "G-CDWWF5XHCE"
};

// Initialize Firebase
let app, auth, db;

function initFirebase() {
    if (typeof firebase !== 'undefined') {
        try {
            app = firebase.initializeApp(firebaseConfig);
            auth = firebase.auth();
            db = firebase.firestore();
            console.log('✅ Firebase initialized');
            return true;
        } catch (e) {
            console.warn('⚠️ Firebase init error:', e.message);
            return false;
        }
    } else {
        console.warn('⚠️ Firebase SDK not loaded — running in offline mode.');
        return false;
    }
}

// Check if Firebase is available
function isFirebaseAvailable() {
    return typeof firebase !== 'undefined' && app;
}

/* ── Auth Helpers ── */
async function signUpWithEmail(email, password) {
    if (!isFirebaseAvailable()) {
        return offlineSignUp(email);
    }
    try {
        const cred = await auth.createUserWithEmailAndPassword(email, password);
        return { success: true, user: cred.user };
    } catch (e) {
        return { success: false, error: e.message };
    }
}

async function loginWithEmail(email, password) {
    if (!isFirebaseAvailable()) {
        return offlineLogin(email);
    }
    try {
        const cred = await auth.signInWithEmailAndPassword(email, password);
        return { success: true, user: cred.user };
    } catch (e) {
        return { success: false, error: e.message };
    }
}

async function logOut() {
    if (isFirebaseAvailable()) {
        await auth.signOut();
    }
    localStorage.removeItem('ecoUser');
    localStorage.removeItem('ecoUserData');
    window.location.href = 'index.html';
}

function onAuthChange(callback) {
    if (isFirebaseAvailable()) {
        auth.onAuthStateChanged(callback);
    }
}

/* ── Firestore Helpers ── */
async function saveUserProfile(uid, data) {
    if (isFirebaseAvailable()) {
        await db.collection('users').doc(uid).set(data, { merge: true });
    }
    // Always save locally too
    localStorage.setItem('ecoUserData', JSON.stringify(data));
}

async function getUserProfile(uid) {
    if (isFirebaseAvailable()) {
        const doc = await db.collection('users').doc(uid).get();
        if (doc.exists) return doc.data();
    }
    return JSON.parse(localStorage.getItem('ecoUserData') || '{}');
}

async function saveDailyLog(uid, date, data) {
    if (isFirebaseAvailable()) {
        await db.collection('dailyLogs').doc(`${uid}_${date}`).set(data, { merge: true });
    }
    // Local backup
    const logs = JSON.parse(localStorage.getItem('ecoDailyLogs') || '{}');
    logs[date] = data;
    localStorage.setItem('ecoDailyLogs', JSON.stringify(logs));
}

async function getDailyLogs(uid, limit = 30) {
    if (isFirebaseAvailable()) {
        const snap = await db.collection('dailyLogs')
            .where('uid', '==', uid)
            .orderBy('date', 'desc')
            .limit(limit)
            .get();
        return snap.docs.map(d => d.data());
    }
    const logs = JSON.parse(localStorage.getItem('ecoDailyLogs') || '{}');
    return Object.values(logs).slice(-limit);
}

async function saveReceipt(uid, data) {
    if (isFirebaseAvailable()) {
        await db.collection('receipts').add({ ...data, uid, timestamp: firebase.firestore.FieldValue.serverTimestamp() });
    }
    const receipts = JSON.parse(localStorage.getItem('ecoReceipts') || '[]');
    receipts.push({ ...data, timestamp: Date.now() });
    localStorage.setItem('ecoReceipts', JSON.stringify(receipts));
}

async function saveQuest(uid, questId, data) {
    if (isFirebaseAvailable()) {
        await db.collection('quests').doc(`${uid}_${questId}`).set(data, { merge: true });
    }
    const quests = JSON.parse(localStorage.getItem('ecoQuests') || '{}');
    quests[questId] = data;
    localStorage.setItem('ecoQuests', JSON.stringify(quests));
}

/* ── Offline Mode ── */
function offlineSignUp(email) {
    const uid = 'offline_' + Date.now();
    localStorage.setItem('ecoUser', JSON.stringify({ uid, email }));
    return { success: true, user: { uid, email } };
}

function offlineLogin(email) {
    const stored = localStorage.getItem('ecoUser');
    if (stored) {
        return { success: true, user: JSON.parse(stored) };
    }
    return offlineSignUp(email);
}

function getCurrentUser() {
    if (isFirebaseAvailable() && auth.currentUser) {
        return { uid: auth.currentUser.uid, email: auth.currentUser.email };
    }
    const stored = localStorage.getItem('ecoUser');
    return stored ? JSON.parse(stored) : null;
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    initFirebase();
});
