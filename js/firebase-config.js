import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC3lyCR0TXP27htqH5P_UUPDdEtqFwHaLo",
  authDomain: "econsole-73e17.firebaseapp.com",
  projectId: "econsole-73e17",
  storageBucket: "econsole-73e17.firebasestorage.app",
  messagingSenderId: "989943417833",
  appId: "1:989943417833:web:c845b8955a86cbdc7cd978",
  measurementId: "G-YK786LX8KJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
