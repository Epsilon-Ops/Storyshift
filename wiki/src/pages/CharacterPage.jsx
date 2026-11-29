import { useEffect } from 'react'
import { applyGlobalTheme, resetGlobalTheme } from '../theme.js'
import { CHARACTER_TABS } from '../app/router.js'
import { resolveForm } from '../utils/forms.js'
import { tierLabel } from '../utils/tiers.js'
import Gem from '../layout/Gem.jsx'
import Icon from '../components/Icon.jsx'
import Portrait from '../components/Portrait.jsx'
import Tabs from '../layout/Tabs.jsx'
import Panel from '../layout/Panel.jsx'
import CharacterOverview from '../views/CharacterOverview.jsx'
import CharacterStats from '../views/CharacterStats.jsx'
import CharacterAbilities from '../views/CharacterAbilities.jsx'
import CharacterPersonality from '../views/CharacterPersonality.jsx'
import CharacterRelations from '../views/CharacterRelations.jsx'
import CharacterArcs from '../views/CharacterArcs.jsx'
import CharacterDossier from '../views/CharacterDossier.jsx'

const VIEWS = {
  apercu: CharacterOverview,
  statistiques: CharacterStats,
  capacites: CharacterAbilities,
  personnalite: CharacterPersonality,
  relations: CharacterRelations,
  parcours: CharacterArcs,
  dossier: CharacterDossier,
}

// Fiche d’un personnage. La forme affichée (base ou transformation) change les stats,
// les capacités et l’arbre de combat, ainsi que le thème de couleurs.
export default function CharacterPage({ character: c, route, go }) {
  const form = resolveForm(c, route.form) ?? resolveForm(c)
  const tab = VIEWS[route.tab] ? route.tab : 'apercu'
  const View = VIEWS[tab]

  // Le thème global prend les couleurs de la forme affichée, puis revient au défaut en quittant la fiche.
  useEffect(() => {
    applyGlobalTheme(form.colors)
    return () => resetGlobalTheme()
  }, [form.colors])

  const goTo = (patch) => go({ section: 'personnages', id: c.id, form: form.id, tab, ...patch })

  const banner = c.banner
    ? { backgroundImage: `linear-gradient(100deg, rgba(6, 5, 12, .94), rgba(6, 5, 12, .5)), url(${c.banner})` }
    : undefined

  const portraitSrc = form.image ?? c.avatar ?? c.image
  const name = form.isBase ? `${c.firstName} ${c.lastName}` : form.name

  return (
    <>
      <button className="back" onClick={() => go({ section: 'personnages' })}>← Tous les personnages</button>

      <header className={`char-hero ${c.banner ? 'has-banner' : ''}`} style={banner}>
        <Gem size={150}>
          {portraitSrc
            ? <Portrait character={c} src={portraitSrc} size={150} />
            : <Icon name={form.icon} size={72} />}
        </Gem>

        <div className="char-hero__text">
          <span className="eyebrow">{form.isBase ? 'Forme de base' : form.subtitle ?? 'Transformation'}</span>
          <h1 className="hero__title">{name}</h1>
          <p className="hero__subtitle">« {c.alias} »</p>
          <div className="char-hero__meta">
            <span className="badge">Tier {form.tier} · {tierLabel(form.tier)}</span>
            {c.faction && c.faction !== '???' && <span className="badge">{c.faction}</span>}
          </div>
        </div>
      </header>

      {c.forms.length > 0 && (
        <FormSwitch
          base={c}
          forms={c.forms}
          activeId={form.id}
          onSelect={(formId) => goTo({ form: formId, ability: null })}
        />
      )}

      {!form.isBase && <FormBrief form={form} />}

      <Tabs items={CHARACTER_TABS} value={tab} onChange={(t) => goTo({ tab: t, ability: null })} label="Sections de la fiche" />

      <div className="tab-panel" key={`${form.id}-${tab}`}>
        <View character={c} form={form} route={route} go={go} />
      </div>
    </>
  )
}

// Sélecteur de forme : la forme de base puis chaque transformation acquise.
function FormSwitch({ base, forms, activeId, onSelect }) {
  return (
    <div className="form-switch" role="group" aria-label="Forme">
      <button className={activeId === 'base' ? 'is-on' : ''} aria-pressed={activeId === 'base'} onClick={() => onSelect('base')}>
        <Icon name={base.icon} size={18} />
        <span>Forme de base</span>
      </button>
      {forms.map((f) => (
        <button
          key={f.id}
          className={activeId === f.id ? 'is-on' : ''}
          aria-pressed={activeId === f.id}
          style={f.colors ? { '--form-a': f.colors[0], '--form-b': f.colors[1] ?? f.colors[0] } : undefined}
          onClick={() => onSelect(f.id)}
        >
          <Icon name={f.icon ?? base.icon} size={18} />
          <span>
            {f.name}
            {f.acquiredLabel && <small>{f.acquiredLabel}</small>}
          </span>
        </button>
      ))}
    </div>
  )
}

// Rappel de la forme : comment elle s’obtient et ce qu’elle change.
function FormBrief({ form }) {
  return (
    <Panel accent className="form-brief">
      <div className="form-brief__grid">
        <div>
          <span className="eyebrow">Transformation</span>
          <p className="prose">{form.description ?? 'Aucune description.'}</p>
        </div>
        <div>
          <span className="eyebrow">Obtention</span>
          <p className="prose">{form.unlock ?? 'Non renseignée.'}</p>
          {form.acquiredLabel && <p className="muted small">Moment : {form.acquiredLabel}</p>}
        </div>
      </div>
    </Panel>
  )
}
