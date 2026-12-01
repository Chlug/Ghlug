// Firebase SDK, loaded from jsDelivr. Keep all three on the same exact version.
import { initializeApp } from "https://cdn.jsdelivr.net/npm/firebase@10.14.1/app/+esm";
import { getAuth } from "https://cdn.jsdelivr.net/npm/firebase@10.14.1/auth/+esm";
import { getFirestore } from "https://cdn.jsdelivr.net/npm/firebase@10.14.1/firestore/+esm";

// Paste your config from Firebase console → Project settings → Your apps → Web app.
// This config is public by design; security comes from Auth + firestore.rules.
const firebaseConfig = {
  apiKey: "PASTE_ME",
  authDomain: "PASTE_ME.firebaseapp.com",
  projectId: "PASTE_ME",
  storageBucket: "PASTE_ME.appspot.com",
  messagingSenderId: "PASTE_ME",
  appId: "PASTE_ME",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
