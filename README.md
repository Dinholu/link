# Link!

**Deux films. Un lien caché.**

Un jeu sur les connexions entre films — le troisième de la famille **Clap!** / **Zap!**.

## Les modes

- **La chaîne** — relie deux films de bout en bout en passant par leurs acteurs et réalisateurs. Moins de maillons, plus de points.
- **Le lien du jour** — quatre films, un intrus. Écarte-le, puis trouve le lien. Un puzzle par jour, à partager.
- **Le duo** — deux films, quatre réponses en QCM. Réponds vite.

## Stack

- [Vite](https://vite.dev/) + React + React Router
- Données : [TMDB](https://www.themoviedb.org/)

## Démarrer

```bash
npm install
cp .env.example .env   # puis renseigne VITE_TMDB_API_KEY
npm run dev
```

## Design

Identité et maquettes des écrans (logo, couleurs, typo, versions mobile + desktop) :
canvas Claude « Identité du jeu Link! ».

### Design system

| Couleur     | Hex       | Usage                      |
|-------------|-----------|----------------------------|
| Vert salle  | `#00573f` | fond d'accueil             |
| Encre       | `#06281f` | textes, boutons            |
| Rose        | `#ffb3c7` | film A · la chaîne         |
| Ciel        | `#8fd0ff` | film B · le lien du jour   |
| Jaune       | `#ffd93b` | wordmark · lien trouvé     |
| Tomate      | `#ff5a3d` | le duo                     |

Typo : **Anton** (titres, noms, scores — en capitales) + **Inter** (le reste).

## État

Squelette en place : design system, logo animé, routing, accueil, et les écrans de jeu en placeholder. Reste à construire la logique de chaque mode (recherche TMDB, graphe de connexions + plus court chemin pour la chaîne, génération du puzzle du jour).
