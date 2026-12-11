# Goutte de Vie

Site d'information sur le **don du sang** en Tunisie (projet d'intégration web) : trouver un centre de don, comprendre comment se passe un don et prendre rendez-vous.
Les centres sont **fictifs** et les informations médicales sont données **à titre indicatif**.
Le site utilise uniquement HTML5, CSS3 et JavaScript natif (ES modules), sans framework ni backend.

## Lancer le projet

Les ES modules et `fetch()` **ne fonctionnent pas** en ouvrant le fichier par double-clic (`file://`).
Il faut un petit serveur local :

- VS Code : extension **Live Server**, puis clic droit sur `index.html` › *Open with Live Server* ;
- ou dans un terminal : `python -m http.server`, puis ouvrir http://localhost:8000.

## Pages

| Page | Rôle | Points techniques |
|---|---|---|
| `index.html` | Accueil | bannière, chiffres clés, atouts, centres à la une (container query) |
| `centres.html` | Liste (8 cartes) | grille auto-adaptative, filtre par type, `role="status"` |
| `centre.html` | Détail | `?id=…` + `fetch` de `data/centres.json`, 3 mises en page |
| `don.html` | Le don étape par étape | frise (compteurs CSS), FAQ `<details>` sans JS |
| `rendez-vous.html` | Formulaire | validation accessible, `aria-invalid`, `aria-describedby` |

## Arborescence

```
goutte-de-vie/
├── index.html, centres.html, centre.html, don.html, rendez-vous.html
├── css/
│   ├── main.css            ← ordre des couches + imports
│   ├── base/               ← reset, tokens (2 niveaux), styles de base
│   ├── layout/             ← conteneur, sections, grilles de page
│   ├── components/         ← 1 fichier = 1 composant BEM (14 composants)
│   └── utilities.css
├── js/
│   ├── main.js             ← point d'entrée (type="module")
│   └── modules/            ← theme, menu, filter, form, centre-detail
├── data/centres.json       ← contenus de la page détail
└── assets/
    ├── images/             ← illustrations 400w / 800w en WebP + JPG
    └── icons/              ← sprite SVG + favicon
```

## Équipe

| Membre | Partie |
|---|---|
| Chaima | dépôt, design system, accueil (bannière, chiffres clés, atouts) |
| Kmar | en-tête, menu mobile, mode clair/sombre, formulaire de rendez-vous |
| Baya | liste des centres, cartes, filtre, fil d'Ariane, illustrations |
| Eya | fiche d'un centre, données JSON, étapes du don, FAQ |

## Crédits

Illustrations originales créées pour le projet (voir le rapport d'intégration de l'IA). Icônes : sprite SVG maison.
