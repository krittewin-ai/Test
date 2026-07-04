import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAFhFVZ3qrhH_f2Ht_RHPZoogYVFG1wdoY",
  authDomain: "phrasal-episode-v2t1j.firebaseapp.com",
  projectId: "phrasal-episode-v2t1j",
  storageBucket: "phrasal-episode-v2t1j.firebasestorage.app",
  messagingSenderId: "92589298796",
  appId: "1:92589298796:web:2ff8ccf558d06803157449"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore with custom database ID from config
export const db = getFirestore(app, "ai-studio-schoolprwebsite-3f559c77-198c-4d5a-ab21-93ce03a8a23d");

// Initialize Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
