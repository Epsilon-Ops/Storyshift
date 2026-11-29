import { useMemo, useState } from 'react'
import { events } from '../data/events.js'
import { locations } from '../data/locations.js'
import { characters } from '../characters/index.js'
import { pick } from '../utils/lookup.js'
import PageHero from '../layout/PageHero.jsx'
import Tabs from '../layout/Tabs.jsx'
import TagList from '../components/TagList.jsx'

const FILTERS = [
  { id: 'all', label: 'Tous' },
  { id: 'majeur', label: 'Majeur' },
  { id: 'combat', label: 'Combat' },
  { id: 'scene', label: 'Scène' },
  { id: 'voyage', label: 'Voyage' },
]

// Chronologie alternée : les cartes se répartissent de part et d’autre de l’axe.
export default function EventsPage() {
  const [filter, setFilter] = useState('all')
  const sorted = useMemo(() => [...events].sort((a, b) => a.year - b.year), [])
  const visible = sorted.filter((e) => filter === 'all' || e.kind === filter)

  return (
    <>
      <PageHero
        eyebrow="Chronologie · 04"
        title="Événements"
        subtitle="Des grands bouleversements aux scènes isolées, classés par date."
      />

      <Tabs items={FILTERS} value={filter} onChange={setFilter} label="Filtrer les événements" variant="chips" />

      <ol className="timeline timeline--alt">
        {visible.map((e) => (
          <li key={e.id} className={`timeline-item type-${e.kind}`}>
            <span className="timeline-year">{e.dateLabel}</span>
            <article className="timeline-card">
              <span className="badge">{e.kind} · {e.scale}</span>
              <h3>{e.title}</h3>
              <p className="prose">{e.description}</p>
              <TagList title="Lieux" items={pick(locations, e.locations).map((l) => l.name)} />
              <TagList
                title="Personnages"
                items={pick(characters, e.characters).map((c) => `${c.firstName} ${c.lastName}`)}
              />
            </article>
          </li>
        ))}
      </ol>
    </>
  )
}
