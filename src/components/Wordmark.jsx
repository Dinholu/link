import './Wordmark.css'

/**
 * Le mot "LINK!" en Anton, avec chaque lettre qui surgit.
 * @param {string} color  couleur du texte (défaut jaune)
 * @param {boolean} animated  joue l'apparition lettre par lettre
 */
export default function Wordmark({
  color = 'var(--jaune)',
  animated = true,
  className = '',
  style = {},
}) {
  const letters = ['L', 'i', 'n', 'k', '!']
  return (
    <h1
      className={`display wordmark ${className}`}
      aria-label="Link!"
      style={{ color, ...style }}
    >
      {letters.map((l, i) => (
        <span
          key={i}
          className={animated ? 'wm-ltr' : undefined}
          style={{ '--i': i }}
          aria-hidden="true"
        >
          {l}
        </span>
      ))}
    </h1>
  )
}
