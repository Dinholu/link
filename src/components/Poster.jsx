/**
 * Affiche de film ou photo de personne, avec repli coloré si l'image manque.
 * @param {string|null} src  URL de l'image (ou null)
 * @param {string} alt
 * @param {string} fallback  couleur de fond du repli
 * @param {string} ratio     aspect-ratio CSS (défaut 2/3, portrait affiche)
 */
export default function Poster({
  src,
  alt = '',
  fallback = 'var(--ciel)',
  ratio = '2 / 3',
  radius = '8px',
  label = 'Affiche',
  style = {},
}) {
  const base = {
    width: '100%',
    aspectRatio: ratio,
    borderRadius: radius,
    objectFit: 'cover',
    display: 'block',
    ...style,
  }
  if (src) return <img src={src} alt={alt} style={base} loading="lazy" />
  return (
    <div
      aria-label={alt || label}
      style={{
        ...base,
        background: fallback,
        color: 'var(--encre)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 14,
        fontWeight: 700,
      }}
    >
      {label}
    </div>
  )
}
