// Ghlug members-only links. Paste this into a Google Apps Script project
// (script.google.com) and deploy it as a web app. This file is a copy for
// reference: the copy that runs lives in Apps Script, and only you can see it.

// The code members type in. Change it here, then Deploy → Manage deployments → Edit → New version.
const MEMBER_CODE = "1111";

// Members-only games: id (same as "locked" in games.json) → real URL.
const LOCKED_GAMES = {
  "members-game-1": "https://example.com/replace-me",
};

function doPost(e) {
  let code = "";
  try {
    code = String(JSON.parse(e.postData.contents).code || "");
  } catch (err) {}

  if (code !== MEMBER_CODE) {
    Utilities.sleep(1000); // slows down guessing a little
    return json({ ok: false });
  }
  return json({ ok: true, urls: LOCKED_GAMES });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
