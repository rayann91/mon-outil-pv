// --- Firebase v10 (modular) ---
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAfVOhBHClks2bsmdedueyJQmZsMZNdYu4",
  authDomain: "pv-eneria-productible.firebaseapp.com",
  projectId: "pv-eneria-productible",
  storageBucket: "pv-eneria-productible.appspot.com",  // ✔️ Correction
  messagingSenderId: "585266229803",
  appId: "1:585266229803:web:32b9a6d12a2b1f2061f06e"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);