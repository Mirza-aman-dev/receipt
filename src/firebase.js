import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCRXE3apS12nI7MGfR0DeQZaV9HgCjdYPc",
  authDomain: "receipt-8133c.firebaseapp.com",
  projectId: "receipt-8133c",
  storageBucket: "receipt-8133c.firebasestorage.app",
  messagingSenderId: "554755685280",
  appId: "1:554755685280:web:c11df2b946407d9cb442c5",
  measurementId: "G-TYDS34TXYV"
};

const app = initializeApp(firebaseConfig);
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
export const db = getFirestore(app);
