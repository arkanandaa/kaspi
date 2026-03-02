import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAvD3kEkQ96VWjzkhCG8n1u63ORVGvqg5E",
  authDomain: "kasipi-b9dd1.firebaseapp.com",
  projectId: "kasipi-b9dd1",
  storageBucket: "kasipi-b9dd1.firebasestorage.app",
  messagingSenderId: "675437985582",
  appId: "1:675437985582:web:05ff343f2252eac36584bf"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
