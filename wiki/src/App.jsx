import { useState } from 'react'
import CharactersPage from './pages/CharactersPage.jsx'
import LocationsPage from './pages/LocationsPage.jsx'
import EventsPage from './pages/EventsPage.jsx'
import ObjectsPage from './pages/ObjectsPage.jsx'
import MatchupsPage from './pages/MatchupsPage.jsx'

const SECTIONS = [
  { id: 'characters', label: 'Personnages', icon: '🔴', Page: CharactersPage },
  { id: 'locations', label: 'Lieux', icon: '🟠', Page: LocationsPage },
  { id: 'events', label: 'Événements', icon: '🟡', Page: EventsPage },
  { id: 'objects', label: 'Objets', icon: '🟢', Page: ObjectsPage },
  { id: 'matchups', label: 'Matchups', icon: '🔵', Page: MatchupsPage },
]

export default function App() {
  const [currentId, setCurrentId] = useState('characters')
  const current = SECTIONS.find((s) => s.id === currentId)
  const Page = current.Page

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">Storyshift</div>
        <nav>
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              className={s.id === currentId ? 'active' : ''}
              onClick={() => setCurrentId(s.id)}
            >
              {s.icon} {s.label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        <Page />
      </main>

      <footer>Codex : wiki de fiction · données d'exemple</footer>
    </div>
  )
}
