const KIND_LABELS = { combat: 'Combat', scene: 'Scène', voyage: 'Voyage' }

// Parcours du personnage : chaque grand arc contient sa propre timeline d’étapes.
export default function ArcsTimeline({ arcs }) {
  if (!arcs.length) return <p className="muted">Aucun événement enregistré.</p>

  return (
    <ol className="arc-list">
      {arcs.map((arc) => (
        <li key={arc.id} className="arc">
          <span className="badge">{arc.dateLabel}</span>
          <h3>{arc.title}</h3>
          <p className="muted">{arc.summary}</p>
          <details open>
            <summary>{arc.steps.length} étapes</summary>
            <ol className="timeline nested">
              {arc.steps.map((step) => (
                <li key={step.id} className={`timeline-item type-${step.kind}`}>
                  <span className="timeline-year">{step.dateLabel}</span>
                  <article className="timeline-card">
                    <span className="badge">
                      {KIND_LABELS[step.kind]}
                      {step.result ? ` · ${step.result}` : ''}
                    </span>
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                  </article>
                </li>
              ))}
            </ol>
          </details>
        </li>
      ))}
    </ol>
  )
}
