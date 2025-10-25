// firebaseConfig.js
import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import {
  getFirestore
} from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBbkSDvc7_APN6Zgiw98UZd1MQF1O5Vuzk",
  authDomain: "bharath-wellnessapp.firebaseapp.com",
  projectId: "bharath-wellnessapp",
  storageBucket: "bharath-wellnessapp.appspot.com",
  messagingSenderId: "820368181785",
  appId: "1:820368181785:android:b61c3eecc5aacbfd11b888",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth (with persistence)
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// ✅ Initialize Firestore (this was missing)
const db = getFirestore(app);

export { app, auth, db };
