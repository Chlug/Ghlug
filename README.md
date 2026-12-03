# Ghlug

Ghlug is a site of links to games, with some games for members only. The whole site runs on Google Apps Script.

- `apps-script/Code.gs`: the game list, the member code and the members-only links.
- `apps-script/Index.html`: the page (styles and code inline).

Members-only links are sent to the page only after someone enters the right code, so they never appear in the page source.

## Setup

1. Go to https://script.google.com and click **New project**. Name it Ghlug.
2. Replace everything in `Code.gs` with this repo's `apps-script/Code.gs`.
3. Click **+ → HTML**, name it `Index` (exactly), and replace its contents with `apps-script/Index.html`.
4. **Deploy → New deployment →** gear icon → **Web app**. Execute as: **Me**. Who has access: **Anyone**. Deploy and approve the permissions.
5. The web app URL (ending in `/exec`) is the site.

## Changing things

Edit `Code.gs` in the Apps Script editor:
- **Public game:** add `{ title, url, thumb, tags }` to `GAMES`.
- **Members-only game:** add `{ title, locked: "some-id", thumb, tags }` to `GAMES` with no url, and add `"some-id": "https://..."` to `LOCKED_URLS`.
- **Member code:** change `MEMBER_CODE`.

Then **Deploy → Manage deployments →** pencil icon **→ Version: New version → Deploy**. The URL stays the same.

Copy changes back into this repo so it stays a backup.
