
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCCGULjHjVfAJ8T2NZo8aHLRz2_iYDhDdw",
  authDomain: "crochet-project-6fee6.firebaseapp.com",
  projectId: "crochet-project-6fee6",
  storageBucket: "crochet-project-6fee6.firebasestorage.app",
  messagingSenderId: "990147702241",
  appId: "1:990147702241:web:6e777d4b466c95bd8836a0",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);