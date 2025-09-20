// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBB8GgmYFxRpwac-9WRKIcGKtJ1uefRpRY",
  authDomain: "ship-route-c1b6d.firebaseapp.com",
  databaseURL: "https://ship-route-c1b6d-default-rtdb.firebaseio.com",
  projectId: "ship-route-c1b6d",
  storageBucket: "ship-route-c1b6d.firebasestorage.app",
  messagingSenderId: "247443602444",
  appId: "1:247443602444:web:b478b023a8818fd0660229",
  measurementId: "G-N07HNE7CZW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);