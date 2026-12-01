# Ghlug

Ghlug is a site of links to games, with some games for members only.

- **Pages** (`index.html`, `login.html`) are hosted on GitHub Pages. jsDelivr serves HTML as plain text, so it can't host the pages.
- **CSS, JS, `games.json` and the Firebase SDK** come from jsDelivr.
- **Accounts** use Firebase Auth (email/password and Google).
- **Members-only links** are stored in Firestore and only signed-in users can read them, so they never appear in the page source.

## One-time setup

1. **GitHub repo.** Create a public repo named `ghlug` on github.com. Then, in this folder:
   ```
   git remote add origin https://github.com/Chlug/ghlug.git
   ```
2. **Username:** already set to `Chlug` in `index.html` and `login.html`.
3. **Firebase project** (https://console.firebase.google.com):
   - Add project, then add a **Web app**. Copy the config object into `assets/firebase.js`.
   - **Authentication → Sign-in method:** turn on *Email/Password* and *Google*.
   - **Authentication → Settings → Authorized domains:** add `Chlug.github.io`.
   - **Firestore Database → Create database** (production mode). In the **Rules** tab, paste in `firestore.rules` and publish.
   - **Firestore → Start collection** `lockedGames`. Add a doc with ID `members-game-1` and a field `url` (string) set to the game link.
4. **Publish:**
   ```
   git add . && git commit -m "Ghlug v1"
   git tag v1
   git push -u origin main --tags
   ```
   Then on GitHub go to **Settings → Pages → Deploy from branch → main / root**.
5. Open `https://Chlug.github.io/ghlug/`.

## Adding games

- **Public game:** add `{ "title", "url", "thumb", "tags" }` to `games.json`. `thumb` is an image URL and can be left empty.
- **Members-only game:** in `games.json`, add `{ "title", "locked": "some-id", "thumb", "tags" }` with **no url**. Then create a Firestore doc `lockedGames/some-id` with a `url` field.

## Shipping an update

jsDelivr caches files, so the HTML points at a fixed tag (`@v1`). After changing CSS, JS or `games.json`:
1. Commit, then `git tag v2` and `git push --tags`.
2. In both HTML files, change `@v1` to `@v2`, then commit and push.

Changes to Firestore (members-only links) show up right away and need no tag.
