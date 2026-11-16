import { PERSONALITY_GROUPS, PERSONALITY_DEFS } from '../data/personality.js'

// Traits de personnalité sous forme de spectres, regroupés par catégorie.
export default function PersonalityPanel({ personality }) {
  return (
    <>
      {PERSONALITY_GROUPS.map((group) => {
        const defs = PERSONALITY_DEFS.filter((d) => d.group === group.id)
        if (!defs.length) return null
        return (
          <div key={group.id} className="stat-group">
            <h3>{group.label}</h3>
            <p className="muted small">{group.description}</p>
            {defs.map((def) => (
              <Spectrum key={def.key} def={def} value={personality[def.key]} />
            ))}
          </div>
        )
      })}
    </>
  )
}

// Repère le plus proche de la valeur (à égalité, le repère le plus bas).
function nearestAnchor(anchors, value) {
  return anchors.reduce((best, a) => (Math.abs(a.at - value) < Math.abs(best.at - value) ? a : best))
}

function Spectrum({ def, value }) {
  const current = nearestAnchor(def.anchors, value)
  const [from, to] = def.colors

  return (
    <div className="spectrum">
      <div className="spectrum-head">
        <strong>{def.label}</strong>
        <span className="badge">{value}% · {current.label}</span>
      </div>
      <div
        className="spectrum-bar"
        style={{
          background: `repeating-linear-gradient(90deg, transparent 0 calc(5% - 1px), rgba(0,0,0,.35) calc(5% - 1px) 5%), linear-gradient(90deg, ${from}, ${to})`,
        }}
      >
        <span className="spectrum-marker" style={{ left: `${value}%` }} />
      </div>
      <div className="anchor-grid">
        {def.anchors.map((a) => (
          <span key={a.at} className={a.at === current.at ? 'current' : ''}>
            {a.at}%<br />{a.label}
          </span>
        ))}
      </div>
      <p className="muted small">{current.desc}</p>
    </div>
  )
}
