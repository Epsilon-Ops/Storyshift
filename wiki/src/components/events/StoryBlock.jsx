import { useState } from 'react'
import EventCard from './EventCard.jsx'
import { SAGAS, storyBounds, getEvent } from '../../data/events.js'

// Histoire dépliable : son début et sa fin sont affichés dans l’en-tête. Les événements se déplient dedans.
export default function StoryBlock({ story, events, initialOpen = false, povKey }) {
  const [open, setOpen] = useState(initialOpen)
  const bounds = storyBounds(story)
  const saga = SAGAS.find((s) => s.id === story.saga)
  const shown = events.map((id) => getEvent(id)).filter(Boolean)

  return (
    <section className={`story ${open ? 'is-open' : ''}`}>
      <button className="story__head" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="story__chev" aria-hidden="true">▸</span>
        <span className="story__main">
          <span className="story__title">{story.title}</span>
          <span className="story__ends">
            <span>Début : {getEvent(bounds.start)?.title}</span>
            <span>Fin : {getEvent(bounds.end)?.title}</span>
          </span>
        </span>
        <span className="story__meta">
          <span className="badge">{saga?.label ?? story.saga}</span>
          <span className="muted small">{shown.length}/{story.events.length} événement{story.events.length > 1 ? 's' : ''}</span>
        </span>
      </button>

      {open && (
        <div className="story__body">
          {story.summary && <p className="prose story__summary">{story.summary}</p>}
          <ol className="story__list">
            {shown.map((e) => {
              const role = e.id === bounds.start ? 'start' : e.id === bounds.end ? 'end' : null
              return (
                <li key={e.id}>
                  <EventCard event={e} role={role} initialPov={povKey} />
                </li>
              )
            })}
          </ol>
        </div>
      )}
    </section>
  )
}
