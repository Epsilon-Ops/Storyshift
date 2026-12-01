import { FORM_GROUPS } from '../characters/fields.js'
import FieldGroup from '../components/FieldsPanel.jsx'
import Panel from '../layout/Panel.jsx'

// Dossier propre à une forme (section 1.4 : base de données, description, statistiques, progression).
export default function FormDossier({ form }) {
  const total = FORM_GROUPS.reduce((n, g) => n + g.fields.length, 0)
  return (
    <Panel title="Dossier de la forme" meta={`${FORM_GROUPS.length} sections · ${total} champs`}>
      <div className="field-groups">
        {FORM_GROUPS.map((group) => (
          <FieldGroup key={group.id} group={group} source={form} />
        ))}
      </div>
    </Panel>
  )
}
