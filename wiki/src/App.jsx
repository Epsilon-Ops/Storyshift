import { useRoute } from './app/router.js'
import Rail from './layout/Rail.jsx'
import CharactersPage from './pages/CharactersPage.jsx'
import LocationsPage from './pages/LocationsPage.jsx'
import EventsPage from './pages/EventsPage.jsx'
import ObjectsPage from './pages/ObjectsPage.jsx'
import MatchupsPage from './pages/MatchupsPage.jsx'
import CodexPage from './pages/CodexPage.jsx'

const PAGES = {
  personnages: CharactersPage,
  lieux: LocationsPage,
  evenements: EventsPage,
  objets: ObjectsPage,
  matchups: MatchupsPage,
  capacites: CodexPage,
}

// Coquille de l’application : navigation à gauche, contenu à droite.
// La page active est choisie par la route (hash) ; elle reçoit `route` et `go`.
export default function App() {
  const [route, go] = useRoute()
  const Page = PAGES[route.section]

  return (
    <div className="shell">
      <Rail current={route.section} onSelect={(section) => go({ section })} />
      <div className="stage">
        <main className="page" key={route.section}>
          <Page route={route} go={go} />
        </main>
        <footer className="foot">Codex · wiki de fiction · données d’exemple</footer>
      </div>
    </div>
  )
}
