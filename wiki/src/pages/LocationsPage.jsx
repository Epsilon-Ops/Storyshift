import { useState } from 'react'
import { locations } from '../data/locations.js'
import { characters } from '../characters/index.js'
import { events } from '../data/events.js'
import { objects } from '../data/objects.js'
import { pick } from '../utils/lookup.js'
import PageHero from '../layout/PageHero.jsx'
import Panel from '../layout/Panel.jsx'
import TagList from '../components/TagList.jsx'

// Carte interactive : un repère par lieu, et la fiche du lieu sélectionné à côté.
export default function LocationsPage() {
  const [selectedId, setSelectedId] = useState(locations[0]?.id ?? null)
  const selected = locations.find((l) => l.id === selectedId)

  return (
    <>
      <PageHero
        eyebrow="Cartographie · 03"
        title="Lieux"
        subtitle="Planètes, villes, structures et dimensions. Choisissez un repère sur la carte."
      />

      <div className="split split--map">
        <div className="atlas" role="group" aria-label="Carte des lieux">
          <span className="atlas__grid" aria-hidden="true" />
          {locations.map((l) => (
            <button
              key={l.id}
              title={l.name}
              aria-pressed={l.id === selectedId}
              className={`map-marker ${l.id === selectedId ? 'is-active' : ''}`}
              style={{ left: `${l.x}%`, top: `${l.y}%` }}
              onClick={() => setSelectedId(l.id)}
            >
              <span className="marker-gem" aria-hidden="true" />
              <span className="marker-label">{l.name}</span>
            </button>
          ))}
        </div>

        {selected && <LocationDetail location={selected} />}
      </div>
    </>
  )
}

function LocationDetail({ location: l }) {
  const parent = locations.find((p) => p.id === l.parent)
  const linkedCharacters = pick(characters, l.characters).map((c) => `${c.firstName} ${c.lastName}`)
  const linkedEvents = pick(events, l.events).map((e) => e.title)
  const linkedObjects = pick(objects, l.objects).map((o) => o.name)

  return (
    <Panel accent>
      <span className="badge">{l.type}</span>
      <h2 className="detail-title">{l.name}</h2>
      {parent && <p className="muted small">Situé dans : {parent.name}</p>}
      <p className="prose">{l.description}</p>
      <TagList title="Personnages" items={linkedCharacters} />
      <TagList title="Événements" items={linkedEvents} />
      <TagList title="Objets" items={linkedObjects} />
    </Panel>
  )
}
