
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewauth-8df46.firebaseapp.com",
  projectId: "interviewauth-8df46",
  storageBucket: "interviewauth-8df46.firebasestorage.app",
  messagingSenderId: "560174573771",
  appId: "1:560174573771:web:a2baf79257d6f1f4e0934e"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}