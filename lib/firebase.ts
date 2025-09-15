// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA1s0Yywo0lFxkCnkH8fgLNjBdxk_6gugw",
  authDomain: "queueing-aaae7.firebaseapp.com",
  databaseURL: "https://queueing-aaae7-default-rtdb.firebaseio.com",
  projectId: "queueing-aaae7",
  storageBucket: "queueing-aaae7.appspot.com",
  messagingSenderId: "442306898819",
  appId: "1:442306898819:web:c7a07e6d68fa9754d4e4b6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };