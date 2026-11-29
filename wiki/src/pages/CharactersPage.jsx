import { characters, getCharacter, MEDIA } from '../characters/index.js'
import { paletteVars } from '../theme.js'
import { tierLabel } from '../utils/tiers.js'
import PageHero from '../layout/PageHero.jsx'
import Gem from '../layout/Gem.jsx'
import NotFound from '../layout/NotFound.jsx'
import Portrait from '../components/Portrait.jsx'
import CharacterPage from './CharacterPage.jsx'

// Galerie des personnages, regroupés par média, ou fiche de celui désigné par la route.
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
        subtitle={`${characters.length} fiches, classées par média. Choisissez-en une pour explorer ses statistiques, ses capacités et ses formes.`}
      />

      {MEDIA.map((media) => {
        const list = characters.filter((c) => c.media === media.id)
        if (!list.length) return null
        return (
          <section key={media.id} className="media-section" aria-labelledby={`media-${media.id}`}>
            <header className="media-head">
              <h2 id={`media-${media.id}`} className="media-title">{media.label}</h2>
              <span className="media-count">{list.length} fiche{list.length > 1 ? 's' : ''}</span>
            </header>

            <div className="gallery">
              {list.map((c, i) => (
                <CharacterCard
                  key={c.id}
                  character={c}
                  index={i + 1}
                  onOpen={() => go({ section: 'personnages', id: c.id })}
                />
              ))}
            </div>
          </section>
        )
      })}
    </>
  )
}

function CharacterCard({ character: c, index, onOpen }) {
  return (
    <button className="gem-card" style={paletteVars(c.colors)} onClick={onOpen}>
      <span className="gem-card__index">{String(index).padStart(2, '0')}</span>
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
  )
}
