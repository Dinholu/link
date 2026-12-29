import { useId } from 'react'
import './LinkMark.css'

/**
 * Le logo de Link! : deux maillons arrondis emboîtés.
 * Réutilisé partout — logo, transition, signal de victoire.
 *
 * @param {string} colorA  couleur du maillon de gauche (défaut rose)
 * @param {string} colorB  couleur du maillon de droite (défaut ciel)
 * @param {boolean} animated  joue le "s'écartent puis s'emboîtent"
 * @param {number} strokeWidth  épaisseur du trait (défaut 24)
 */
export default function LinkMark({
  colorA = 'var(--rose)',
  colorB = 'var(--ciel)',
  animated = true,
  strokeWidth = 24,
  title = 'Deux maillons emboîtés',
  className = '',
  ...rest
}) {
  const id = useId().replace(/:/g, '')
  const aCls = animated ? 'lm-a' : ''
  const bCls = animated ? 'lm-b' : ''
  return (
    <svg
      className={`link-mark ${className}`}
      viewBox="0 0 340 130"
      fill="none"
      strokeWidth={strokeWidth}
      role="img"
      aria-label={title}
      {...rest}
    >
      <defs>
        <clipPath id={id}>
          <rect x="100" y="-10" width="140" height="75" />
        </clipPath>
      </defs>
      <rect className={aCls} x="15" y="15" width="180" height="100" rx="50" stroke={colorA} />
      <rect className={bCls} x="145" y="15" width="180" height="100" rx="50" stroke={colorB} />
      {/* On repasse le maillon A par-dessus B, à travers le clip : effet tissé */}
      <g clipPath={`url(#${id})`}>
        <rect className={aCls} x="15" y="15" width="180" height="100" rx="50" stroke={colorA} />
      </g>
    </svg>
  )
}
