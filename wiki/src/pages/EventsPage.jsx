import { useMemo, useState } from 'react'
import { STORIES, SAGAS, KINDS, eventsWith, getEvent } from '../data/events.js'
import { characters, getCharacter } from '../characters/index.js'
import PageHero from '../layout/PageHero.jsx'
import Tabs from '../layout/Tabs.jsx'
import StoryBlock from '../components/events/StoryBlock.jsx'

const MODES = [
  { id: 'saga', label: 'Par saga' },
  { id: 'personnage', label: 'Par personnage' },
  { id: 'type', label: 'Par type de moment' },
]
const KIND_FILTERS = [{ id: 'all', label: 'Tous' }, ...Object.entries(KINDS).map(([id, k]) => ({ id, label: `${k.icon} ${k.label}` }))]

// Événements, groupés par histoire. Le filtre choisit quelles histoires et quels événements sont montrés.
export default function EventsPage() {
  const [mode, setMode] = useState('saga')
  const [saga, setSaga] = useState('sega')
  const [charId, setCharId] = useState('mindscape_pecan_modern')
  const [kind, setKind] = useState('all')

  const groups = useMemo(() => {
    return STORIES
      .filter((s) => (mode === 'saga' ? s.saga === saga : true))
      .map((s) => {
        let ids = s.events
        if (mode === 'personnage') ids = ids.filter((id) => getEvent(id)?.participants.includes(charId))
        if (mode === 'type' && kind !== 'all') ids = ids.filter((id) => getEvent(id)?.kind === kind)
        return { story: s, ids }
      })
      .filter((g) => g.ids.length > 0)
  }, [mode, saga, charId, kind])

  const total = groups.reduce((n, g) => n + g.ids.length, 0)
  const char = getCharacter(charId)
  const sagaLabel = SAGAS.find((s) => s.id === saga)?.label

  return (
    <>
      <PageHero
        eyebrow="Chronologie · 04"
        title="Événements"
        subtitle="Chaque événement se vit différemment selon la personne. Choisissez un point de vue pour voir la scène depuis ses yeux."
      />

      <Tabs items={MODES} value={mode} onChange={setMode} label="Mode de filtre" />

      <div className="ev-filter">
        {mode === 'saga' && (
          <div className="seg seg--chips" role="group" aria-label="Saga">
            {SAGAS.map((s) => (
              <button key={s.id} className={saga === s.id ? 'is-on' : ''} aria-pressed={saga === s.id} onClick={() => setSaga(s.id)}>{s.label}</button>
            ))}
          </div>
        )}
        {mode === 'personnage' && (
          <label className="char-filter">
            <span>Personnage</span>
            <select value={charId} onChange={(e) => setCharId(e.target.value)}>
              {characters.map((c) => <option key={c.id} value={c.id}>{c.firstName} {c.lastName} ({eventsWith(c.id).length})</option>)}
            </select>
          </label>
        )}
        {mode === 'type' && (
          <div className="seg seg--chips" role="group" aria-label="Type de moment">
            {KIND_FILTERS.map((k) => (
              <button key={k.id} className={kind === k.id ? 'is-on' : ''} aria-pressed={kind === k.id} onClick={() => setKind(k.id)}>{k.label}</button>
            ))}
          </div>
        )}
      </div>

      <p className="muted small ev-summary">
        {mode === 'saga' && `${sagaLabel} · `}
        {mode === 'personnage' && `Vu par ${char?.firstName} · `}
        {mode === 'type' && kind !== 'all' && `${KINDS[kind].label} · `}
        {groups.length} histoire{groups.length > 1 ? 's' : ''} · {total} événement{total > 1 ? 's' : ''}
      </p>

      {groups.length === 0 ? (
        <p className="empty">Aucun événement ne correspond à ce filtre.</p>
      ) : (
        <div className="stories">
          {groups.map((g, i) => (
            <StoryBlock
              key={g.story.id}
              story={g.story}
              events={g.ids}
              initialOpen={i === 0}
              povKey={mode === 'personnage' ? charId : undefined}
            />
          ))}
        </div>
      )}
    </>
  )
}
