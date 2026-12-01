import { hasValue } from '../characters/fields.js'
import Panel from '../layout/Panel.jsx'
import Fact from '../layout/Fact.jsx'
import FormDossier from './FormDossier.jsx'

// Aperçu : résumé de la forme affichée, faits clés et liste des formes du personnage.
export default function CharacterOverview({ character: c, form, route, go }) {
  const shownFacts = form.isBase
    ? [
        ['Espèce', c.species],
        ['Âge', c.age],
        ['Faction', c.faction],
        ['Rôle', c.role],
        ['Statut', c.status],
        ['Origine', c.origin],
      ]
    : [
        ['Transformation', form.name],
        ['Obtenue', form.acquiredLabel],
        ['Tier', form.tier],
        ['Capacités', form.abilities.length],
      ]

  return (
    <div className="grid-main">
      <Panel title={form.isBase ? 'Résumé' : 'Présence de la forme'}>
        <p className="prose">
          {form.isBase
            ? (hasValue(c.history) && c.history !== '???' ? c.history : 'Aucune biographie renseignée pour le moment.')
            : (form.description ?? 'Aucune description.')}
        </p>
        {form.isBase && c.motivations?.length > 0 && (
          <>
            <span className="eyebrow">Motivations</span>
            <div className="tags">{c.motivations.map((m, i) => <span key={`${i}-${m}`} className="tag">{m}</span>)}</div>
          </>
        )}
      </Panel>

      <Panel title="En bref">
        <div className="facts">
          {shownFacts.map(([label, value]) => (
            <Fact key={label} label={label} value={hasValue(value) ? value : null} />
          ))}
        </div>
      </Panel>

      {c.forms.length > 0 && (
        <Panel title="Formes" meta={`${c.forms.length} transformation${c.forms.length > 1 ? 's' : ''}`} className="span-2">
          <div className="form-cards">
            {c.forms.map((f) => (
              <button
                key={f.id}
                className={`form-card ${f.id === form.id ? 'is-current' : ''}`}
                onClick={() => go({ section: 'personnages', id: c.id, form: f.id, tab: route.tab })}
              >
                <span className="form-card__name">{f.name}</span>
                <span className="muted small">{f.subtitle}</span>
                <span className="form-card__unlock">{f.unlock ?? '—'}</span>
              </button>
            ))}
          </div>
        </Panel>
      )}
          {!form.isBase && (
        <div className="span-2">
          <FormDossier form={form} />
        </div>
      )}
    </div>
  )
}
