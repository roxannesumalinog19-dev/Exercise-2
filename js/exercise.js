const button = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

if (button && menu) {
  button.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });

  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      menu.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    }
  });
}

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Headline and text follow the mouse (or finger)
const hero = document.querySelector(".hero");
const title = hero ? hero.querySelector("h1") : null;
const intro = hero ? hero.querySelector("h1 + p") : null;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function move(x, y) {
  if (title) {
    title.style.translate = `${x * 30}px ${y * 20}px`;
  }
  if (intro) {
    intro.style.translate = `${x * 15}px ${y * 10}px`;
  }
}

if (!prefersReducedMotion && hero && (title || intro)) {
  hero.addEventListener("pointermove", (e) => {
    const box = hero.getBoundingClientRect();
    move(
      (e.clientX - box.left) / box.width - 0.5,
      (e.clientY - box.top) / box.height - 0.5
    );
  });
  hero.addEventListener("pointerleave", () => move(0, 0));
}


