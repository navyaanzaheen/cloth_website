// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // <-- Make sure this line is here

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBm-La6WSUMqkz_gaC8PVYUI66wh23QUuM",
  authDomain: "cloth-website-bda97.firebaseapp.com",
  projectId: "cloth-website-bda97",
  storageBucket: "cloth-website-bda97.firebasestorage.app",
  messagingSenderId: "106898947591",
  appId: "1:106898947591:web:63decf247c5f49e00f34a2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
