import { useMemo, useState } from 'react'
import { visibleFields, hasValue } from '../characters/fields.js'
import FieldValue from './FieldValue.jsx'

// Un groupe de champs, repliable. Les lignes ne sont créées qu’à l’ouverture (performances :
// le document compte plusieurs centaines de champs). Une recherche ouvre les groupes concernés.
export default function FieldGroup({ group, source, query = '' }) {
  const [open, setOpen] = useState(false)
  const q = query.trim().toLowerCase()
  const rows = visibleFields(group)
  const filled = rows.filter((f) => hasValue(source[f.key])).length

  const matches = useMemo(
    () => (q ? rows.filter((f) => f.label.toLowerCase().includes(q)) : rows),
    [q, rows],
  )

  // Une recherche sans résultat dans ce groupe le masque entièrement.
  if (q && matches.length === 0) return null
  const isOpen = q ? true : open

  return (
    <section className={`field-group ${isOpen ? 'is-open' : ''}`}>
      <button
        className="field-group__head"
        aria-expanded={isOpen}
        onClick={() => setOpen((o) => !o)}
        disabled={!!q}
      >
        <span className="field-group__chev" aria-hidden="true">▸</span>
        <span className="field-group__label">{group.label}</span>
        <span className="field-group__count">{filled}/{rows.length}</span>
      </button>

      {isOpen && (
        <table className="info-table field-group__body">
          <tbody>
            {matches.map((f) => (
              <tr key={f.key}>
                <td>{f.label}</td>
                <td>
                  {hasValue(source[f.key])
                    ? <FieldValue field={f} value={source[f.key]} />
                    : <span className="muted">—</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
