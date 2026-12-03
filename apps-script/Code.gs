// Ghlug, run entirely from Google Apps Script.
// Edit this file, then Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy.

// The code members type in.
const MEMBER_CODE = "1111";

// Public games: everyone sees these links.
// thumb is an image URL and can be left as "".
const GAMES = [
  { title: "Celeste Classic", url: "https://maddymakesgamesinc.itch.io/celesteclassic", thumb: "", tags: ["platformer", "pico-8"] },
  { title: "A Dark Room", url: "https://adarkroom.doublespeakgames.com/", thumb: "", tags: ["text", "idle"] },
  { title: "2048", url: "https://play2048.co/", thumb: "", tags: ["puzzle"] },

  // Members-only games: give them a "locked" id and NO url here.
  // Put the real link in LOCKED_URLS below under the same id.
  { title: "Members Game 1", locked: "members-game-1", thumb: "", tags: ["members"] },
];

// Members-only links. These are only sent to someone who enters the right code.
const LOCKED_URLS = {
  "members-game-1": "https://example.com/replace-me",
};

function doGet() {
  const page = HtmlService.createTemplateFromFile("Index");
  page.gamesJson = JSON.stringify(GAMES);
  return page.evaluate()
    .setTitle("Ghlug")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

// Called from the page with google.script.run. Returns the members-only links, or null for a wrong code.
function checkCode(code) {
  if (String(code) !== MEMBER_CODE) {
    Utilities.sleep(1000); // slows down guessing a little
    return null;
  }
  return LOCKED_URLS;
}
