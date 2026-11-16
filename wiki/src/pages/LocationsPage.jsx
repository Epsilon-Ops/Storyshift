import { useState } from 'react'
import { locations } from '../data/locations.js'
import { characters } from '../data/characters.js'
import { events } from '../data/events.js'
import { objects } from '../data/objects.js'
import { pick } from '../utils/lookup.js'
import TagList from '../components/TagList.jsx'

export default function LocationsPage() {
  const [selectedId, setSelectedId] = useState(locations[0].id)
  const selected = locations.find((l) => l.id === selectedId)

  return (
    <section>
      <h1 className="page-title">Lieux</h1>
      <p className="page-subtitle">Planètes, villes, structures et dimensions : cliquez sur un marqueur</p>

      <div className="map-layout">
        <div className="map">
          {locations.map((l) => (
            <button
              key={l.id}
              title={l.name}
              className={`map-marker ${l.id === selectedId ? 'active' : ''}`}
              style={{ left: `${l.x}%`, top: `${l.y}%` }}
              onClick={() => setSelectedId(l.id)}
            >
              <span className="marker-dot" />
              <span className="marker-label">{l.name}</span>
            </button>
          ))}
        </div>

        {selected && <LocationDetail location={selected} />}
      </div>
    </section>
  )
}

function LocationDetail({ location: l }) {
  const parent = locations.find((p) => p.id === l.parent)
  const linkedCharacters = pick(characters, l.characters).map((c) => `${c.firstName} ${c.lastName}`)
  const linkedEvents = pick(events, l.events).map((e) => e.title)
  const linkedObjects = pick(objects, l.objects).map((o) => o.name)

  return (
    <aside className="panel" style={{ marginTop: 0 }}>
      <span className="badge">{l.type}</span>
      <h2 style={{ marginTop: 10 }}>{l.name}</h2>
      {parent && <p className="muted">Situé dans : {parent.name}</p>}
      <p style={{ lineHeight: 1.6 }}>{l.description}</p>
      <TagList title="Personnages" items={linkedCharacters} />
      <TagList title="Événements" items={linkedEvents} />
      <TagList title="Objets" items={linkedObjects} />
    </aside>
  )
}
