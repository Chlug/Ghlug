import { unlock } from "./members.js";

const form = document.getElementById("auth-form");
const codeInput = document.getElementById("code");
const errorBox = document.getElementById("auth-error");
const submitBtn = document.getElementById("submit-btn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorBox.textContent = "";
  submitBtn.disabled = true;
  try {
    const urls = await unlock(codeInput.value.trim());
    if (urls) location.href = "./";
    else errorBox.textContent = "Wrong code.";
  } catch (err) {
    console.error(err);
    errorBox.textContent = "Couldn't check the code. Try again.";
  } finally {
    submitBtn.disabled = false;
  }
});
