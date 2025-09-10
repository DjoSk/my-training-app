// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth" ;
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyAAoWGwkki1ro8-UzF_hpMom-SZ8VPGkV8",
  authDomain: "training-app-4996f.firebaseapp.com",
  projectId: "training-app-4996f",
  storageBucket: "training-app-4996f.firebasestorage.app",
  messagingSenderId: "232504967763",
  appId: "1:232504967763:web:4b7f2475636fa2eee27ca6",
  measurementId: "G-78THG9RYRD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const GoogleProvider = new GoogleAuthProvider();

