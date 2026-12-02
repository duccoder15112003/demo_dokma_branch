// Province dropdown filter for Distribution Network table (Slide 14)

export function initDistributorTable() {
  const select = document.querySelector("[data-province-filter]");
  const rows = document.querySelectorAll("[data-province-row]");
  const emptyRow = document.querySelector("[data-province-empty]");
  if (!select || !rows.length) return;

  const filterRows = () => {
    const chosen = select.value;
    let visible = 0;

    rows.forEach((row) => {
      const province = row.getAttribute("data-province-row") || "";
      const match = chosen === "all" || province === chosen;
      row.hidden = !match;
      if (match) visible += 1;
    });

    if (emptyRow) {
      emptyRow.hidden = visible > 0;
    }
  };

  select.addEventListener("change", filterRows);
}
