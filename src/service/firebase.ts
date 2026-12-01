import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyAyZ8nhbKOpKhBwQ6mwamaV9xKjVv7V5FA",
  authDomain: "cooking-book-b0f65.firebaseapp.com",
  projectId: "cooking-book-b0f65",
  storageBucket: "cooking-book-b0f65.firebasestorage.app",
  messagingSenderId: "787032526826",
  appId: "1:787032526826:web:349f7c42f72d5bd7ce6c93",
  
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// initializeAuth error kalau dipanggil dua kali (hot reload), jadi ada fallback
export const auth = (() => {
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    return getAuth(app);
  }
})();

export const db = getFirestore(app);