
import { useState } from 'react'
import { STAT_GROUPS, STAT_DEFS } from '../data/stats.js'
import { getStatCategory, statScore, formatStat, formatRange } from '../utils/stats.js'

// Récupère le nom alternatif s'il existe, sinon utilise le nom commun.
function getCategoryName(category) {
  return category.aliases?.[0] || category.name
}

// Stats regroupées par catégorie. Cliquer sur une stat affiche ce que peuvent faire
// les personnes de sa catégorie (et non uniquement ce personnage).
export default function StatsPanel({ stats }) {
  const [openKey, setOpenKey] = useState(null)

  return (
    <>
      {STAT_GROUPS.map((group) => {
        const defs = STAT_DEFS.filter((d) => d.group === group.id)
        if (!defs.length) return null

        return (
          <div key={group.id} className="stat-group">
            <h3>{group.label}</h3>
            <p className="muted small">{group.description}</p>

            {defs.map((def) => {
              const value = stats[def.key]
              const { category } = getStatCategory(def.key, value)
              const open = openKey === def.key

              return (
                <div key={def.key}>
                  <button
                    className={`stat-button ${open ? 'open' : ''}`}
                    onClick={() => setOpenKey(open ? null : def.key)}
                    aria-expanded={open}
                  >
                    <span className="stat-name">{def.label}</span>
                    <span className="stat-number">{formatStat(value)}</span>
                    <span className="badge">
                      {category.tier} · {getCategoryName(category)}
                    </span>
                  </button>

                  <div className="stat-track">
                    <div
                      className="stat-fill"
                      style={{ width: `${statScore(def.key, value)}%` }}
                    />
                  </div>

                  {open && <StatInfo def={def} value={value} />}
                </div>
              )
            })}
          </div>
        )
      })}
    </>
  )
}

function StatInfo({ def, value }) {
  const { category } = getStatCategory(def.key, value)

  return (
    <div className="stat-info">
      <p className="muted small">{def.description}</p>

      <strong>
        {category.tier} · {getCategoryName(category)}
      </strong>{' '}

      <span className="muted small">
        ({formatRange(category)})
      </span>

      <p>{category.info}</p>

      <p className="muted small">
        Ce texte décrit les personnes de cette catégorie, pas uniquement ce personnage.
      </p>
    </div>
  )
}
