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

// Cache la fiche et affiche le message « Centre introuvable »
function showMissing(page) {
  page.hidden = true;
  document.querySelector("[data-centre-missing]").hidden = false;
  setText("nom", "Centre introuvable");
  document.title = "Centre introuvable | Goutte de Vie";
}

// Remplit les liens vers le centre précédent et le centre suivant
function renderNav(centres, index) {
  const nav = document.querySelector("[data-centre-nav]");
  if (!nav) return;

  const previous = centres.at(index - 1); // pour le 1er centre : le dernier
  const next = centres.at((index + 1) % centres.length); // après le dernier : le 1er

  for (const [key, target] of [["previous", previous], ["next", next]]) {
    const link = nav.querySelector(`[data-nav="${key}"]`);
    link.href = `centre.html?id=${encodeURIComponent(target.id)}`;
    link.querySelector("[data-nav-name]").textContent = target.nom;
  }
  nav.hidden = false;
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
    const index = centres.findIndex((item) => item.id === id);

    if (index === -1) {
      showMissing(page);
      return;
    }

    render(page, centres[index]);
    renderNav(centres, index);
  } catch (error) {
    console.error("Impossible de charger les centres :", error);
  }
}
