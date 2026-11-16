import { useState } from 'react'
import { getAbility } from '../data/abilities.js'
import Icon from './Icon.jsx'

// Tags qui masquent une capacité sur la fiche (elle reste consultable par ailleurs).
const HIDDEN_TAGS = ['secret']

// Liste des capacités d’un personnage, filtrable par tag.
export default function AbilitiesSection({ character, onOpen }) {
  const [tag, setTag] = useState(null)
  const shown = character.abilities.filter((a) => !a.tags.some((t) => HIDDEN_TAGS.includes(t)))
  const tags = [...new Set(shown.flatMap((a) => a.tags))]
  const visible = shown.filter((a) => !tag || a.tags.includes(tag))

  return (
    <>
      <div className="filters">
        <button className={!tag ? 'active' : ''} onClick={() => setTag(null)}>Tous</button>
        {tags.map((t) => (
          <button key={t} className={tag === t ? 'active' : ''} onClick={() => setTag(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="card-grid">
        {visible.map((a) => {
          const info = getAbility(a.id)
          return (
            <button key={a.id} className="card" onClick={() => onOpen(a.id)}>
              <Icon name={info.icon} size={36} />
              <h3>{info.name}</h3>
              <span className="muted small">{info.summary}</span>
              <div className="tags">
                {a.tags.map((t) => (
                  <span key={t} className="tag small">{t}</span>
                ))}
              </div>
            </button>
          )
        })}
      </div>
    </>
  )
}
