import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyBnYI9iluWUmeEuOTMQaREXFlNVBEh2rBA",
  authDomain: "sabili-be55a.firebaseapp.com",
  projectId: "sabili-be55a",
  storageBucket: "sabili-be55a.firebasestorage.app",
  messagingSenderId: "362512357368",
  appId: "1:362512357368:web:831394594add5cd53f280d",
  measurementId: "G-4BY2N9Y9T8"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);