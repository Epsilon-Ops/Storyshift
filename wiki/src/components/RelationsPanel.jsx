import { useId, useMemo, useState } from 'react'
import { getCharacter } from '../characters/index.js'
import { relationKind } from '../utils/relations.js'
import RelationshipWeb from './RelationshipWeb.jsx'
import Icon from './Icon.jsx'

const FILTERS = [
  { id: 'all', label: 'Tous' },
  { id: 'ally', label: 'Amis' },
  { id: 'neutral', label: 'Neutres' },
  { id: 'hostile', label: 'Ennemis' },
]

// Toile + liste repliée. Un clic sur un nœud de la toile ou sur une ligne déplie la fiche du lien.
// Une seule fiche est ouverte à la fois ; la liste ne montre que le nom et le type.
export default function RelationsPanel({ character, go }) {
  const [filter, setFilter] = useState('all')
  const [openKey, setOpenKey] = useState(null)

  const all = useMemo(
    () => character.relationships.map((rel) => ({
      key: rel.with,
      rel,
      other: getCharacter(rel.with),
      kind: relationKind(rel.type),
    })),
    [character],
  )

  const links = all.filter((l) => filter === 'all' || l.kind === filter)
  const toggle = (key) => setOpenKey((k) => (k === key ? null : key))

  if (!all.length) return <p className="empty">Aucun lien enregistré pour le moment.</p>

  return (
    <>
      <div className="seg seg--chips" role="group" aria-label="Filtrer les liens">
        {FILTERS.map((f) => {
          const count = f.id === 'all' ? all.length : all.filter((l) => l.kind === f.id).length
          return (
            <button key={f.id} className={filter === f.id ? 'is-on' : ''} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label} <span className="count">{count}</span>
            </button>
          )
        })}
      </div>

      {links.length === 0 ? (
        <p className="empty">Aucun lien dans ce filtre.</p>
      ) : (
        <div className="relations">
          <RelationshipWeb character={character} links={links} selectedKey={openKey} onSelect={toggle} />

          <ul className="rel-list">
            {links.map((l) => (
              <RelationRow
                key={l.key}
                link={l}
                open={openKey === l.key}
                onToggle={() => toggle(l.key)}
                onOpenCharacter={l.other && go ? () => go({ section: 'personnages', id: l.other.id }) : null}
              />
            ))}
          </ul>
        </div>
      )}
    </>
  )
}

// Une ligne de la liste : repliée par défaut, dépliable au clic.
function RelationRow({ link, open, onToggle, onOpenCharacter }) {
  const { rel, other, kind } = link
  const id = useId()
  const name = other ? `${other.firstName} ${other.lastName}` : rel.with

  return (
    <li className={`rel-row kind-${kind} ${open ? 'is-open' : ''}`}>
      <button className="rel-head" aria-expanded={open} aria-controls={id} onClick={onToggle}>
        <span className="rel-head__icon"><Icon name={other?.icon ?? 'unknown'} size={20} /></span>
        <span className="rel-head__name">{name}</span>
        <span className={`rel-kind kind-${kind}`}>{rel.type}</span>
        <span className="rel-head__chev" aria-hidden="true">▸</span>
      </button>

      {open && (
        <div className="rel-body" id={id}>
          <p>{rel.description ?? 'Aucune description.'}</p>
          {onOpenCharacter && (
            <button className="back" onClick={onOpenCharacter}>Ouvrir la fiche de {other.firstName} →</button>
          )}
        </div>
      )}
    </li>
  )
}
