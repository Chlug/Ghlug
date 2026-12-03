// Paste your Apps Script web app URL here (Deploy → New deployment → Web app → URL).
const SCRIPT_URL = "PASTE_SCRIPT_URL";

const KEY = "ghlugCode";

export const savedCode = () => localStorage.getItem(KEY);
export const forgetCode = () => localStorage.removeItem(KEY);

// Asks the script for the members-only URLs. Returns {id: url}, or null if the code is wrong.
// The body is a plain string so the browser sends it without a CORS preflight, which Apps Script can't answer.
export async function unlock(code) {
  const res = await fetch(SCRIPT_URL, { method: "POST", body: JSON.stringify({ code }) });
  if (!res.ok) throw new Error(`Apps Script: HTTP ${res.status}`);
  const data = await res.json();
  if (!data.ok) return null;
  localStorage.setItem(KEY, code);
  return data.urls;
}
