import { FIELD_GROUPS } from '../characters/fields.js'
import FieldsPanel from '../components/FieldsPanel.jsx'
import Panel from '../layout/Panel.jsx'

// Toutes les informations détaillées, regroupées par thème.
export default function CharacterDossier({ character: c }) {
  return (
    <div className="stack">
      <Panel title="Histoire">
        <p className="prose">{c.history !== '???' ? c.history : 'Non renseignée.'}</p>
      </Panel>
      <div className="grid-2">
        {FIELD_GROUPS.map((group) => (
          <FieldsPanel key={group.id} group={group} character={c} />
        ))}
      </div>
    </div>
  )
}
