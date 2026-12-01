import { MASTERY_STAGES, masteryTier } from '../data/mastery.js'

// Niveau de maîtrise, en 15 paliers. Les paliers atteints s’allument ; le dernier clignote doucement.
// La couleur suit la famille du palier (Éveil, Apprentissage, Maîtrise, Légende).
export function MasteryPips({ value = 0, compact = false }) {
  const v = Math.max(0, Math.min(14, Math.round(value)))
  const tier = masteryTier(v)
  return (
    <div className={`mastery tier-${tier.key} ${compact ? 'is-compact' : ''}`} title={`${MASTERY_STAGES[v]} (${v + 1}/15)`}>
      <div className="mastery__pips" aria-hidden="true">
        {MASTERY_STAGES.map((_, i) => (
          <span key={i} className={`pip ${i < v ? 'on' : ''} ${i === v ? 'current' : ''}`} />
        ))}
      </div>
      {!compact && (
        <div className="mastery__text">
          <span className="mastery__tier">{tier.label}</span>
          <span className="mastery__stage">{MASTERY_STAGES[v]} · {v + 1}/15</span>
        </div>
      )}
    </div>
  )
}

// Barre de note (0 à 100), utilisée pour les caractéristiques de mouvement et les notes de compétence.
export function RatingBar({ label, value = 0 }) {
  const v = Math.max(0, Math.min(100, Number(value) || 0))
  return (
    <div className="rating">
      <div className="rating__head"><span>{label}</span><strong>{v}</strong></div>
      <div className="rating__track"><div className="rating__fill" style={{ width: `${v}%` }} /></div>
    </div>
  )
}
