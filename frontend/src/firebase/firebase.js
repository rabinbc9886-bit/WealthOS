// ==========================================
// Firebase Configuration
// ==========================================

import { initializeApp } from "firebase/app";

// Firebase Services
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyCEubt5nIYCCQBvrXkR1jc2-PFalLKBSg8",
  authDomain: "wealthos-web.firebaseapp.com",
  projectId: "wealthos-web",
  storageBucket: "wealthos-web.firebasestorage.app",
  messagingSenderId: "277708760864",
  appId: "1:277708760864:web:7f40c0f7630463a4ad1945"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;