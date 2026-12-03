# Ghlug

Ghlug is a site of links to games, with some games for members only.

- **Pages** (`index.html`, `login.html`) are hosted on GitHub Pages. jsDelivr serves HTML as plain text, so it can't host the pages.
- **CSS, JS and `games.json`** come from jsDelivr.
- **Members-only links** live in a Google Apps Script (`apps-script/Code.gs`). The script hands them out only to someone who enters the member code, so they never appear in the page source.

## One-time setup

1. **GitHub repo.** Create a public repo named `ghlug` on github.com. Then, in this folder:
   ```
   git remote add origin https://github.com/Chlug/Ghlug.git
   ```
2. **Username:** already set to `Chlug` in `index.html` and `login.html`.
3. **Apps Script** (https://script.google.com):
   - **New project.** Replace everything in `Code.gs` with this repo's `apps-script/Code.gs`.
   - Set `MEMBER_CODE` and put the real members-only URLs in `LOCKED_GAMES`.
   - **Deploy → New deployment → type: Web app.** Execute as: *Me*. Who has access: *Anyone*. Deploy and copy the URL.
   - Paste that URL into `SCRIPT_URL` in `assets/members.js`.
4. **Publish:**
   ```
   git add . && git commit -m "Ghlug v1"
   git tag v1
   git push -u origin main --tags
   ```
   Then on GitHub go to **Settings → Pages → Deploy from branch → main / root**.
5. Open `https://chlug.github.io/Ghlug/`.

## Adding games

- **Public game:** add `{ "title", "url", "thumb", "tags" }` to `games.json`. `thumb` is an image URL and can be left empty.
- **Members-only game:** in `games.json`, add `{ "title", "locked": "some-id", "thumb", "tags" }` with **no url**. Then add `"some-id": "https://..."` to `LOCKED_GAMES` in the Apps Script and deploy a new version (Deploy → Manage deployments → Edit → Version: New version).

## Shipping an update

jsDelivr caches files, so the HTML points at a fixed tag (`@v1`). After changing CSS, JS or `games.json`:
1. Commit, then `git tag v2` and `git push --tags`.
2. In both HTML files, change `@v1` to `@v2`, then commit and push.

Changes in the Apps Script (code, members-only links) need a new deployment version but no tag.
