// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAnOgHL9lv0KZk3FGE2R-x8k32r2RZ-DQE",
    authDomain: "soil-9dd37.firebaseapp.com",
    databaseURL: "https://soil-9dd37-default-rtdb.firebaseio.com",
    projectId: "soil-9dd37",
    storageBucket: "soil-9dd37.firebasestorage.app",
    messagingSenderId: "451803191651",
    appId: "1:451803191651:web:ab00f8f411bc487e221b56",
    measurementId: "G-28M7T1PSMD"
};

// Import the functions needed from the SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.6.0/firebase-auth.js";
import { getDatabase, ref, push, set, onValue, remove } from "https://www.gstatic.com/firebasejs/9.6.0/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/9.6.0/firebase-analytics.js";

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);
const analytics = getAnalytics(app);

// Export Firebase modules for use in other files
export { app, auth, database, analytics, ref, push, set, onValue, remove };