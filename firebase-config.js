// firebase-config.js
const firebaseConfig = {
    apiKey: "AIzaSyABCD...",
    authDomain: "safe-water-well.firebaseapp.com",
    databaseURL: "https://safe-water-well-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "safe-water-well",
    storageBucket: "safe-water-well.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();