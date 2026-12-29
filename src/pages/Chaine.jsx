import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import LinkMark from '../components/LinkMark.jsx'
import Poster from '../components/Poster.jsx'
import * as tmdb from '../lib/tmdb.js'
import { puzzleAuHasard } from '../data/chainePuzzles.js'
import './Chaine.css'

const norm = (s) =>
  (s || '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

/* ---- Extraction des données TMDB ---- */

// Acteurs + réalisateurs d'un film (réals d'abord), dédoublonnés.
function peopleOfFilm(credits) {
  const directors = (credits.crew || [])
    .filter((c) => c.job === 'Director')
    .map((p) => ({ id: p.id, name: p.name, role: 'réalisateur', img: p.profile_path, rank: 0 }))
  const cast = (credits.cast || [])
    .slice(0, 30)
    .map((p, i) => ({ id: p.id, name: p.name, role: 'acteur', img: p.profile_path, rank: 1 + i }))
  const seen = new Set()
  return [...directors, ...cast].filter((p) => {
    if (seen.has(p.id)) return false
    seen.add(p.id)
    return true
  })
}

// Films où la personne a joué ou qu'elle a réalisés, triés par popularité.
function filmsOfPerson(credits) {
  const acted = (credits.cast || []).map((m) => ({ ...m, role: 'acteur' }))
  const directed = (credits.crew || [])
    .filter((c) => c.job === 'Director')
    .map((m) => ({ ...m, role: 'réalisateur' }))
  const seen = new Set()
  return [...directed, ...acted]
    .filter((m) => {
      if (!m.id || seen.has(m.id)) return false
      seen.add(m.id)
      return true
    })
    .map((m) => ({
      id: m.id,
      title: m.title,
      year: (m.release_date || '').slice(0, 4),
      role: m.role,
      poster: m.poster_path,
      pop: m.popularity || 0,
    }))
    .sort((a, b) => b.pop - a.pop)
}

export default function Chaine() {
  if (!tmdb.hasKey()) {
    return (
      <div className="root" style={{ background: 'var(--rose)', color: 'var(--encre)' }}>
        <div className="scr" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
          <h1 className="display" style={{ fontSize: 52 }}>La chaîne</h1>
          <p style={{ fontSize: 18, fontWeight: 600, maxWidth: '34ch' }}>
            Clé TMDB manquante. Copie <code>.env.example</code> vers <code>.env</code> et renseigne{' '}
            <code>VITE_TMDB_API_KEY</code>, puis relance <code>npm run dev</code>.
          </p>
          <Link to="/" className="quiet" style={{ paddingLeft: 0 }}>← Accueil</Link>
        </div>
      </div>
    )
  }
  return <Jeu />
}

function Jeu() {
  const [puzzle] = useState(puzzleAuHasard)
  const [chain, setChain] = useState([]) // { kind:'film'|'person', ... }
  const [target, setTarget] = useState(null)
  const [query, setQuery] = useState('')
  const [options, setOptions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const filmPeople = useRef(new Map())
  const personFilms = useRef(new Map())

  const last = chain[chain.length - 1]
  const step = last?.kind === 'film' ? 'person' : 'film'
  const won = last?.kind === 'film' && target && last.id === target.id
  const maillons = chain.filter((x) => x.kind === 'film').length - 1

  // Démarrage : charge les affiches du départ et de l'arrivée.
  useEffect(() => {
    let alive = true
    setLoading(true)
    Promise.all([tmdb.movie(puzzle.depart.id), tmdb.movie(puzzle.arrivee.id)])
      .then(([dep, arr]) => {
        if (!alive) return
        setTarget({ id: arr.id, title: arr.title, year: (arr.release_date || '').slice(0, 4), poster: arr.poster_path })
        setChain([{ kind: 'film', id: dep.id, title: dep.title, year: (dep.release_date || '').slice(0, 4), poster: dep.poster_path }])
      })
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false))
    return () => { alive = false }
  }, [puzzle])

  // Charge les options (personnes ou films) à chaque étape.
  useEffect(() => {
    if (!last || won) return
    let alive = true
    setError(null)
    if (step === 'person') {
      const cached = filmPeople.current.get(last.id)
      if (cached) { setOptions(cached); return }
      setLoading(true)
      tmdb.movieCredits(last.id)
        .then((c) => { if (!alive) return; const p = peopleOfFilm(c); filmPeople.current.set(last.id, p); setOptions(p) })
        .catch((e) => alive && setError(e.message))
        .finally(() => alive && setLoading(false))
    } else {
      const cached = personFilms.current.get(last.id)
      if (cached) { setOptions(cached); return }
      setLoading(true)
      tmdb.personCredits(last.id)
        .then((c) => { if (!alive) return; const f = filmsOfPerson(c); personFilms.current.set(last.id, f); setOptions(f) })
        .catch((e) => alive && setError(e.message))
        .finally(() => alive && setLoading(false))
    }
    return () => { alive = false }
  }, [last, step, won])

  // Films déjà présents dans la chaîne (à masquer des suggestions).
  const chainFilmIds = useMemo(
    () => new Set(chain.filter((x) => x.kind === 'film').map((x) => x.id)),
    [chain],
  )

  const suggestions = useMemo(() => {
    const q = norm(query)
    let list = options
    if (step === 'film') list = list.filter((f) => !chainFilmIds.has(f.id))
    if (q) list = list.filter((o) => norm(step === 'person' ? o.name : o.title).includes(q))
    return list.slice(0, 8)
  }, [options, query, step, chainFilmIds])

  function pickPerson(p) {
    setChain((c) => [...c, { kind: 'person', id: p.id, name: p.name, role: p.role, img: p.img }])
    setQuery('')
  }
  function pickFilm(f) {
    setChain((c) => [...c, { kind: 'film', id: f.id, title: f.title, year: f.year, poster: f.poster }])
    setQuery('')
  }
  function defaire() {
    if (chain.length <= 1) return
    setChain((c) => c.slice(0, -1))
    setQuery('')
  }

  if (error) {
    return (
      <div className="root" style={{ background: 'var(--rose)', color: 'var(--encre)' }}>
        <div className="scr" style={{ display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'center' }}>
          <h1 className="display" style={{ fontSize: 48 }}>Oups</h1>
          <p style={{ fontWeight: 600 }}>{error}</p>
          <Link to="/" className="quiet" style={{ paddingLeft: 0 }}>← Accueil</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="root" style={{ background: 'var(--rose)', color: 'var(--encre)' }}>
      <div className="scr chaine">
        <header className="chaine__head">
          <h1 className="display chaine__title">La chaîne</h1>
          <span className="chaine__count">
            <span className="display chaine__num">{maillons}</span>
            <span className="chaine__obj"> / {puzzle.objectif} visé</span>
          </span>
        </header>

        <div className="chaine__links">
          {chain.map((item, i) => (
            <div key={i} className="chaine__node">
              {i > 0 && <span className="chaine__bar" aria-hidden="true" />}
              {item.kind === 'film' ? (
                <FilmCard film={item} tag={i === 0 ? 'Départ' : undefined} />
              ) : (
                <PersonPill person={item} />
              )}
            </div>
          ))}

          {!won && (
            <div className="chaine__node">
              <span className="chaine__bar chaine__bar--dotted" aria-hidden="true" />
              <div className="chaine__search up1">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    step === 'person'
                      ? `Acteur ou réalisateur de « ${last?.title} »`
                      : `Un film avec ${last?.name}`
                  }
                  aria-label={step === 'person' ? 'Chercher un acteur ou réalisateur' : 'Chercher un film'}
                  className="chaine__input"
                  autoFocus
                />
                <ul className="chaine__sugs">
                  {loading && <li className="chaine__empty">Chargement…</li>}
                  {!loading && suggestions.length === 0 && (
                    <li className="chaine__empty">Rien à proposer — essaie autre chose.</li>
                  )}
                  {!loading && suggestions.map((o) =>
                    step === 'person' ? (
                      <li key={o.id}>
                        <button className="chaine__sug" onClick={() => pickPerson(o)}>
                          <span>{o.name}</span>
                          <span className="chaine__role">{o.role}</span>
                        </button>
                      </li>
                    ) : (
                      <li key={o.id}>
                        <button
                          className={`chaine__sug${o.id === target?.id ? ' chaine__sug--goal' : ''}`}
                          onClick={() => pickFilm(o)}
                        >
                          <span>{o.title}</span>
                          <span className="chaine__role">{o.year}{o.id === target?.id ? ' · arrivée !' : ''}</span>
                        </button>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </div>
          )}

          {!won && target && (
            <div className="chaine__node">
              <span className="chaine__bar chaine__bar--dotted" aria-hidden="true" />
              <FilmCard film={target} tag="Arrivée" dim />
            </div>
          )}
        </div>

        {won ? (
          <div className="chaine__win up1">
            <LinkMark className="chaine__winmark" aria-hidden="true" title="" strokeWidth={26} />
            <div>
              <p className="display chaine__wintitle">Lien trouvé !</p>
              <p className="chaine__winsub">
                Relié en {maillons} maillon{maillons > 1 ? 's' : ''} — objectif {puzzle.objectif}.
              </p>
            </div>
            <div className="chaine__winbtns">
              <Link to="/chaine" reloadDocument className="btn btn--encre">Rejouer</Link>
              <Link to="/" className="quiet">Accueil</Link>
            </div>
          </div>
        ) : (
          <footer className="chaine__foot">
            <p className="chaine__hint">Moins de maillons, plus de points.</p>
            <button className="quiet" onClick={defaire} disabled={chain.length <= 1} style={{ padding: 0 }}>
              Défaire
            </button>
          </footer>
        )}
      </div>
    </div>
  )
}

function FilmCard({ film, tag, dim }) {
  return (
    <div className={`chaine__film${dim ? ' chaine__film--dim' : ''}`}>
      <div className="chaine__pw">
        <Poster src={tmdb.poster(film.poster, 'w185')} alt={film.title} fallback="var(--ciel)" />
        {tag && <span className="chaine__tag">{tag}</span>}
      </div>
      <div>
        <strong className="chaine__ftitle">{film.title}</strong>
        {film.year && <span className="chaine__fyear">{film.year}</span>}
      </div>
    </div>
  )
}

function PersonPill({ person }) {
  return (
    <div className="chaine__who pop">
      {person.name}
      <span className="chaine__whorole">{person.role}</span>
    </div>
  )
}
