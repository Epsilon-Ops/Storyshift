// Codex : index de toutes les entrées (capacités, mouvements, passifs, compétences) de tous les personnages.
// Une entrée est identifiée par son type (kind) et son id : deux entrées de types différents peuvent
// porter le même id. Les liens (links) pointent vers une entrée ; l’index calcule aussi les « référencé par ».
import { characters } from '../characters/index.js'
import { getAbility } from '../data/abilities.js'
import { MOVES } from '../data/moves.js'
import { KINDS } from '../data/mastery.js'

const index = new Map()
const keyOf = (kind, id) => `${kind}/${id}`

function put(kind, id, data) {
  const k = keyOf(kind, id)
  if (!index.has(k)) {
    index.set(k, { kind, id, owners: [], backlinks: [], links: [], mastery: 0, ...data })
  }
  return index.get(k)
}

// Capacités : catalogue générique + capacités de chaque personnage (base et formes).
for (const c of characters) {
  const owned = [...c.abilities, ...c.forms.flatMap((f) => f.abilities)]
  for (const a of owned) {
    const info = getAbility(a.id)
    const e = put('capacite', a.id, {
      name: info.name,
      icon: info.icon,
      summary: info.summary,
      category: a.tags?.join(', ') ?? '',
      mastery: a.mastery ?? 0,
      data: a,
      links: a.links ?? [],
    })
    if (!e.owners.includes(c.id)) e.owners.push(c.id)
  }
  for (const p of c.passives) {
    const e = put('passif', p.id, { name: p.name, icon: 'shield', summary: p.summary, category: p.category ?? '', mastery: p.mastery ?? 0, data: p, links: p.links ?? [] })
    if (!e.owners.includes(c.id)) e.owners.push(c.id)
  }
  for (const s of c.skills) {
    const e = put('competence', s.id, { name: s.name, icon: 'flask', summary: s.summary, category: s.category ?? '', mastery: s.mastery ?? 0, data: s, links: s.links ?? [] })
    if (!e.owners.includes(c.id)) e.owners.push(c.id)
  }
}

// Mouvements : une entrée par mouvement de la base.
for (const m of MOVES) {
  put('mouvement', m.id, {
    name: m.name, icon: 'sword', summary: m.summary, category: m.category, mastery: m.mastery ?? 0,
    data: m, owners: [...(m.owners ?? [])], links: m.links ?? [],
  })
}

// « Référencé par » : pour chaque lien, l’entrée cible garde la trace de qui la cite.
for (const e of index.values()) {
  for (const l of e.links) {
    const target = index.get(keyOf(l.kind, l.id))
    if (target && !target.backlinks.some((b) => b.kind === e.kind && b.id === e.id)) {
      target.backlinks.push({ kind: e.kind, id: e.id, name: e.name })
    }
  }
}

export const KIND_LIST = Object.keys(KINDS)
export const allEntries = () => [...index.values()]
export const getEntry = (kind, id) => index.get(keyOf(kind, id))
export const entriesOfKind = (kind) => [...index.values()].filter((e) => e.kind === kind)
export const ownerOf = (id) => characters.find((c) => c.id === id)
