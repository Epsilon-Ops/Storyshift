import { characters, getCharacter } from '../characters/index.js'
import { paletteVars } from '../theme.js'
import { tierLabel } from '../utils/tiers.js'
import PageHero from '../layout/PageHero.jsx'
import Gem from '../layout/Gem.jsx'
import NotFound from '../layout/NotFound.jsx'
import Portrait from '../components/Portrait.jsx'
import CharacterPage from './CharacterPage.jsx'

// Galerie des personnages, ou fiche de celui désigné par la route.
export default function CharactersPage({ route, go }) {
  if (route.id) {
    const character = getCharacter(route.id)
    if (!character) {
      return <NotFound label="Personnage introuvable." onBack={() => go({ section: 'personnages' })} />
    }
    return <CharacterPage character={character} route={route} go={go} />
  }

  return (
    <>
      <PageHero
        eyebrow="Registre · 01"
        title="Personnages"
        subtitle={`${characters.length} fiches. Choisissez-en une pour explorer ses statistiques, ses capacités et ses formes.`}
      />

      <div className="gallery">
        {characters.map((c, i) => (
          <button
            key={c.id}
            className="gem-card"
            style={paletteVars(c.colors)}
            onClick={() => go({ section: 'personnages', id: c.id })}
          >
            <span className="gem-card__index">{String(i + 1).padStart(2, '0')}</span>
            <Gem size={104}>
              <Portrait character={c} size={62} />
            </Gem>
            <span className="gem-card__name">{c.firstName} {c.lastName}</span>
            <span className="muted small">{c.alias}</span>
            <span className="gem-card__meta">
              <span className="badge">{c.tier} · {tierLabel(c.tier)}</span>
              {c.forms.length > 0 && (
                <span className="badge badge--form">
                  {c.forms.length} forme{c.forms.length > 1 ? 's' : ''}
                </span>
              )}
            </span>
            <span className="palette" aria-hidden="true">
              {c.colors.map((col) => <i key={col} style={{ background: col }} />)}
            </span>
          </button>
        ))}
      </div>
    </>
  )
}
