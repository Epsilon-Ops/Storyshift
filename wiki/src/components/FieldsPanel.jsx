import { visibleFields, hasValue } from '../characters/fields.js'
import Panel from '../layout/Panel.jsx'
import FieldValue from './FieldValue.jsx'

// Un groupe de champs d’une fiche (ex. « Apparence »). Tous les champs sont affichés ;
// ceux qui ne sont pas renseignés affichent « — ».
export default function FieldsPanel({ group, character }) {
  const rows = visibleFields(group)
  const filled = rows.filter((f) => hasValue(character[f.key])).length

  return (
    <Panel title={group.label} meta={`${filled}/${rows.length}`}>
      <table className="info-table">
        <tbody>
          {rows.map((f) => (
            <tr key={f.key}>
              <td>{f.label}</td>
              <td>
                {hasValue(character[f.key])
                  ? <FieldValue field={f} value={character[f.key]} />
                  : <span className="muted">—</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  )
}
