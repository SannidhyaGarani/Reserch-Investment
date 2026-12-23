// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCLEffoyb32fJb_IzX6oVFls0pqBAPPvrI",
  authDomain: "capital-nova-3aa5c.firebaseapp.com",
  projectId: "capital-nova-3aa5c",
  storageBucket: "capital-nova-3aa5c.firebasestorage.app",
  messagingSenderId: "715776543782",
  appId: "1:715776543782:web:e278ee14a4de1e2fd92ae7",
  measurementId: "G-5F0LXPFJ50"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
export default app;