import { storiesWith } from '../data/events.js'
import StoryBlock from '../components/events/StoryBlock.jsx'
import Panel from '../layout/Panel.jsx'

// Histoires du personnage : mêmes histoires que la page Événements, filtrées sur ses propres événements,
// et vues de son point de vue.
export default function CharacterArcs({ character: c }) {
  const stories = storiesWith(c.id)
  return (
    <Panel title="Histoires" meta={`${stories.length} histoire${stories.length > 1 ? 's' : ''}`}>
      {stories.length === 0 ? (
        <p className="empty">Aucune histoire enregistrée pour ce personnage.</p>
      ) : (
        <div className="stories">
          {stories.map((s, i) => (
            <StoryBlock key={s.id} story={s} events={s.events} initialOpen={i === 0} povKey={c.id} />
          ))}
        </div>
      )}
    </Panel>
  )
}
