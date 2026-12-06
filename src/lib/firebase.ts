import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyCt_bcZrdE3vzzQjsS6QVXHDqcnW5tMyJk',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'adu-ydyo-portal.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'adu-ydyo-portal',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'adu-ydyo-portal.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '315322221393',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:315322221393:web:ad5a53b46d3f9763394970',
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);
