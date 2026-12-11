import { db } from "./firebase.js";

import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCFz4PgH4Fw580lVQr7ow4hE9GNuv5ZM2M",
  authDomain: "abd-alraswl-markt.firebaseapp.com",
  projectId: "abd-alraswl-markt",
  storageBucket: "abd-alraswl-markt.firebasestorage.app",
  messagingSenderId: "527557694093",
  appId: "1:527557694093:web:4f608f4ff7303a3669c8c4",
  measurementId: "G-VT3MCE8MFS"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
