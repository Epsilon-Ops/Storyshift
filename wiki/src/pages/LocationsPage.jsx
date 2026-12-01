import { useMemo, useState } from 'react'
import { locations } from '../data/locations.js'
import { characters, getCharacter } from '../characters/index.js'
import { events } from '../data/events.js'
import { objects } from '../data/objects.js'
import { pick } from '../utils/lookup.js'
import PageHero from '../layout/PageHero.jsx'
import Panel from '../layout/Panel.jsx'
import TagList from '../components/TagList.jsx'

// Échelle des lieux, du plus vaste au plus petit. `theme` donne l’ambiance du niveau ; `icon` l’emblème.
export const TYPES = {
  Multivers: { icon: '🌌', theme: 'multivers' },
  Univers: { icon: '🌀', theme: 'univers' },
  Espace: { icon: '☄️', theme: 'espace' },
  Planète: { icon: '🪐', theme: 'planete' },
  Océan: { icon: '🌊', theme: 'ocean' },
  Continent: { icon: '🗺️', theme: 'continent' },
  Pays: { icon: '🏳️', theme: 'pays' },
  Paysage: { icon: '🏞️', theme: 'paysage' },
  Ville: { icon: '🏙️', theme: 'ville' },
  Zone: { icon: '📍', theme: 'zone' },
  'Sous-zone': { icon: '🔸', theme: 'zone' },
  Quartier: { icon: '🏘️', theme: 'quartier' },
}
const typeOf = (t) => TYPES[t] ?? { icon: '📍', theme: 'zone' }

const byId = Object.fromEntries(locations.map((l) => [l.id, l]))
const childrenOf = (id) => locations.filter((l) => l.parent === id)
const ROOTS = locations.filter((l) => !l.parent)

// Chemin complet, de la racine jusqu’au lieu.
function pathOf(id) {
  const chain = []
  let cur = byId[id]
  while (cur && !chain.includes(cur)) {
    chain.unshift(cur)
    cur = cur.parent ? byId[cur.parent] : undefined
  }
  return chain
}

// Un lieu est lié à un personnage s’il le cite, ou si un de ses points d’intérêt, ou un lieu en dessous, le cite.
function linkedTo(loc, charId) {
  if (!charId) return true
  if (loc.characters.includes(charId)) return true
  if (loc.pois.some((p) => p.characters.includes(charId))) return true
  return childrenOf(loc.id).some((c) => linkedTo(c, charId))
}

// Position d’un élément sur la carte, en pourcentage. Si aucune position n’est donnée, une grille
// régulière est calculée (décalée de façon stable pour un rendu organique).
function layout(items, given = (x) => x) {
  const n = items.length
  const cols = Math.max(1, Math.ceil(Math.sqrt(n)))
  const rows = Math.max(1, Math.ceil(n / cols))
  return items.map((item, i) => {
    const g = given(item)
    if (g) return { item, x: g.x, y: g.y }
    const col = i % cols
    const row = Math.floor(i / cols)
    const jitter = ((item.id.length * 37 + i * 17) % 11) - 5
    return {
      item,
      x: ((col + 0.5) / cols) * 84 + 8 + jitter * 0.3,
      y: ((row + 0.5) / rows) * 74 + 13 + jitter * 0.4,
    }
  })
}

