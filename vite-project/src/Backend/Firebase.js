import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDACmW3UzZkrtmGUb6lz3fQUw_yECOp8Ho",
  authDomain: "musify-8bf07.firebaseapp.com",
  projectId: "musify-8bf07",
  storageBucket: "musify-8bf07.firebasestorage.app",
  messagingSenderId: "444225565063",
  appId: "1:444225565063:web:fe9576610748c5f173a322",
};

const app = initializeApp(firebaseConfig);
export const _Auth= getAuth(app); // Renamed _Auth to auth
export const _DB = getFirestore(app); // Renamed _DB to db