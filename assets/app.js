import { savedCode, forgetCode, unlock } from "./members.js";

const grid = document.getElementById("grid");
const status = document.getElementById("status");
const search = document.getElementById("search");
const account = document.getElementById("account");

let games = [];          // from games.json
let lockedUrls = {};     // locked id -> url, only filled once the member code is accepted

// games.json sits next to /assets, so resolve it relative to this script (works on jsDelivr).
async function loadGames() {
  const res = await fetch(new URL("../games.json", import.meta.url));
  if (!res.ok) throw new Error(`games.json: HTTP ${res.status}`);
  return res.json();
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
    card.title = "Enter the member code to play";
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

  if (isLocked) card.append(el("span", "lock", unlocked ? "🔓 Members" : "🔒 Members only"));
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
  if (savedCode()) {
    const out = el("button", "btn", "Lock");
    out.onclick = () => { forgetCode(); lockedUrls = {}; renderAccount(); render(); };
    account.replaceChildren(el("span", "who", "Member"), out);
  } else {
    const link = el("a", "btn", "Enter code");
    link.href = "login.html";
    account.replaceChildren(link);
  }
}

search.addEventListener("input", render);

// If a code was saved earlier, ask the script for the members-only links.
async function loadLocked() {
  const code = savedCode();
  if (!code) return;
  try {
    const urls = await unlock(code);
    if (urls) lockedUrls = urls;
    else forgetCode(); // the code was changed since last visit
  } catch (err) {
    console.error("Could not load members-only games:", err);
  }
  renderAccount();
  if (games.length) render();
}

renderAccount();
loadLocked();

loadGames()
  .then((data) => { games = data; render(); })
  .catch((err) => {
    console.error(err);
    status.textContent = "Couldn't load games. Try refreshing.";
  });
