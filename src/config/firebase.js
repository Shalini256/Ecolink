import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyDZrLcAmtCQvxzlIi7Fb7B3sgdGH-ZA6uM",
  authDomain: "ecolink-25afd.firebaseapp.com",
  projectId: "ecolink-25afd",
  storageBucket: "ecolink-25afd.firebasestorage.app",
  messagingSenderId: "406875060974",
  appId: "1:406875060974:web:b29ea36e64004f40fc51ff",
  measurementId: "G-NJFHC5T4JG"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);
export default app;