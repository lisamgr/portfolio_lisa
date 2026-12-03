/*
const copyBtn = document.querySelector(".copy-email");

copyBtn.addEventListener("click", async () => {
  const label = copyBtn.textContent;

  try {
    await navigator.clipboard.writeText(copyBtn.dataset.email);
    copyBtn.textContent = "copied ✦";
  } catch {
    window.location.href = `mailto:${copyBtn.dataset.email}`;
  }

  setTimeout(() => (copyBtn.textContent = label), 1800);
});
*/
