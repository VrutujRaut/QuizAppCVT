/**
 * Keeps the first-visit terms notice lightweight and easy to revisit.
 * This is acknowledgement UI, not a substitute for legal review.
 */
(function setupLegalNotice() {
  const modal = document.querySelector("#terms-modal");
  const accept = document.querySelector("#terms-accept");
  const decline = document.querySelector("#terms-decline");
  const close = document.querySelector("#terms-close");
  const termsLink = document.querySelector("#terms-link");
  const openPage = document.querySelector("#terms-open-page");
  const storageKey = "codequest-terms-accepted-v1";
  if (!modal) return;

  function setOpen(isOpen) {
    modal.hidden = !isOpen;
    document.body.classList.toggle("modal-open", isOpen);
    if (isOpen) accept.focus();
  }

  function rememberChoice() {
    localStorage.setItem(storageKey, "true");
    setOpen(false);
  }

  accept.addEventListener("click", rememberChoice);
  decline.addEventListener("click", () => setOpen(false));
  close.addEventListener("click", () => setOpen(false));
  termsLink.addEventListener("click", () => setOpen(true));
  openPage.addEventListener("click", () => window.open("terms.html", "_self"));
  modal.addEventListener("click", (event) => { if (event.target === modal) setOpen(false); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !modal.hidden) setOpen(false); });

  if (localStorage.getItem(storageKey) !== "true") window.setTimeout(() => setOpen(true), 450);
})();
