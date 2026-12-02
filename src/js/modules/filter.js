// Reusable chip-based filter for Products (age), Certifications (scope), and News (category)

export function initChipFilters() {
  const groups = document.querySelectorAll("[data-filter-group]");
  if (!groups.length) return;

  groups.forEach((group) => {
    const groupName = group.getAttribute("data-filter-group");
    const buttons = group.querySelectorAll("[data-filter-value]");
    const items = document.querySelectorAll(`[data-filter-item="${groupName}"]`);
    const emptyState = document.querySelector(`[data-filter-empty="${groupName}"]`);

    if (!buttons.length || !items.length) return;

    const applyFilter = (selected) => {
      let visibleCount = 0;

      buttons.forEach((btn) => {
        const isSelected = btn.getAttribute("data-filter-value") === selected;
        btn.setAttribute("aria-pressed", String(isSelected));
        btn.classList.toggle("chip--active", isSelected);
      });

      items.forEach((item) => {
        const categories = (item.getAttribute("data-filter-tags") || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        const match = selected === "all" || categories.includes(selected);
        item.hidden = !match;
        if (match) visibleCount += 1;
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFilter(btn.getAttribute("data-filter-value") || "all");
      });
    });
  });
}
