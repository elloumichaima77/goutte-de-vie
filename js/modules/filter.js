// ==========================================================
// Filtre des centres de don par type
// - Les cartes sont dans le HTML : sans JS, tout reste visible.
// - aria-pressed indique le filtre actif.
// - role="status" annonce le résultat aux lecteurs d'écran.
// ==========================================================

export function initFilter() {
  const filter = document.querySelector("[data-filter]");
  if (!filter) return;

  const buttons = filter.querySelectorAll("[data-filter-value]");
  const items = document.querySelectorAll("[data-category]");
  const status = document.querySelector("[data-filter-status]");

  filter.hidden = false;

  // Délégation d'événement : un seul écouteur pour tous les boutons
  filter.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter-value]");
    if (!button) return;

    const value = button.dataset.filterValue;

    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn === button));
    });

    let count = 0;
    items.forEach((item) => {
      const visible = value === "tous" || item.dataset.category === value;
      item.hidden = !visible;
      if (visible) count++;
    });

    const plural = count > 1 ? "s" : "";
    status.textContent = `${count} centre${plural} affiché${plural}`;
  });
}
