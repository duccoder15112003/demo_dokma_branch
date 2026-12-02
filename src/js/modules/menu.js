// Accessible mobile navigation drawer toggle (ARIA + Escape key + focus return)

export function initMobileMenu() {
  const toggleBtn = document.querySelector("[data-menu-toggle]");
  const drawer = document.querySelector("[data-menu-drawer]");
  if (!toggleBtn || !drawer) return;

  const closeMenu = () => {
    drawer.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  const openMenu = () => {
    drawer.classList.add("is-open");
    toggleBtn.setAttribute("aria-expanded", "true");
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) {
      closeMenu();
      toggleBtn.focus();
    }
  });

  drawer.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (link) closeMenu();
  });
}
