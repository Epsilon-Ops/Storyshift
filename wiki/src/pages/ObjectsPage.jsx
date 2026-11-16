import { useState } from 'react'
import { objects } from '../data/objects.js'
import { characters } from '../data/characters.js'
import { STAT_LABELS } from '../data/labels.js'

const TYPES = ['Tous', ...new Set(objects.map((o) => o.type))]

export default function ObjectsPage() {
  const [filter, setFilter] = useState('Tous')
  const visible = objects.filter((o) => filter === 'Tous' || o.type === filter)

  return (
    <section>
      <h1 className="page-title">Objets</h1>
      <p className="page-subtitle">Artefacts, armes, consommables et équipements</p>

      <div className="filters">
        {TYPES.map((t) => (
          <button key={t} className={filter === t ? 'active' : ''} onClick={() => setFilter(t)}>
            {t}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {visible.map((o) => {
          const holder = characters.find((c) => c.id === o.holder)
          return (
            <article key={o.id} className="card">
              <span className="card-avatar">{o.icon}</span>
              <span className="badge">{o.type} · {o.rarity}</span>
              <h3>{o.name}</h3>
              <p className="muted" style={{ lineHeight: 1.5 }}>{o.description}</p>

              <div className="tags">
                {Object.entries(o.bonuses).map(([key, value]) => (
                  <span key={key} className="tag">+{value} {STAT_LABELS[key]}</span>
                ))}
                {o.consumable && <span className="tag">Charges : {o.charges}</span>}
              </div>

              <p>
                <strong>Porteur :</strong>{' '}
                {holder ? `${holder.firstName} ${holder.lastName}` : 'Aucun'}
              </p>
              <p className="muted" style={{ fontSize: '.85rem' }}>
                <em>Importance : {o.importance}</em>
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
