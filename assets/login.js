import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
} from "https://cdn.jsdelivr.net/npm/firebase@10.14.1/auth/+esm";

const form = document.getElementById("auth-form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const errorBox = document.getElementById("auth-error");
const title = document.getElementById("auth-title");
const submitBtn = document.getElementById("submit-btn");
const googleBtn = document.getElementById("google-btn");
const switchText = document.getElementById("switch-text");
const switchLink = document.getElementById("switch-link");

let signingUp = false;

const MESSAGES = {
  "auth/invalid-email": "That email doesn't look right.",
  "auth/invalid-credential": "Wrong email or password.",
  "auth/user-not-found": "No account with that email.",
  "auth/wrong-password": "Wrong email or password.",
  "auth/email-already-in-use": "That email already has an account. Try logging in.",
  "auth/weak-password": "Password needs at least 6 characters.",
  "auth/too-many-requests": "Too many tries. Wait a minute and try again.",
  "auth/popup-closed-by-user": "Google sign-in was closed before finishing.",
  "auth/unauthorized-domain": "This site's domain isn't allowed in Firebase yet (Auth → Settings → Authorized domains).",
};

function showError(err) {
  console.error(err);
  errorBox.textContent = MESSAGES[err.code] || "Something went wrong. Try again.";
}

function setMode(up) {
  signingUp = up;
  title.textContent = up ? "Sign up" : "Log in";
  submitBtn.textContent = up ? "Create account" : "Log in";
  switchText.textContent = up ? "Already have an account?" : "No account?";
  switchLink.textContent = up ? "Log in" : "Sign up";
  password.autocomplete = up ? "new-password" : "current-password";
  errorBox.textContent = "";
}

function busy(on) {
  submitBtn.disabled = on;
  googleBtn.disabled = on;
}

switchLink.addEventListener("click", (e) => {
  e.preventDefault();
  setMode(!signingUp);
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorBox.textContent = "";
  busy(true);
  try {
    const fn = signingUp ? createUserWithEmailAndPassword : signInWithEmailAndPassword;
    await fn(auth, email.value.trim(), password.value);
  } catch (err) {
    showError(err);
  } finally {
    busy(false);
  }
});

googleBtn.addEventListener("click", async () => {
  errorBox.textContent = "";
  busy(true);
  try {
    await signInWithPopup(auth, new GoogleAuthProvider());
  } catch (err) {
    showError(err);
  } finally {
    busy(false);
  }
});

// Any successful sign-in (or already signed in) goes back to the games.
onAuthStateChanged(auth, (user) => {
  if (user) location.href = "./";
});
