import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyB0MLqRkX2zblIW-kueQQc2ymEqRxFT0eQ",
  authDomain: "fir-react-c8daa.firebaseapp.com",
  projectId: "fir-react-c8daa",
  storageBucket: "fir-react-c8daa.firebasestorage.app",
  messagingSenderId: "160691942899",
  appId: "1:160691942899:web:1d30d4e8d48502b2094e86",
  measurementId: "G-L9H50Q700Z",
  databaseURL: "https://fir-react-c8daa-default-rtdb.firebaseio.com"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);