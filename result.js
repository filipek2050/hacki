window.showGameResult = function (won, details = "", elapsedMs = 0) {
  document.querySelector(".game-result-backdrop")?.remove();

  const previousFocus = document.activeElement;
  const backdrop = document.createElement("div");
  backdrop.className = "game-result-backdrop";

  const dialog = document.createElement("section");
  dialog.className = "game-result-dialog";
  dialog.dataset.result = won ? "won" : "failed";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-labelledby", "game-result-title");

  const title = document.createElement("h2");
  title.id = "game-result-title";
  title.textContent = won ? "Wygrana!" : "Przegrana";

  const message = document.createElement("p");
  if (won) {
    const seconds = Math.max(0, elapsedMs / 1000).toFixed(1).replace(".", ",");
    message.textContent = `Udało Ci się ukończyć grę. Czas: ${seconds} s.`;
  } else {
    message.textContent = details || "Nie udało się ukończyć gry. Spróbuj ponownie.";
  }

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.textContent = "ZAMKNIJ";

  const close = () => {
    document.removeEventListener("keydown", handleKeydown);
    backdrop.remove();
    if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
  };
  const handleKeydown = (event) => {
    if (event.key === "Escape") close();
  };

  closeButton.addEventListener("click", close);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) close();
  });
  backdrop.append(dialog);
  dialog.append(title, message, closeButton);
  document.body.append(backdrop);
  document.addEventListener("keydown", handleKeydown);
  closeButton.focus();
};
