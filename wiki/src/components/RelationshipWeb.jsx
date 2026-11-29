import Icon from './Icon.jsx'

// Toile de relations en SVG : le personnage au centre, les liens disposés en cercle.
// Chaque nœud est cliquable (et accessible au clavier) : il déplie la fiche du lien correspondant.
// links : [{ key, rel, other, kind }] déjà filtrés par le parent.
const SIZE = 360
const CENTER = SIZE / 2
const RADIUS = 128

export default function RelationshipWeb({ character, links, selectedKey, onSelect }) {
  const nodes = links.map((link, i) => {
    const angle = (2 * Math.PI * i) / links.length - Math.PI / 2
    return { ...link, x: CENTER + RADIUS * Math.cos(angle), y: CENTER + RADIUS * Math.sin(angle) }
  })

  const onKey = (e, key) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect(key)
    }
  }

  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="relation-web" role="group" aria-label="Toile de relations">
      {nodes.map((n) => (
        <line
          key={`l-${n.key}`}
          x1={CENTER} y1={CENTER} x2={n.x} y2={n.y}
          className={`link link-${n.kind} ${n.key === selectedKey ? 'is-active' : ''}`}
        />
      ))}

      {nodes.map((n) => {
        const selected = n.key === selectedKey
        const name = n.other ? n.other.firstName : n.rel.with
        return (
          <g
            key={`n-${n.key}`}
            className={`node-wrap ${selected ? 'is-selected' : ''}`}
            role="button"
            tabIndex={0}
            aria-pressed={selected}
            aria-label={`${name} : ${n.rel.type ?? 'lien'}`}
            onClick={() => onSelect(n.key)}
            onKeyDown={(e) => onKey(e, n.key)}
          >
            <circle cx={n.x} cy={n.y} r={selected ? 29 : 25} className={`node node-${n.kind}`} />
            <Icon name={n.other?.icon ?? 'unknown'} x={n.x - 15} y={n.y - 15} size={30} />
            <text x={n.x} y={n.y + 45} textAnchor="middle" className="node-label">{name}</text>
          </g>
        )
      })}

      <circle cx={CENTER} cy={CENTER} r={34} className="node node-center" />
      <Icon name={character.icon} x={CENTER - 20} y={CENTER - 20} size={40} />
    </svg>
  )
}
