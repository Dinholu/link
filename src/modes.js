/* Les trois modes de jeu de Link!, dans l'ordre d'affichage à l'accueil. */
export const MODES = [
  {
    key: 'chaine',
    path: '/chaine',
    title: 'La chaîne',
    subtitle: 'Relie deux films en passant par leurs acteurs et réalisateurs.',
    color: 'var(--rose)',
  },
  {
    key: 'jour',
    path: '/jour',
    title: 'Le lien du jour',
    subtitle: 'Quatre films, un intrus. Un puzzle par jour.',
    color: 'var(--ciel)',
  },
  {
    key: 'duo',
    path: '/duo',
    title: 'Le duo',
    subtitle: 'Deux films, quatre réponses. Réponds vite.',
    color: 'var(--tomate)',
  },
]

export const modeByKey = Object.fromEntries(MODES.map((m) => [m.key, m]))
