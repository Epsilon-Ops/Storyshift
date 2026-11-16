import { useState } from 'react'
import { events } from '../data/events.js'
import { locations } from '../data/locations.js'
import { characters } from '../data/characters.js'
import { pick } from '../utils/lookup.js'
import TagList from '../components/TagList.jsx'

const FILTERS = [
  { id: 'all', label: 'Tous' },
  { id: 'majeur', label: 'Majeur' },
  { id: 'combat', label: 'Combat' },
  { id: 'scene', label: 'Scène' },
  { id: 'voyage', label: 'Voyage' },
]

export default function EventsPage() {
  const [filter, setFilter] = useState('all')
  const sorted = [...events].sort((a, b) => a.year - b.year)
  const visible = sorted.filter((e) => filter === 'all' || e.kind === filter)

  return (
    <section>
      <h1 className="page-title">Événements</h1>
      <p className="page-subtitle">Chronologie : des grands bouleversements aux scènes isolées</p>

      <div className="filters">
        {FILTERS.map((f) => (
          <button key={f.id} className={filter === f.id ? 'active' : ''} onClick={() => setFilter(f.id)}>
            {f.label}
          </button>
        ))}
      </div>

      <ol className="timeline">
        {visible.map((e) => (
          <li key={e.id} className={`timeline-item type-${e.kind}`}>
            <span className="timeline-year">{e.dateLabel}</span>
            <article className="timeline-card">
              <span className="badge">{e.kind} · {e.scale}</span>
              <h3>{e.title}</h3>
              <p style={{ lineHeight: 1.6 }}>{e.description}</p>
              <TagList title="Lieux" items={pick(locations, e.locations).map((l) => l.name)} />
              <TagList
                title="Personnages"
                items={pick(characters, e.characters).map((c) => `${c.firstName} ${c.lastName}`)}
              />
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
