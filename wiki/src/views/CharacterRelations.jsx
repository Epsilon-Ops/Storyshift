import RelationsPanel from '../components/RelationsPanel.jsx'
import Panel from '../layout/Panel.jsx'

export default function CharacterRelations({ character: c, go }) {
  return (
    <Panel title="Toile de relations" meta={`${c.relationships.length} lien${c.relationships.length > 1 ? 's' : ''}`}>
      <RelationsPanel character={c} go={go} />
    </Panel>
  )
}
