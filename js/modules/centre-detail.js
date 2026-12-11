// ==========================================================
// Page de détail : affiche le centre demandé dans l'URL
// Exemple : centre.html?id=el-menzah
// - Les données viennent de data/centres.json (fetch).
// - Sans JS (ou sans id), la page affiche le contenu HTML
//   par défaut : elle reste utilisable.
// - textContent (et non innerHTML) : pas de risque d'injection.
// ==========================================================

// Remplit tous les éléments marqués data-field="…" (dans toute la page)
function setText(name, value) {
  document.querySelectorAll(`[data-field="${name}"]`).forEach((element) => {
    element.textContent = value;
  });
}

// Recrée la liste des groupes sanguins recherchés
function renderBesoins(page, besoins) {
  const list = page.querySelector("[data-field='besoins']");
  list.replaceChildren(); // vide la liste

  besoins.forEach((groupe) => {
    const item = document.createElement("li");
    item.className = "badge badge--blood";
    item.textContent = groupe;
    list.append(item);
  });
}

function render(page, centre) {
  document.title = `${centre.nom} | Goutte de Vie`;

  const fields = ["nom", "typeLabel", "ville", "description", "details", "adresse", "horaires", "acces"];
  fields.forEach((name) => setText(name, centre[name]));

  renderBesoins(page, centre.besoins);

  // Image : on met à jour la source WebP et l'image de secours
  const path = `assets/images/${centre.image}`;
  page.querySelector("[data-field='image-source']").srcset = `${path}-400.webp 400w, ${path}-800.webp 800w`;
  const img = page.querySelector("[data-field='image']");
  img.src = `${path}-800.jpg`;
  img.alt = centre.alt;

  // Le bouton de rendez-vous pré-sélectionne ce centre dans le formulaire
  const link = page.querySelector("[data-field='rendez-vous']");
  link.href = `rendez-vous.html?centre=${encodeURIComponent(centre.id)}`;
}

export async function initCentreDetail() {
  const page = document.querySelector("[data-centre]");
  if (!page) return;

  const id = new URLSearchParams(window.location.search).get("id");
  if (!id) return; // on garde le contenu par défaut

  try {
    const response = await fetch("data/centres.json");
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);

    const centres = await response.json();
    const centre = centres.find((item) => item.id === id);

    if (centre) render(page, centre);
  } catch (error) {
    console.error("Impossible de charger les centres :", error);
  }
}
