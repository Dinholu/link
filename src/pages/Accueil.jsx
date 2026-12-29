import { Link } from 'react-router-dom'
import LinkMark from '../components/LinkMark.jsx'
import Wordmark from '../components/Wordmark.jsx'
import { MODES } from '../modes.js'
import './Accueil.css'

const Arrow = () => (
  <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
       style={{ flex: '0 0 auto' }}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export default function Accueil() {
  return (
    <div className="root" style={{ background: 'var(--vert-salle)', color: 'var(--blanc)' }}>
      <div className="scr home">
        <div className="home__hero">
          <LinkMark className="home__sy" aria-hidden="true" title="" />
          <Wordmark className="home__logo" />
          <p className="home__tag">Deux films. Un lien caché.</p>
        </div>

        <nav className="home__modes">
          {MODES.map((m, i) => (
            <Link
              key={m.key}
              to={m.path}
              className="fmt pop"
              style={{ '--i': 4 + i * 2, background: m.color, color: 'var(--encre)' }}
            >
              <span className="fmt__text">
                <span className="display fmt__title">{m.title}</span>
                <span className="fmt__sub">{m.subtitle}</span>
              </span>
              <Arrow />
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
