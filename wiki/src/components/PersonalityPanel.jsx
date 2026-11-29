
import { PERSONALITY_GROUPS, PERSONALITY_DEFS } from '../data/personality.js'

// Traits de personnalité sous forme de spectres.
export default function PersonalityPanel({ personality = {} }) {
  return (
    <div className="personality-panel">
      {PERSONALITY_GROUPS.map((group) => {
        const defs = PERSONALITY_DEFS.filter(
          (d) => d.group === group.id
        )

        if (!defs.length) return null

        return (
          <section key={group.id} className="stat-group">
            <h3>{group.label}</h3>

            <p className="muted small">
              {group.description}
            </p>

            {defs.map((def) => (
              <Spectrum
                key={def.key}
                def={def}
                value={personality[def.key] ?? 0}
              />
            ))}
          </section>
        )
      })}
    </div>
  )
}

// Repère le plus proche de la valeur.
function nearestAnchor(anchors, value) {
  return anchors.reduce((best, anchor) =>
    Math.abs(anchor.at - value) < Math.abs(best.at - value)
      ? anchor
      : best
  )
}

function Spectrum({ def, value }) {
  const numericValue = Number.isFinite(Number(value))
    ? Number(value)
    : 0

  const visualValue = Math.max(0, Math.min(100, numericValue))

  const current = nearestAnchor(def.anchors, visualValue)
  const [from, to] = def.colors

  return (
    <article className="spectrum">
      <div className="spectrum-head">
        <strong>{def.label}</strong>

        <span className="badge">
          {numericValue}% · {current.label}
        </span>
      </div>

      <div
        className="spectrum-bar"
        role="progressbar"
        aria-label={def.label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={visualValue}
        style={{
          background: `
            repeating-linear-gradient(
              90deg,
              transparent 0 calc(5% - 1px),
              rgba(0,0,0,.25) calc(5% - 1px) 5%
            ),
            linear-gradient(90deg, ${from}, ${to})
          `,
        }}
      >
        <span
          className="spectrum-marker"
          style={{
            left: `${visualValue}%`,
          }}
        />
      </div>

      <div className="spectrum-anchors">
        <div className="spectrum-anchors-inner">
          <div className="anchor-grid">
            {def.anchors
              .filter((anchor) => ![15, 35, 45, 65, 82, 88, 97, 118, 138].includes(anchor.at))
              .map((anchor, index, visibleAnchors) => (
                <span
                  key={anchor.at}
                  className={anchor.at === current.at ? 'current' : ''}
                  style={{
                    left: `${
                      visibleAnchors.length === 1
                        ? 50
                        : (index / (visibleAnchors.length - 1)) * 100
                    }%`,
                  }}
                >
                  {anchor.at}%
                  <br />
                  {anchor.label}
                </span>
              ))}
          </div>
        </div>
      </div>

      <p className="muted small">
        {current.desc}
      </p>
    </article>
  )
}
