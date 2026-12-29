import { Link } from 'react-router-dom'
import LinkMark from './LinkMark.jsx'
import './Stub.css'

/**
 * Écran placeholder pour un mode pas encore construit.
 * Reprend la couleur du mode et laisse la place au vrai jeu.
 */
export default function Stub({ title, background, color = 'var(--encre)', children }) {
  return (
    <div className="root" style={{ background, color }}>
      <div className="scr stub">
        <LinkMark className="stub__mark" aria-hidden="true" title="" strokeWidth={26} />
        <h1 className="display stub__title">{title}</h1>
        <p className="stub__note">{children ?? 'Bientôt jouable.'}</p>
        <Link to="/" className="quiet stub__back">← Accueil</Link>
      </div>
    </div>
  )
}
