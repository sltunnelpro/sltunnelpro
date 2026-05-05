// Firebase Configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCTdSxTC8UC7GYljym8-4vZCc4twKzA3Kc",
  authDomain: "sl-tunnel-pro.firebaseapp.com",
  projectId: "sl-tunnel-pro",
  storageBucket: "sl-tunnel-pro.firebasestorage.app",
  messagingSenderId: "290506199182",
  appId: "1:290506199182:web:386ca310abe36b6639f9df",
  measurementId: "G-C0KG3RB1TL"
};

// Initialize Firebase (using compat version for simplicity)
firebase.initializeApp(firebaseConfig);

// Create references to Auth and Firestore
const auth = firebase.auth();
const db = firebase.firestore();

// Optional: Log authentication state changes
auth.onAuthStateChanged((user) => {
  if (user) {
    console.log("✅ User is logged in:", user.email);
  } else {
    console.log("❌ No user is logged in");
  }
});