// ==========================================================
// Filtre des centres de don par type + recherche par ville
//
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
  const search = document.querySelector("[data-filter-search]");
  const searchBox = document.querySelector("[data-search-box]");

  let currentType = "tous";

  // Affiche les cartes qui correspondent au type ET au texte recherché
  function apply() {
    const text = search ? search.value.trim().toLowerCase() : "";
    let count = 0;

    items.forEach((item) => {
      const okType = currentType === "tous" || item.dataset.category === currentType;
      const okText = item.textContent.toLowerCase().includes(text);
      item.hidden = !(okType && okText);
      if (!item.hidden) count++;
    });

    const plural = count > 1 ? "s" : "";
    if (status) {
      status.textContent = count === 0
        ? "Aucun centre ne correspond à votre recherche."
        : `${count} centre${plural} affiché${plural}`;
    }
  }

  // Active un bouton de filtre (et met à jour aria-pressed)
  function selectType(value) {
    currentType = value;
    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.filterValue === value));
    });
    apply();
  }

  filter.hidden = false;
  if (searchBox) searchBox.hidden = false;

  // Délégation d'événement : un seul écouteur pour tous les boutons
  filter.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter-value]");
    if (!button) return;
    selectType(button.dataset.filterValue);
  });

  if (search) search.addEventListener("input", apply);
}