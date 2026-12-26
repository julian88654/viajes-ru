// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB4xHV3LtQqRrNoNWbF1HRL7MYgVSN5fT8",
  authDomain: "rutacar-3e915.firebaseapp.com",
  projectId: "rutacar-3e915",
  storageBucket: "rutacar-3e915.firebasestorage.app",
  messagingSenderId: "489161960956",
  appId: "1:489161960956:web:8d55f3795fb1056af89679",
  measurementId: "G-1SRX49F3Q2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);initializeApp(9)