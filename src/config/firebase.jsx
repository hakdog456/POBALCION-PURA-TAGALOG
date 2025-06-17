// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
import {getFirestore} from "firebase/firestore"


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBQfFkbZyX4MKM5undCuzAXpZHcFtyYvXo",
  authDomain: "poblacion-tagalog-searching.firebaseapp.com",
  projectId: "poblacion-tagalog-searching",
  storageBucket: "poblacion-tagalog-searching.firebasestorage.app",
  messagingSenderId: "464778343648",
  appId: "1:464778343648:web:437a4244cfe92b113a8c85",
  measurementId: "G-V82XB22X1R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
export const db = getFirestore(app)