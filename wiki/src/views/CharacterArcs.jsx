import ArcsTimeline from '../components/ArcsTimeline.jsx'
import Panel from '../layout/Panel.jsx'

export default function CharacterArcs({ character: c }) {
  return (
    <Panel title="Histoires">
      <ArcsTimeline arcs={c.arcs} />
    </Panel>
  )
}
