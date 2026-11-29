import { useMemo, useState } from 'react'
import { getAbility } from '../data/abilities.js'
import Icon from './Icon.jsx'

// Tags qui masquent une capacité sur la fiche (elle reste consultable par ailleurs).
const HIDDEN_TAGS = ['secret']

// Capacités d’une forme, filtrables par tag. Cliquer sur une carte la sélectionne (détail affiché dessous).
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
          return (
            <button
              key={a.id}
              className={`ability-card ${on ? 'is-selected' : ''}`}
              aria-pressed={on}
              onClick={() => onSelect(a.id)}
            >
              <Icon name={info.icon} size={30} />
              <span className="ability-card__name">{info.name}</span>
              <span className="muted small">{info.summary}</span>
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
