import Icon from './Icon.jsx'

// Toile de relations SVG : le personnage au centre, les liens filtrés disposés en cercle.
// links : [{ rel, other, kind }] déjà filtrés par le parent.
export default function RelationshipWeb({ character, links }) {
  if (!links.length) return <p className="muted">Aucun lien dans ce filtre.</p>

  const size = 360
  const c = size / 2
  const radius = 130
  const nodes = links.map((link, i) => {
    const angle = (2 * Math.PI * i) / links.length - Math.PI / 2
    return { ...link, x: c + radius * Math.cos(angle), y: c + radius * Math.sin(angle) }
  })

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="relation-web" role="img" aria-label="Toile de relations">
      {nodes.map((n, i) => (
        <line key={`l${i}`} x1={c} y1={c} x2={n.x} y2={n.y} className={`link link-${n.kind}`} />
      ))}

      {nodes.map((n, i) => (
        <g key={`n${i}`}>
          <circle cx={n.x} cy={n.y} r={24} className={`node node-${n.kind}`} />
          <Icon name={n.other?.icon ?? 'unknown'} x={n.x - 16} y={n.y - 16} size={32} />
          <text x={n.x} y={n.y + 42} textAnchor="middle" className="node-label">
            {n.other ? n.other.firstName : n.rel.with}
          </text>
        </g>
      ))}

      <circle cx={c} cy={c} r={34} className="node node-center" />
      <Icon name={character.icon} x={c - 20} y={c - 20} size={40} />
    </svg>
  )
}
