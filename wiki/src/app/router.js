// Routage par hash, partageable et compatible avec le bouton retour du navigateur.
//   #/personnages                              galerie
//   #/personnages/<id>                         fiche, Base Form
//   #/personnages/<id>/<forme>                 fiche d’une forme
//   #/personnages/<id>/<forme>?onglet=capacites&capacite=<capacité>
//   #/lieux, #/evenements, #/objets, #/matchups
import { useCallback, useEffect, useState } from 'react'

export const SECTIONS = [
  { slug: 'personnages', label: 'Personnages', icon: 'star' },
  { slug: 'lieux', label: 'Lieux', icon: 'eye' },
  { slug: 'evenements', label: 'Événements', icon: 'bolt' },
  { slug: 'objets', label: 'Objets', icon: 'flask' },
  { slug: 'matchups', label: 'Matchups', icon: 'sword' },
  { slug: 'capacites', label: 'Codex', icon: 'fire' },
]

// Onglets d’une fiche personnage. Statistiques, capacités et combat dépendent de la forme affichée.
export const CHARACTER_TABS = [
  { id: 'apercu', label: 'Aperçu' },
  { id: 'statistiques', label: 'Statistiques' },
  { id: 'capacites', label: 'Capacités & combat' },
  { id: 'personnalite', label: 'Personnalité' },
  { id: 'relations', label: 'Relations' },
  { id: 'parcours', label: 'Histoires' },
  { id: 'dossier', label: 'Dossier' },
]

const DEFAULT_SECTION = 'personnages'
const BASE_FORM = 'base'
const DEFAULT_TAB = 'apercu'

export function parseHash(hash = '') {
  const [path = '', query = ''] = hash.replace(/^#\/?/, '').split('?')
  let parts = []
  try {
    parts = path.split('/').filter(Boolean).map(decodeURIComponent)
  } catch {
    parts = []
  }
  const [slug, id, form] = parts
  const params = new URLSearchParams(query)
  return {
    section: SECTIONS.some((s) => s.slug === slug) ? slug : DEFAULT_SECTION,
    id: id ?? null,
    form: form ?? BASE_FORM,
    tab: params.get('onglet') ?? DEFAULT_TAB,
    ability: params.get('capacite'),
    sub: params.get('sous'),
  }
}

export function buildHash({ section = DEFAULT_SECTION, id, form, tab, ability, sub } = {}) {
  const parts = [section]
  if (id) parts.push(id)
  if (id && form && form !== BASE_FORM) parts.push(form)

  const params = new URLSearchParams()
  if (id && tab && tab !== DEFAULT_TAB) params.set('onglet', tab)
  if (id && ability) params.set('capacite', ability)
  if (id && sub && sub !== 'capacites') params.set('sous', sub)
  const qs = params.toString()

  return `#/${parts.map(encodeURIComponent).join('/')}${qs ? `?${qs}` : ''}`
}

// Hook : renvoie [route, go]. go(partial) change de page ; les champs absents repartent de zéro.
export function useRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash))

  useEffect(() => {
    const sync = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const go = useCallback((next) => {
    window.location.hash = buildHash(next)
  }, [])

  return [route, go]
}
