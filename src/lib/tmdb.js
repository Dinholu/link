/* ===========================================================
   Accès à l'API TMDB.
   La clé vient de .env (VITE_TMDB_API_KEY) — jamais commitée.
   Pour l'instant : recherche + crédits, de quoi alimenter les modes.
   =========================================================== */

const KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE = import.meta.env.VITE_TMDB_BASE ?? 'https://api.themoviedb.org/3'
const IMG = import.meta.env.VITE_TMDB_IMG ?? 'https://image.tmdb.org/t/p'

export function hasKey() {
  return Boolean(KEY)
}

async function get(path, params = {}) {
  if (!KEY) {
    throw new Error('Clé TMDB manquante : copie .env.example vers .env et renseigne VITE_TMDB_API_KEY.')
  }
  const url = new URL(`${BASE}${path}`)
  url.searchParams.set('api_key', KEY)
  url.searchParams.set('language', 'fr-FR')
  for (const [k, v] of Object.entries(params)) {
    if (v != null) url.searchParams.set(k, v)
  }
  const res = await fetch(url)
  if (!res.ok) throw new Error(`TMDB ${res.status} sur ${path}`)
  return res.json()
}

/** URL d'une affiche. size: w92 w154 w185 w342 w500 w780 original */
export function poster(path, size = 'w342') {
  return path ? `${IMG}/${size}${path}` : null
}

/** URL d'une photo de personne. */
export function profile(path, size = 'w185') {
  return path ? `${IMG}/${size}${path}` : null
}

export function searchMovies(query) {
  return get('/search/movie', { query, include_adult: 'false' })
    .then((d) => d.results ?? [])
}

export function searchPeople(query) {
  return get('/search/person', { query, include_adult: 'false' })
    .then((d) => d.results ?? [])
}

/** Détails d'un film (titre, affiche, année…). */
export function movie(id) {
  return get(`/movie/${id}`)
}

/** Casting + équipe d'un film. */
export function movieCredits(id) {
  return get(`/movie/${id}/credits`)
}

/** Films d'une personne (acteur + équipe). */
export function personCredits(id) {
  return get(`/person/${id}/movie_credits`)
}

export function popularMovies(page = 1) {
  return get('/movie/popular', { page }).then((d) => d.results ?? [])
}
