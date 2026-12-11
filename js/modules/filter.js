// ==========================================================
// Filtre des centres de don par type + recherche par ville
// + synchronisation avec l'URL (?type=...&q=...)
// + bouton de réinitialisation
//
// - Les cartes sont dans le HTML : sans JS, tout reste visible.
// - aria-pressed indique le filtre actif.
// - role="status" annonce le résultat aux lecteurs d'écran.
// ==========================================================

const VALID_TYPES = new Set(["tous", "fixe", "hopital", "mobile"]);

export function initFilter() {
  const filter = document.querySelector("[data-filter]");
  if (!filter) return;

  const buttons = filter.querySelectorAll("[data-filter-value]");
  const items = document.querySelectorAll("[data-category]");
  const status = document.querySelector("[data-filter-status]");
  const search = document.querySelector("[data-filter-search]");
  const searchBox = document.querySelector("[data-search-box]");
  const resetBtn = filter.querySelector("[data-filter-reset]");

  const params = new URLSearchParams(window.location.search);
  const initialTypeParam = params.get("type");
  const initialSearchParam = params.get("q") ?? "";

  let currentType = VALID_TYPES.has(initialTypeParam) ? initialTypeParam : "tous";

  if (search) {
    search.value = initialSearchParam;
  }

  function syncUrl() {
    const nextParams = new URLSearchParams(window.location.search);

    if (currentType === "tous") {
      nextParams.delete("type");
    } else {
      nextParams.set("type", currentType);
    }

    const queryText = search ? search.value.trim() : "";
    if (queryText === "") {
      nextParams.delete("q");
    } else {
      nextParams.set("q", queryText);
    }

    const queryString = nextParams.toString();
    const nextUrl = queryString
      ? `${window.location.pathname}?${queryString}`
      : window.location.pathname;

    window.history.replaceState({}, "", nextUrl);
  }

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

    if (resetBtn) {
      resetBtn.hidden = currentType === "tous" && text === "";
    }

    syncUrl();
  }

  // Active un bouton de filtre (et met à jour aria-pressed)
  function selectType(value) {
    currentType = VALID_TYPES.has(value) ? value : "tous";
    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.filterValue === currentType));
    });
    apply();
  }

  filter.hidden = false;
  if (searchBox) searchBox.hidden = false;

  // Délégation d'événement : un seul écouteur pour tous les boutons
  filter.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter-value]");
    if (button) {
      selectType(button.dataset.filterValue);
      return;
    }

    if (event.target.closest("[data-filter-reset]")) {
      if (search) search.value = "";
      selectType("tous");
    }
  });

  if (search) search.addEventListener("input", apply);

  // Applique l'état initial (notamment si ?type=... ou ?q=... est présent dans l'URL)
  selectType(currentType);
}