import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore/lite';
import { getAuth } from "firebase/auth";

// Our Firebase project configuration
const firebaseConfig = {
    apiKey: "AIzaSyB1GXoknfkJ6ueDkLLdMJzH6gAnRxtaUTU",
    authDomain: "goaltracker-2ca7c.firebaseapp.com",
    projectId: "goaltracker-2ca7c",
    storageBucket: "goaltracker-2ca7c.firebasestorage.app",
    messagingSenderId: "985210797489",
    appId: "1:985210797489:web:2ea1919641a85cc3c2d190"
};

const app = initializeApp(firebaseConfig);
// Database and authentication instances
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };