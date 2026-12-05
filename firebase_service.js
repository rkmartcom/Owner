// Firebase Service & Owner Security for Rk Mart
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
    getFirestore, 
    initializeFirestore,
    persistentLocalCache,
    persistentMultipleTabManager,
    collection, 
    doc, 
    getDoc, 
    getDocs, 
    setDoc, 
    addDoc, 
    updateDoc, 
    deleteDoc, 
    onSnapshot, 
    query, 
    where, 
    orderBy, 
    limit, 
    serverTimestamp 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyD6kt2UVkbRJL_yO0EAHhHcE4AGnpSsWU4",
    authDomain: "gen-lang-client-0286589168.firebaseapp.com",
    projectId: "gen-lang-client-0286589168",
    storageBucket: "gen-lang-client-0286589168.firebasestorage.app",
    messagingSenderId: "916915093288",
    appId: "1:916915093288:web:b93135518742b9e8385a1d"
};

const DB_ID = "ai-studio-android-flipcart-5a50d2f2-d305-4ce8-b663-3aebc46e7ae1";
const app = initializeApp(firebaseConfig);
let db;
try {
    db = initializeFirestore(app, {
        localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
        experimentalAutoDetectLongPolling: true
    }, DB_ID);
} catch (e) {
    try {
        db = initializeFirestore(app, {
            experimentalAutoDetectLongPolling: true
        }, DB_ID);
    } catch (e2) {
        db = getFirestore(app, DB_ID);
    }
}

window.fs = { 
    app,
    db, collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, deleteDoc, onSnapshot, query, where, orderBy, limit, serverTimestamp,
    ready: true
};

try {
    window.dispatchEvent(new CustomEvent('rk-firebase-ready'));
} catch (e) {}

// Firebase Service for Rk Mart

console.log("Firebase & Owner Security Service Ready");
