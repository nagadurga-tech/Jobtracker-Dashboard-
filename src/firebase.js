// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB19ucjs2nA9gbxbphkQ4LdnIHy8e5udkA",
  authDomain: "job-search-d2eb1.firebaseapp.com",
  projectId: "job-search-d2eb1",
  storageBucket: "job-search-d2eb1.firebasestorage.app",
  messagingSenderId: "1004329576482",
  appId: "1:1004329576482:web:f86ef03005752ae4a4c27b",
  measurementId: "G-QZ0X5FHZRD"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);