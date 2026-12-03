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

// Featured releases: each gets its own full-screen section at the top of the site.
// The first link is the big "Launch" button; the rest show up as mirrors.
// No links yet shows "Coming soon".
// theme picks the look and effect: "achroma", "nyz", "sumi" or "nebulo" (styles are in Index.html, named t-<theme>).
// members: true labels it "Members only". Don't put its links here: everything in FEATURED is public.
// When it's ready, its link needs to go through the member code like LOCKED_URLS (not built yet).
// jp (optional) is stamped as a red seal under the name.
const FEATURED = [
  {
    name: "Achroma",
    theme: "achroma",
    tagline: "The solution to laziness.",
    links: [
      "https://d3kua6r3wlxxjl.cloudfront.net",
      "https://d1wfr79vb5q9bh.cloudfront.net",
      "https://blue-flower-093ff020f.8.azurestaticapps.net/app.html?h=nzglyhmqe1",
      "https://script.google.com/macros/s/AKfycbzS7dkfmON6jQYGxLom-fxLgH1mGfsVaTK-94E0_7hvWfyeFO2hA7-zMPV42NKyaNnjZA/exec?h=04vyl0j4ca",
    ],
  },
  {
    name: "NYZ",
    theme: "nyz",
    tagline: "True innovation at its core.",
    links: [
      "https://cdn.jsdelivr.net/gh/dubcatalt2-lab/nyx-jsdelivr-links@nyx-20261111-d144d895/nyx-20261111-268-9b67e2b277f8.svg",
    ],
  },
  {
    name: "Sumi",
    jp: "すみ",
    theme: "sumi",
    tagline: "Every stroke, deliberate.",
    links: [
      // Add Sumi's link(s) here.
    ],
  },
  {
    name: "Nebulo",
    theme: "nebulo",
    members: true,
    tagline: "Formed among the stars.",
    links: [],
  },
];

// Members-only links. These are only sent to someone who enters the right code.
const LOCKED_URLS = {
  "members-game-1": "https://example.com/replace-me",
};

function doGet() {
  const page = HtmlService.createTemplateFromFile("Index");
  page.gamesJson = JSON.stringify(GAMES);
  page.featuredJson = JSON.stringify(FEATURED);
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
