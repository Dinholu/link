/* ===========================================================
   Puzzles de "La chaîne" — paires départ / arrivée curatées.
   `id` = identifiant TMDB du film. `objectif` = nombre de maillons
   visé (chaîne courte connue à la main).

   Objectifs vérifiés par un BFS hors-ligne sur les crédits TMDB
   (top casting) : chaque valeur est un plus court chemin réellement
   atteignable. Le graphe + BFS embarqués restent à faire pour calculer
   le par à la volée et ouvrir des paires aléatoires.
   =========================================================== */

export const CHAINE_PUZZLES = [
  {
    depart: { id: 597, titre: 'Titanic', annee: 1997 },
    arrivee: { id: 374720, titre: 'Dunkerque', annee: 2017 },
    objectif: 2, // DiCaprio → Nolan
  },
  {
    depart: { id: 98, titre: 'Gladiator', annee: 2000 },
    arrivee: { id: 157336, titre: 'Interstellar', annee: 2014 },
    objectif: 2, // Ridley Scott → Matt Damon (The Martian)
  },
  {
    depart: { id: 680, titre: 'Pulp Fiction', annee: 1994 },
    arrivee: { id: 155, titre: 'The Dark Knight', annee: 2008 },
    objectif: 2, // Tarantino → Tommy Lister Jr.
  },
  {
    depart: { id: 13, titre: 'Forrest Gump', annee: 1994 },
    arrivee: { id: 603, titre: 'Matrix', annee: 1999 },
    objectif: 2, // Tom Hanks → Keanu Reeves
  },
]

/** Un puzzle au hasard. */
export function puzzleAuHasard() {
  return CHAINE_PUZZLES[Math.floor(Math.random() * CHAINE_PUZZLES.length)]
}
