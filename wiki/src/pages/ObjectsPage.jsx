import { useState } from 'react'
import { objects } from '../data/objects.js'
import { characters } from '../characters/index.js'
import { STAT_LABELS } from '../data/labels.js'
import PageHero from '../layout/PageHero.jsx'
import Tabs from '../layout/Tabs.jsx'

const RARITY_TONE = {
  Commun: '#9d97bd',
  Rare: '#4dd7ff',
  Légendaire: '#f5b942',
}

const TYPES = ['Tous', ...new Set(objects.map((o) => o.type))]

// Objets en grille. La couleur d’un objet suit sa rareté.
export default function ObjectsPage() {
  const [filter, setFilter] = useState('Tous')
  const visible = objects.filter((o) => filter === 'Tous' || o.type === filter)
  const items = TYPES.map((t) => ({ id: t, label: t }))

  return (
    <>
      <PageHero
        eyebrow="Inventaire · 05"
        title="Objets"
        subtitle="Artefacts, armes, consommables et équipements."
      />

      <Tabs items={items} value={filter} onChange={setFilter} label="Filtrer les objets" variant="chips" />

      <div className="obj-grid">
        {visible.map((o) => {
          const holder = characters.find((c) => c.id === o.holder)
          const tone = RARITY_TONE[o.rarity] ?? RARITY_TONE.Commun
          return (
            <article key={o.id} className="obj" style={{ '--rarity': tone }}>
              <div className="obj__head">
                <span className="obj__icon" aria-hidden="true">{o.icon}</span>
                <div>
                  <span className="badge" style={{ color: tone }}>{o.type} · {o.rarity}</span>
                  <h3>{o.name}</h3>
                </div>
              </div>
              <p className="muted">{o.description}</p>

              <div className="tags">
                {Object.entries(o.bonuses).map(([key, value]) => (
                  <span key={key} className="tag">+{value} {STAT_LABELS[key]}</span>
                ))}
                {o.consumable && <span className="tag">Charges : {o.charges}</span>}
              </div>

              <p className="obj__holder">
                <strong>Porteur :</strong> {holder ? `${holder.firstName} ${holder.lastName}` : 'Aucun'}
              </p>
              <p className="muted small"><em>Importance : {o.importance}</em></p>
            </article>
          )
        })}
      </div>
    </>
  )
}
