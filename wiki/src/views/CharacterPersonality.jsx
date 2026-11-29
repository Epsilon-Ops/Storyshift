import PersonalityPanel from '../components/PersonalityPanel.jsx'
import Panel from '../layout/Panel.jsx'

// La personnalité ne change pas avec la forme : c’est ce qui relie toutes les transformations.
export default function CharacterPersonality({ character: c }) {
  return (
    <Panel title="Personnalité" meta={c.forms.length ? 'Commune à toutes les formes' : null}>
      <p className="muted small">
        Ces traits sont ceux de {c.firstName}, quelle que soit la forme adoptée.
      </p>
      <PersonalityPanel personality={c.personality} />
    </Panel>
  )
}
