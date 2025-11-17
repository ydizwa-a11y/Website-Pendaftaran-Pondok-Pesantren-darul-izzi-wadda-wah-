// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDGjzwHM5S0sbwH1pKOVfPYZYbNTw6_vbA",
    authDomain: "ponpes-darul-izzi.firebaseapp.com",
    databaseURL: "https://ponpes-darul-izzi-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "ponpes-darul-izzi",
    storageBucket: "ponpes-darul-izzi.firebasestorage.app",
    messagingSenderId: "594183422812",
    appId: "1:594183422812:web:cc86628182ca39dbdf3799"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();
const auth = firebase.auth();
const storage = firebase.storage();