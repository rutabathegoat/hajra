const screens = [...document.querySelectorAll(".screen")];
const pageNumber = document.getElementById("page-number");
const pageOrder = ["welcome","gifts","letter","flowers","memories","song","final"];

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  const index = pageOrder.indexOf(id);
  pageNumber.textContent = String(Math.max(index + 1, 1)).padStart(2, "0");
  window.scrollTo({top: 0, behavior: "smooth"});
}

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.next));
});

document.querySelectorAll(".flower-option").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".flower-option").forEach(option => option.classList.remove("selected"));
    button.classList.add("selected");
    const choice = button.dataset.flower;
    document.getElementById("flower-message").textContent = `Your bouquet: ${choice.toLowerCase()} ♡`;
  });
});

function celebrate() {
  const layer = document.getElementById("confetti-layer");
  const decorations = ["♡","✿","✦","🌷","✨"];
  for (let i = 0; i < 42; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.textContent = decorations[Math.floor(Math.random() * decorations.length)];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDelay = `${Math.random() * 1.1}s`;
    piece.style.fontSize = `${14 + Math.random() * 16}px`;
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 4000);
  }
}

document.getElementById("confetti-btn").addEventListener("click", celebrate);
