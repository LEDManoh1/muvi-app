// Import Firebase SDK functions
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore/lite";
import AsyncStorage from "@react-native-async-storage/async-storage";

// 🔥 Your actual Firebase project configuration (from your console)
const firebaseConfig = {
  apiKey: "AIzaSyDTPY1YmJtqOqXBCBVsdsUWVON7IOJLrPw",
  authDomain: "movie-app-2ba71.firebaseapp.com",
  projectId: "movie-app-2ba71",
  storageBucket: "movie-app-2ba71.appspot.com", // ✅ fix typo (should end with .appspot.com)
  messagingSenderId: "152255946757",
  appId: "1:152255946757:web:927f462fa56e71806fbc6c",
};

// Initialize Firebase App
export const FIREBASE_APP = initializeApp(firebaseConfig);

// ✅ Initialize Auth with React Native Persistence (important for Expo)
export const FIREBASE_AUTH = initializeAuth(FIREBASE_APP, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// ✅ Initialize Firestore
export const FIRESTORE = getFirestore(FIREBASE_APP);
