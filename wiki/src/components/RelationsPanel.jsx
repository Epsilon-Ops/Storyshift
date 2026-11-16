import { useState } from 'react'
import { characters } from '../data/characters.js'
import { relationKind } from '../utils/relations.js'
import RelationshipWeb from './RelationshipWeb.jsx'

const FILTERS = [
  { id: 'all', label: 'Tous' },
  { id: 'ally', label: 'Amis' },
  { id: 'neutral', label: 'Neutres' },
  { id: 'hostile', label: 'Ennemis' },
]

// Toile de relations et liste des liens, avec filtre par type de relation.
export default function RelationsPanel({ character }) {
  const [filter, setFilter] = useState('all')
  const all = character.relationships.map((rel) => ({
    rel,
    other: characters.find((c) => c.id === rel.with),
    kind: relationKind(rel.type),
  }))
  const links = all.filter((l) => filter === 'all' || l.kind === filter)

  return (
    <>
      <div className="filters">
        {FILTERS.map((f) => {
          const count = f.id === 'all' ? all.length : all.filter((l) => l.kind === f.id).length
          return (
            <button key={f.id} className={filter === f.id ? 'active' : ''} onClick={() => setFilter(f.id)}>
              {f.label} ({count})
            </button>
          )
        })}
      </div>
      <div className="two-cols">
        <RelationshipWeb character={character} links={links} />
        <ul className="relation-list">
          {links.map(({ rel, other, kind }) => (
            <li key={rel.with}>
              <strong>{other ? `${other.firstName} ${other.lastName}` : rel.with}</strong>
              <span className={`rel-kind kind-${kind}`}>{rel.type}</span>
              <p className="muted">{rel.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
