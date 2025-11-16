// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCSuGOZOnzQppQ2dS2wazeOvTXI1LRLdqc",
  authDomain: "linkedin-clone-92e92.firebaseapp.com",
  projectId: "linkedin-clone-92e92",
  storageBucket: "linkedin-clone-92e92.firebasestorage.app",
  messagingSenderId: "819346714716",
  appId: "1:819346714716:web:d883f4f314bda18cbbf699"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Get Firestore and Auth services
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
