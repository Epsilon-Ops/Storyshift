import { useState } from 'react'
import AbilitiesSection from '../components/AbilitiesSection.jsx'
import AbilityDetail from '../components/AbilityDetail.jsx'
import DecisionGraph from '../components/DecisionGraph.jsx'
import DecisionTree from '../components/DecisionTree.jsx'
import { MasteryPips, RatingBar } from '../components/Mastery.jsx'
import { RefList } from '../components/RefLink.jsx'
import { SKILL_RATINGS, masteryTier } from '../data/mastery.js'
import { MOVES } from '../data/moves.js'
import Panel from '../layout/Panel.jsx'
import Tabs from '../layout/Tabs.jsx'
import Icon from '../components/Icon.jsx'
import { buildHash } from '../app/router.js'

const SUBS = [
  { id: 'capacites', label: 'Capacités' },
  { id: 'mouvements', label: 'Mouvements' },
  { id: 'passifs', label: 'Passifs' },
  { id: 'competences', label: 'Compétences' },
  { id: 'arbre', label: 'Arbre de décision' },
]

// Capacités & combat : capacités, mouvements, passifs, compétences et arbre de décision,
// propres à la forme affichée (les passifs et compétences sont communs à toutes les formes).
export default function CharacterAbilities({ character: c, form, route, go }) {
  const sub = SUBS.some((s) => s.id === route.sub) ? route.sub : 'capacites'
  const setSub = (s) => go({ ...route, sub: s, ability: null })
  const meta = form.isBase ? 'Forme de base' : form.name

  return (
    <div className="stack">
      <Tabs items={SUBS} value={sub} onChange={setSub} label="Sous-sections" variant="chips" />

      {sub === 'capacites' && (
        <AbilitiesPanel character={c} form={form} route={route} go={go} meta={meta} />
      )}

      {sub === 'mouvements' && <MovesPanel character={c} />}

      {sub === 'passifs' && <PassivesPanel character={c} />}

      {sub === 'competences' && <SkillsPanel character={c} />}

      {sub === 'arbre' && form.combatTree && (
        <TreePanel key={form.id} tree={form.combatTree} abilities={form.abilities} meta={meta} />
      )}
      {sub === 'arbre' && !form.combatTree && <Panel><p className="empty">Aucun arbre de décision pour cette forme.</p></Panel>}
    </div>
  )
}

function AbilitiesPanel({ character: c, form, route, go, meta }) {
  const abilities = form.abilities
  const open = abilities.find((a) => a.id === route.ability) ?? null
  const openAbility = (id) => go({ ...route, sub: 'capacites', ability: id })

  return (
    <Panel title="Capacités" meta={meta}>
      {abilities.length === 0 ? (
        <p className="empty">Aucune capacité définie pour cette forme.</p>
      ) : (
        <AbilitiesSection
          abilities={abilities}
          selectedId={open?.id ?? null}
          onSelect={(id) => openAbility(id === open?.id ? null : id)}
        />
      )}
      {open && <AbilityDetail ability={open} character={c} onClose={() => openAbility(null)} />}
    </Panel>
  )
}

function MovesPanel({ character: c }) {
  const moves = MOVES.filter((m) => m.owners.includes(c.id))
  if (!moves.length) return <Panel title="Mouvements"><p className="empty">Aucun mouvement enregistré pour ce personnage.</p></Panel>

  return (
    <Panel title="Mouvements" meta={`${moves.length} entrée${moves.length > 1 ? 's' : ''}`}>
      <p className="muted small">Chaque mouvement a sa propre fiche dans le Codex.</p>
      <div className="entry-grid">
        {moves.map((m) => (
          <a key={m.id} className="entry-card" href={buildHash({ section: 'capacites', id: 'mouvement', form: m.id })}>
            <span className="entry-card__type">{m.type}</span>
            <span className="entry-card__name">{m.name}</span>
            <span className="muted small">{m.summary}</span>
            <MasteryPips value={m.mastery} compact />
          </a>
        ))}
      </div>
    </Panel>
  )
}

function PassivesPanel({ character: c }) {
  if (!c.passives.length) return <Panel title="Passifs"><p className="empty">Aucun passif enregistré.</p></Panel>
  const groups = [...new Set(c.passives.map((p) => p.category))]

  return (
    <Panel title="Passifs" meta={`${c.passives.length} passif${c.passives.length > 1 ? 's' : ''} · communs à toutes les formes`}>
      {groups.map((g) => (
        <div key={g} className="group-block">
          <span className="eyebrow">{g}</span>
          <div className="passive-grid">
            {c.passives.filter((p) => p.category === g).map((p) => (
              <article key={p.id} className={`passive-card tier-${masteryTier(p.mastery).key} ${p.always ? 'is-always' : ''}`}>
                <div className="passive-card__top">
                  <Icon name="shield" size={24} />
                  <span className="badge">{p.always ? 'Permanent' : 'Conditionnel'}</span>
                </div>
                <h3>{p.name}</h3>
                <p className="muted small">{p.summary}</p>
                <MasteryPips value={p.mastery} compact />
                <p className="prose small">{p.description}</p>
                <span className="eyebrow">Déclenchement</span>
                <p className="small">{p.trigger}</p>
                {p.effects?.length > 0 && (
                  <>
                    <span className="eyebrow">Effets</span>
                    <ul className="plain-list small">{p.effects.map((t, i) => <li key={i}>{t}</li>)}</ul>
                  </>
                )}
                {p.limits?.length > 0 && (
                  <>
                    <span className="eyebrow">Limites</span>
                    <ul className="plain-list small">{p.limits.map((t, i) => <li key={i}>{t}</li>)}</ul>
                  </>
                )}
                <RefList refs={p.links} />
              </article>
            ))}
          </div>
        </div>
      ))}
    </Panel>
  )
}

function SkillsPanel({ character: c }) {
  if (!c.skills.length) return <Panel title="Compétences"><p className="empty">Aucune compétence enregistrée.</p></Panel>

  return (
    <Panel title="Compétences" meta={`${c.skills.length} compétence${c.skills.length > 1 ? 's' : ''}`}>
      <div className="passive-grid">
        {c.skills.map((s) => (
          <article key={s.id} className={`passive-card tier-${masteryTier(s.mastery).key}`}>
            <div className="passive-card__top">
              <Icon name="flask" size={24} />
              <span className="badge">{s.category}</span>
            </div>
            <h3>{s.name}</h3>
            <p className="muted small">{s.summary}</p>
            <MasteryPips value={s.mastery} compact />
            <div className="ratings">
              {SKILL_RATINGS.map((r) => (
                <RatingBar key={r.key} label={r.label} value={s.ratings?.[r.key] ?? 0} />
              ))}
            </div>
            <RefList refs={s.links} />
          </article>
        ))}
      </div>
    </Panel>
  )
}

function TreePanel({ tree, abilities, meta }) {
  const [mode, setMode] = useState('graph')
  return (
    <Panel title="Arbre de décision en combat" meta={meta}>
      <div className="seg seg--chips" role="group" aria-label="Affichage de l’arbre">
        <button className={mode === 'graph' ? 'is-on' : ''} aria-pressed={mode === 'graph'} onClick={() => setMode('graph')}>Arbre</button>
        <button className={mode === 'steps' ? 'is-on' : ''} aria-pressed={mode === 'steps'} onClick={() => setMode('steps')}>Pas à pas</button>
      </div>
      {mode === 'graph'
        ? <DecisionGraph tree={tree} />
        : <DecisionTree tree={tree} abilities={abilities} onOpenAbility={() => {}} />}
    </Panel>
  )
}
