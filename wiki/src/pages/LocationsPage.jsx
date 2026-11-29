import { useState } from 'react'
import { locations } from '../data/locations.js'
import { characters } from '../characters/index.js'
import { events } from '../data/events.js'
import { objects } from '../data/objects.js'
import { pick } from '../utils/lookup.js'
import PageHero from '../layout/PageHero.jsx'
import Panel from '../layout/Panel.jsx'
import TagList from '../components/TagList.jsx'

// Icône affichée devant chaque type de lieu.
const TYPE_ICON = {
  Univers: '🌌',
  Dimension: '🌀',
  Planète: '🪐',
  Continent: '🗺️',
  Région: '🧭',
  Ville: '🏙️',
  Structure: '🏛️',
  Zone: '🌊',
}

const byId = Object.fromEntries(locations.map((l) => [l.id, l]))
const childrenOf = (id) => locations.filter((l) => l.parent === id)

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

// Carte à losanges : chaque losange est un lieu. Le lieu sélectionné affiche son environnement en dossiers.
export default function LocationsPage() {
  const [selectedId, setSelectedId] = useState('eryos')
  const selected = byId[selectedId]
  // Lieux de l’environnement (parent, frères, enfants) : leur étiquette reste visible sur la carte.
  const near = environmentIds(selected)

  return (
    <>
      <PageHero
        eyebrow="Cartographie · 03"
        title="Lieux"
        subtitle="Choisissez un losange sur la carte. Son environnement, du dossier parent aux lieux qu’il contient, s’affiche en dossiers."
      />

      <div className="split split--map">
        <div className="atlas" role="group" aria-label="Carte des lieux">
          <span className="atlas__grid" aria-hidden="true" />
          {locations.map((l) => (
            <button
              key={l.id}
              title={l.name}
              aria-pressed={l.id === selectedId}
              className={`map-marker ${l.id === selectedId ? 'is-active' : ''} ${near.has(l.id) ? 'is-near' : ''}`}
              style={{ left: `${l.x}%`, top: `${l.y}%` }}
              onClick={() => setSelectedId(l.id)}
            >
              <span className="marker-gem" aria-hidden="true" />
              <span className="marker-label">{l.name}</span>
            </button>
          ))}
        </div>

        {selected && <LocationEnvironment location={selected} onSelect={setSelectedId} />}
      </div>
    </>
  )
}

// Identifiants du parent, des frères et des enfants d’un lieu.
function environmentIds(l) {
  const ids = new Set([l.id, ...childrenOf(l.id).map((c) => c.id)])
  if (l.parent) {
    ids.add(l.parent)
    childrenOf(l.parent).forEach((s) => ids.add(s.id))
  } else {
    locations.filter((x) => !x.parent).forEach((r) => ids.add(r.id))
  }
  return ids
}

// Environnement d’un lieu : chemin, contenu du dossier parent, sous-lieux et liens.
function LocationEnvironment({ location: l, onSelect }) {
  const trail = pathOf(l.id)
  const parent = l.parent ? byId[l.parent] : null
  const siblings = parent ? childrenOf(parent.id) : locations.filter((x) => !x.parent)
  const children = childrenOf(l.id)

  const linkedCharacters = pick(characters, l.characters).map((c) => `${c.firstName} ${c.lastName}`)
  const linkedEvents = pick(events, l.events).map((e) => e.title)
  const linkedObjects = pick(objects, l.objects).map((o) => o.name)

  return (
    <Panel accent className="explorer__folder">
      <nav className="crumbs" aria-label="Emplacement">
        {trail.map((step, i) => (
          <span key={step.id}>
            {i > 0 && <span className="crumbs__sep">›</span>}
            <button onClick={() => onSelect(step.id)} aria-current={step.id === l.id ? 'location' : undefined}>
              {step.name}
            </button>
          </span>
        ))}
      </nav>

      <span className="badge">{TYPE_ICON[l.type] ?? '📍'} {l.type}</span>
      <h2 className="detail-title">{l.name}</h2>
      <p className="prose">{l.description}</p>

      <h3 className="folder-heading">
        {parent ? `Dans ${parent.name}` : 'Univers et dimensions'}
      </h3>
      <div className="folder-grid">
        {siblings.map((s) => (
          <FolderCard key={s.id} place={s} current={s.id === l.id} onSelect={onSelect} />
        ))}
      </div>

      <h3 className="folder-heading">
        {children.length ? `Contient ${children.length} lieu${children.length > 1 ? 'x' : ''}` : 'Aucun sous-lieu'}
      </h3>
      {children.length > 0 && (
        <div className="folder-grid">
          {children.map((c) => (
            <FolderCard key={c.id} place={c} onSelect={onSelect} />
          ))}
        </div>
      )}

      <TagList title="Personnages" items={linkedCharacters} />
      <TagList title="Événements" items={linkedEvents} />
      <TagList title="Objets" items={linkedObjects} />
    </Panel>
  )
}

function FolderCard({ place, current = false, onSelect }) {
  const count = childrenOf(place.id).length
  return (
    <button className={`folder ${current ? 'is-here' : ''}`} aria-current={current ? 'location' : undefined} onClick={() => onSelect(place.id)}>
      <span className="folder__icon" aria-hidden="true">{TYPE_ICON[place.type] ?? '📍'}</span>
      <span className="folder__name">{place.name}</span>
      <span className="muted small">{place.type} · {count} sous-lieu{count > 1 ? 'x' : ''}</span>
    </button>
  )
}
