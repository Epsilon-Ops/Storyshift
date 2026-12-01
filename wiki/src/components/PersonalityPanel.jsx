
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

// Repères utilisables : seuil numérique, libellé et description renseignés.
function validAnchors(anchors = []) {
  return anchors.filter((a) => Number.isFinite(a.at) && a.label && a.desc)
}

// Repère atteint : le dernier seuil inférieur ou égal à la valeur (117 atteint 105, pas 118).
function reachedAnchor(anchors, value) {
  const sorted = [...anchors].sort((a, b) => a.at - b.at)
  let best = sorted[0]
  for (const anchor of sorted) if (anchor.at <= value) best = anchor
  return best
}

// Jalons affichés sous la barre : le repère atteint à 0, 25, 50, 75 et 100 %, sans doublon.
const MILESTONES = [0, 25, 50, 75, 100]

function milestoneAnchors(anchors) {
  const inScale = anchors.filter((a) => a.at <= 100)
  if (!inScale.length) return []
  const picked = MILESTONES.map((m) => ({ milestone: m, anchor: reachedAnchor(inScale, m) }))
  return picked.filter((p, i) => picked.findIndex((q) => q.anchor === p.anchor) === i)
}

function Spectrum({ def, value }) {
  // La valeur réelle est affichée telle quelle (117 %) ; la barre et le curseur sont bornés à 0..100.
  const numericValue = Number.isFinite(Number(value)) ? Number(value) : 0
  const barValue = Math.max(0, Math.min(100, numericValue))
  const over = numericValue > 100

  const anchors = validAnchors(def.anchors)
  const current = anchors.length ? reachedAnchor(anchors, numericValue) : null
  const [from, to] = def.colors

  return (
    <article className="spectrum">
      <div className="spectrum-head">
        <strong>{def.label}</strong>
        <span className={`badge ${over ? 'badge--over' : ''}`}>
          {numericValue}% · {current ? current.label : 'Repère à rédiger'}
        </span>
      </div>

      <div
        className="spectrum-bar"
        role="progressbar"
        aria-label={def.label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={numericValue}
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
        <span className="spectrum-marker" style={{ left: `${barValue}%` }} />
      </div>
      {over && <p className="spectrum-over">Dépasse l’échelle de {numericValue - 100} point{numericValue - 100 > 1 ? 's' : ''}</p>}

      {anchors.length > 0 && (
        <div className="spectrum-anchors">
          <div className="spectrum-anchors-inner">
            <div className="anchor-grid">
              {milestoneAnchors(anchors).map(({ milestone, anchor }) => (
                <span
                  key={milestone}
                  className={anchor === current ? 'current' : ''}
                  style={{ left: `${milestone}%` }}
                >
                  {anchor.at}%
                  <br />
                  {anchor.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <p className="muted small">
        {current ? current.desc : 'Aucun texte de repère pour ce trait pour le moment.'}
      </p>
    </article>
  )
}