export default function LocationsPage() {
  const [path, setPath] = useState([]) // ids des lieux ouverts, du plus vaste au plus précis
  const [charId, setCharId] = useState('')
  const [poiId, setPoiId] = useState(null)

  const currentId = path[path.length - 1] ?? null
  const current = currentId ? byId[currentId] : null
  const children = useMemo(() => (current ? childrenOf(current.id) : ROOTS), [current])
  const theme = current ? typeOf(current.type).theme : 'racine'
  const placed = layout(children, (c) => (c.x != null ? { x: c.x, y: c.y } : null))
  const pois = current?.pois ?? []
  const selectedPoi = pois.find((p) => p.id === poiId) ?? null

  const open = (id) => { setPath((p) => [...p, id]); setPoiId(null) }
  const up = (depth) => { setPath((p) => p.slice(0, depth)); setPoiId(null) }
  const focusChar = getCharacter(charId)

  return (
    <>
      <PageHero
        eyebrow="Cartographie · 03"
        title="Lieux"
        subtitle="Ouvrez un dossier pour descendre d’un niveau. Chaque carte ne montre que ce qui se trouve à l’intérieur du lieu ouvert."
      />

      <div className="cosmos-toolbar">
        <nav className="crumbs" aria-label="Emplacement">
          <button onClick={() => up(0)} aria-current={!current ? 'location' : undefined}>Multivers</button>
          {path.map((id, i) => (
            <span key={id}>
              <span className="crumbs__sep">›</span>
              <button onClick={() => up(i + 1)} aria-current={i === path.length - 1 ? 'location' : undefined}>
                {byId[id].name}
              </button>
            </span>
          ))}
        </nav>

        <label className="char-filter">
          <span>Voir le lien avec</span>
          <select value={charId} onChange={(e) => setCharId(e.target.value)}>
            <option value="">Tous les lieux</option>
            {characters.map((c) => <option key={c.id} value={c.id}>{c.firstName} {c.lastName}</option>)}
          </select>
        </label>
      </div>

      <div className="cosmos-layout">
        <section className={`cosmos cosmos--${theme}`} key={currentId ?? 'root'} aria-label={current ? current.name : 'Multivers'}>
          <span className="cosmos__veil" aria-hidden="true" />

          {current && (
            <button className="cosmos__up" onClick={() => up(path.length - 1)}>← Remonter</button>
          )}

          {placed.map(({ item, x, y }) => {
            const t = typeOf(item.type)
            const dim = !linkedTo(item, charId)
            const count = childrenOf(item.id).length
            return (
              <button
                key={item.id}
                className={`place ${dim ? 'is-dim' : ''}`}
                style={{ left: `${x}%`, top: `${y}%` }}
                onClick={() => open(item.id)}
                title={item.description}
              >
                <span className="place__gem" aria-hidden="true"><span>{t.icon}</span></span>
                <span className="place__name">{item.name}</span>
                <span className="place__meta">{item.type}{count ? ` · ${count}` : ''}</span>
              </button>
            )
          })}

          {pois.map((p, i) => {
            const x = p.x ?? 14 + ((i * 29) % 70)
            const y = p.y ?? 84 - ((i * 13) % 20)
            const dim = charId && !p.characters.includes(charId)
            return (
              <button
                key={p.id}
                className={`poi ${p.kind === 'Monument' ? 'is-monument' : ''} ${poiId === p.id ? 'is-selected' : ''} ${dim ? 'is-dim' : ''}`}
                style={{ left: `${x}%`, top: `${y}%` }}
                onClick={() => setPoiId(p.id)}
                aria-pressed={poiId === p.id}
              >
                <span className="poi__star" aria-hidden="true">{p.kind === 'Monument' ? '🏛️' : '⭐'}</span>
                <span className="poi__name">{p.name}</span>
              </button>
            )
          })}

          {children.length === 0 && pois.length === 0 && (
            <p className="cosmos__empty">Rien d’autre n’est recensé à cet endroit.</p>
          )}
        </section>

        <LevelDetail
          level={current}
          selectedPoi={selectedPoi}
          onClosePoi={() => setPoiId(null)}
          focusChar={focusChar}
          pois={pois}
          onPoi={setPoiId}
        />
      </div>
    </>
  )
}

// Fiche du niveau courant : description, points d’intérêt, événements et objets. Vide à la racine.
function LevelDetail({ level, selectedPoi, onClosePoi, focusChar, pois, onPoi }) {
  if (selectedPoi) {
    return (
      <Panel accent className="cosmos-detail">
        <span className="badge">{selectedPoi.kind === 'Monument' ? '🏛️' : '⭐'} {selectedPoi.kind}</span>
        <h2 className="detail-title">{selectedPoi.name}</h2>
        <p className="prose">{selectedPoi.description}</p>
        <TagList title="Personnages" items={pick(characters, selectedPoi.characters).map((c) => `${c.firstName} ${c.lastName}`)} />
        <TagList title="Événements" items={pick(events, selectedPoi.events).map((e) => e.title)} />
        <button className="back" onClick={onClosePoi}>← Retour à {level?.name ?? 'la carte'}</button>
      </Panel>
    )
  }

  if (!level) {
    return (
      <Panel className="cosmos-detail">
        <span className="eyebrow">Multivers</span>
        <p className="prose">Choisissez un multivers pour voir ses univers. Chaque niveau n’affiche que son contenu direct.</p>
        {focusChar && (
          <p className="muted small">
            Les lieux en surbrillance sont ceux liés à {focusChar.firstName}, directement ou dans leurs sous-lieux.
          </p>
        )}
      </Panel>
    )
  }

  const trail = pathOf(level.id)
  return (
    <Panel accent className="cosmos-detail">
      <span className="badge">{typeOf(level.type).icon} {level.type}</span>
      <h2 className="detail-title">{level.name}</h2>
      <p className="prose">{level.description}</p>
      <p className="muted small">{trail.length} niveau{trail.length > 1 ? "x" : ""} depuis le multivers · {childrenOf(level.id).length} sous-lieu{childrenOf(level.id).length > 1 ? 'x' : ''}</p>

      {pois.length > 0 && (
        <>
          <span className="eyebrow">Points d’intérêt</span>
          <ul className="plain-list">
            {pois.map((p) => (
              <li key={p.id}>
                <button className="link-btn" onClick={() => onPoi(p.id)}>{p.kind === 'Monument' ? '🏛️' : '⭐'} {p.name}</button>
              </li>
            ))}
          </ul>
        </>
      )}

      <TagList title="Personnages" items={pick(characters, level.characters).map((c) => `${c.firstName} ${c.lastName}`)} />
      <TagList title="Événements" items={pick(events, level.events).map((e) => e.title)} />
      <TagList title="Objets" items={pick(objects, level.objects).map((o) => o.name)} />
    </Panel>
  )
}
