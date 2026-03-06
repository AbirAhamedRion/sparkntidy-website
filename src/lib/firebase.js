import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// YOUR NEW FIREBASE CONFIGURATION
const USER_CONFIG = {
  apiKey: "AIzaSyDPWmN0mDxPl9wWqpLQCuQLKNQtyCLnVVI",
  authDomain: "callthecleaners.firebaseapp.com",
  projectId: "callthecleaners",
  storageBucket: "callthecleaners.firebasestorage.app",
  messagingSenderId: "298638915784",
  appId: "1:298638915784:web:3a0a8b5f209f623fbfcdfd",
  measurementId: "G-RVMW96HCWY"
};

const SYSTEM_CONFIG = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : USER_CONFIG;

const app = initializeApp(SYSTEM_CONFIG);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Initialize Analytics (Safe check for environment)
let analytics;
if (typeof window !== "undefined") {
  try {
    analytics = getAnalytics(app);
  } catch (e) {
    console.warn("Firebase Analytics not supported in this environment");
  }
}
export { analytics };

const rawAppId = typeof __app_id !== 'undefined' ? __app_id : 'default-app';
export const sanitizedAppId = rawAppId.replace(/[^a-zA-Z0-9_-]/g, '_');
