import { auth, db } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://cdn.jsdelivr.net/npm/firebase@10.14.1/auth/+esm";
import { collection, getDocs } from "https://cdn.jsdelivr.net/npm/firebase@10.14.1/firestore/+esm";

const grid = document.getElementById("grid");
const status = document.getElementById("status");
const search = document.getElementById("search");
const account = document.getElementById("account");

let games = [];          // from games.json
let lockedUrls = {};     // Firestore doc id -> url, only filled when signed in
let user = null;

// games.json sits next to /assets, so resolve it relative to this script (works on jsDelivr).
async function loadGames() {
  const res = await fetch(new URL("../games.json", import.meta.url));
  if (!res.ok) throw new Error(`games.json: HTTP ${res.status}`);
  return res.json();
}

async function loadLockedUrls() {
  const snap = await getDocs(collection(db, "lockedGames"));
  const map = {};
  snap.forEach((doc) => { map[doc.id] = doc.data().url; });
  return map;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function makeCard(game) {
  const isLocked = Boolean(game.locked);
  const url = isLocked ? lockedUrls[game.locked] : game.url;
  const unlocked = isLocked && Boolean(url);

  const card = el("a", "card");
  if (isLocked) card.classList.add(unlocked ? "unlocked" : "locked");

  if (url) {
    card.href = url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
  } else {
    card.href = "login.html";
    card.title = "Sign in to play";
  }

  if (game.thumb) {
    const img = el("img");
    img.src = game.thumb;
    img.alt = "";
    img.loading = "lazy";
    img.onerror = () => img.replaceWith(el("div", "thumb-fallback", game.title[0]));
    card.append(img);
  } else {
    card.append(el("div", "thumb-fallback", game.title[0]));
  }

  const body = el("div", "body");
  body.append(el("h2", null, game.title));
  const tags = el("div", "tags");
  for (const t of game.tags || []) tags.append(el("span", "tag", t));
  body.append(tags);
  card.append(body);

  if (isLocked) card.append(el("span", "lock", unlocked ? "🔓 Members" : "🔒 Sign in to play"));
  return card;
}

function render() {
  const q = search.value.trim().toLowerCase();
  const shown = games.filter((g) =>
    !q || g.title.toLowerCase().includes(q) || (g.tags || []).some((t) => t.toLowerCase().includes(q))
  );
  grid.replaceChildren(...shown.map(makeCard));
  status.textContent = shown.length ? "" : "No games match that search.";
}

function renderAccount() {
  if (user) {
    const who = el("span", "who", user.email || user.displayName || "Signed in");
    const out = el("button", "btn", "Log out");
    out.onclick = () => signOut(auth);
    account.replaceChildren(who, out);
  } else {
    const link = el("a", "btn", "Log in / Sign up");
    link.href = "login.html";
    account.replaceChildren(link);
  }
}

search.addEventListener("input", render);

onAuthStateChanged(auth, async (u) => {
  user = u;
  renderAccount();
  lockedUrls = {};
  if (user) {
    try {
      lockedUrls = await loadLockedUrls();
    } catch (err) {
      console.error("Could not load members-only games:", err);
    }
  }
  if (games.length) render();
});

loadGames()
  .then((data) => { games = data; render(); })
  .catch((err) => {
    console.error(err);
    status.textContent = "Couldn't load games. Try refreshing.";
  });
