import { getApp, getApps, initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// All values come from .env (see .env.example). Vite only exposes variables prefixed with VITE_.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);

/** Firestore instance, or null when .env is missing. The app then runs fully on localStorage. */
let db = null;
if (isFirebaseConfigured) {
  try {
    db = getFirestore(getApps().length ? getApp() : initializeApp(firebaseConfig));
  } catch (err) {
    console.warn('[firebase] init failed, running local-only:', err);
  }
}

export { db };
