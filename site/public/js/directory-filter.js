// Filters for the directory tables (shortcodes channels-table and local-groups-table).
// Each [data-directory] block has selects/inputs with data-filter="where|kind|text";
// rows carry data-where and data-kind. No dependencies.
document.querySelectorAll("[data-directory]").forEach((dir) => {
  const where = dir.querySelector('[data-filter="where"]');
  const kind = dir.querySelector('[data-filter="kind"]');
  const text = dir.querySelector('[data-filter="text"]');
  const count = dir.querySelector("[data-count]");
  const rows = Array.from(dir.querySelectorAll("tbody tr"));
  const noun = count ? count.textContent.replace(/^\d+\s*/, "") : "";

  const apply = () => {
    const w = where ? where.value : "";
    const k = kind ? kind.value : "";
    const t = text ? text.value.trim().toLowerCase() : "";
    let shown = 0;
    rows.forEach((row) => {
      const ok =
        (!w || row.dataset.where === w) &&
        (!k || row.dataset.kind === k) &&
        (!t || row.textContent.toLowerCase().includes(t));
      row.hidden = !ok;
      if (ok) shown++;
    });
    if (count) count.textContent = `${shown} ${noun}`;
  };

  [where, kind].forEach((el) => el && el.addEventListener("change", apply));
  if (text) text.addEventListener("input", apply);
});
