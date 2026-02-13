const revealButton = document.getElementById("reveal");
const promise = document.getElementById("promise");

if (revealButton && promise) {
  revealButton.addEventListener("click", () => {
    const isHidden = promise.hasAttribute("hidden");
    if (isHidden) {
      promise.removeAttribute("hidden");
      revealButton.textContent = "Cerrar promesa";
    } else {
      promise.setAttribute("hidden", "");
      revealButton.textContent = "Abrir promesa";
    }
  });
}
