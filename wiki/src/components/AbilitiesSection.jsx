import { useMemo, useState } from 'react'
import { getAbility } from '../data/abilities.js'
import { masteryTier } from '../data/mastery.js'
import Icon from './Icon.jsx'
import { MasteryPips } from './Mastery.jsx'

// Tags qui masquent une capacité sur la fiche.
const HIDDEN_TAGS = ['secret']

// Capacités d’une forme : cartes à rang de maîtrise, filtrables par tag.
export default function AbilitiesSection({ abilities, selectedId, onSelect }) {
  const [tag, setTag] = useState(null)

  const shown = useMemo(
    () => abilities.filter((a) => !a.tags.some((t) => HIDDEN_TAGS.includes(t))),
    [abilities],
  )
  const tags = useMemo(() => [...new Set(shown.flatMap((a) => a.tags))], [shown])
  const visible = shown.filter((a) => !tag || a.tags.includes(tag))

  return (
    <>
      <div className="seg seg--chips" role="group" aria-label="Filtrer par tag">
        <button className={!tag ? 'is-on' : ''} aria-pressed={!tag} onClick={() => setTag(null)}>Tous</button>
        {tags.map((t) => (
          <button key={t} className={tag === t ? 'is-on' : ''} aria-pressed={tag === t} onClick={() => setTag(t)}>
            {t}
          </button>
        ))}
      </div>

      <div className="ability-grid">
        {visible.map((a) => {
          const info = getAbility(a.id)
          const on = a.id === selectedId
          const tier = masteryTier(a.mastery ?? 0)
          return (
            <button
              key={a.id}
              className={`ability-card tier-${tier.key} ${on ? 'is-selected' : ''}`}
              aria-pressed={on}
              onClick={() => onSelect(a.id)}
            >
              <span className="ability-card__rank">{tier.label}</span>
              <Icon name={info.icon} size={30} />
              <span className="ability-card__name">{info.name}</span>
              <span className="muted small">{info.summary}</span>
              <MasteryPips value={a.mastery ?? 0} compact />
              <span className="tags">
                {a.tags.map((t, i) => <span key={`${i}-${t}`} className="tag small">{t}</span>)}
              </span>
            </button>
          )
        })}
      </div>
    </>
  )
}
