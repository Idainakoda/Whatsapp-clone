// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";  
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDcLwIzjsxx1VxvSsUbPAPzu3UNg0bzpX4",
  authDomain: "clone-8cb92.firebaseapp.com",
  projectId: "clone-8cb92",
  storageBucket: "clone-8cb92.firebasestorage.app",
  messagingSenderId: "1059020201100",
  appId: "1:1059020201100:web:f92354437e7fb93970efa9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);
const rtdb = getDatabase(app, "https://clone-8cb92-default-rtdb.asia-southeast1.firebasedatabase.app");
export {auth,db,storage,rtdb};