import { useMemo, useState } from 'react'
import { characters, getCharacter } from '../characters/index.js'
import { resolveForm } from '../utils/forms.js'
import { locations } from '../data/locations.js'
import { getAbility } from '../data/abilities.js'
import {
  MATCH_TYPES, CONDITIONS, WEATHER, RESTRICTIONS, VICTORY, DEFEAT, DRAW, FACTORS,
  getMatchType, simulateMatch,
} from '../utils/matchEngine.js'
import PageHero from '../layout/PageHero.jsx'
import Panel from '../layout/Panel.jsx'
import Icon from '../components/Icon.jsx'

// Lieux proposés : ceux où un combat peut se dérouler (pas les univers ni les multivers).
const PLACES = locations.filter((l) => !['Multivers', 'Univers'].includes(l.type))

let uid = 0
const newId = () => `f${(uid += 1)}`

// Un combattant : personnage, forme, capacités activées, restrictions, objectif, état de départ et issues.
function newFighter(charId, type, formId = 'base') {
  const c = getCharacter(charId)
  const form = resolveForm(c, formId) ?? resolveForm(c)
  return {
    uid: newId(),
    charId,
    formId,
    abilities: form.abilities.map((a) => a.id),
    restrictions: [],
    objective: type,
    health: 100,
    mental: 100,
    endurance: 100,
    victory: 0,
    defeat: 0,
    draw: 0,
  }
}

const toEngine = (f) => ({
  char: getCharacter(f.charId),
  formId: f.formId,
  superForm: true,
  abilities: f.abilities,
  restrictions: f.restrictions,
  objective: f.objective,
  health: f.health,
  mental: f.mental,
  endurance: f.endurance,
  victory: f.victory,
  defeat: f.defeat,
  draw: f.draw,
})

export default function MatchupsPage() {
  const [type, setType] = useState('combat_mort')
  const [active, setActive] = useState(() => new Set(['superforms']))
  const [env, setEnv] = useState({ location: 'station-square', weather: 'clair', time: false, disruptive: false, support: false })
  const [sides, setSides] = useState(() => ({
    A: [newFighter('mindscape_pecan_modern', 'combat_mort')],
    B: [newFighter('sega_sonic_modern', 'combat_mort', 'super')],
  }))

  const globals = useMemo(() => ({ type, ...env, active }), [type, env, active])
  const result = useMemo(() => simulateMatch(
    { A: sides.A.map(toEngine), B: sides.B.map(toEngine) },
    globals,
  ), [sides, globals])

  const patchFighter = (side, uidValue, patch) =>
    setSides((s) => ({ ...s, [side]: s[side].map((f) => (f.uid === uidValue ? { ...f, ...patch } : f)) }))
  const addFighter = (side, charId) =>
    setSides((s) => ({ ...s, [side]: [...s[side], newFighter(charId, type)] }))
  const removeFighter = (side, uidValue) =>
    setSides((s) => ({ ...s, [side]: s[side].filter((f) => f.uid !== uidValue) }))

  const toggleCondition = (id) => setActive((prev) => {
    const next = new Set(prev)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    return next
  })
  const has = (id) => active.has(id)

  return (
    <>
      <PageHero
        eyebrow="Arène · 06"
        title="Matchups"
        subtitle="Un test de personnalité et de capacités : chaque combattant reçoit un score sur plusieurs facteurs, et le résultat dépend du type de match et des conditions."
      />

      <Panel title="Type de match" meta={getMatchType(type).label}>
        <div className="match-types">
          {MATCH_TYPES.map((t) => (
            <button
              key={t.id}
              className={`match-type ${t.id === type ? 'is-on' : ''}`}
              aria-pressed={t.id === type}
              onClick={() => setType(t.id)}
            >
              <span className="match-type__label">{t.label}</span>
              <span className="match-type__tags">{t.tags.join(' · ')}</span>
            </button>
          ))}
        </div>
      </Panel>

      <Panel title="Conditions" meta={active.size ? `${active.size} active${active.size > 1 ? 's' : ''}` : 'Aucune'} className="span-2">
        <div className="seg seg--chips" role="group" aria-label="Conditions du match">
          <button className={active.size === 0 ? 'is-on' : ''} aria-pressed={active.size === 0} onClick={() => setActive(new Set())}>Aucune</button>
          {CONDITIONS.map((c) => (
            <button key={c.id} className={has(c.id) ? 'is-on' : ''} aria-pressed={has(c.id)} onClick={() => toggleCondition(c.id)}>
              {c.label}
            </button>
          ))}
        </div>

        <div className="cond-grid">
          {has('location') && (
            <label className="field">
              <span>Lieu</span>
              <select value={env.location} onChange={(e) => setEnv({ ...env, location: e.target.value })}>
                {PLACES.map((l) => <option key={l.id} value={l.id}>{l.name} ({l.type})</option>)}
              </select>
            </label>
          )}
          {has('weather') && (
            <label className="field">
              <span>Météo</span>
              <select value={env.weather} onChange={(e) => setEnv({ ...env, weather: e.target.value })}>
                {Object.entries(WEATHER).map(([id, w]) => <option key={id} value={id}>{w.label}</option>)}
              </select>
            </label>
          )}
          {has('time') && (
            <label className="field field--check">
              <input type="checkbox" checked={env.time} onChange={(e) => setEnv({ ...env, time: e.target.checked })} />
              <span>Temps limité</span>
            </label>
          )}
          {has('disruptive') && (
            <label className="field field--check">
              <input type="checkbox" checked={env.disruptive} onChange={(e) => setEnv({ ...env, disruptive: e.target.checked })} />
              <span>Éléments hors-combat perturbateurs</span>
            </label>
          )}
          {has('support') && (
            <label className="field field--check">
              <input type="checkbox" checked={env.support} onChange={(e) => setEnv({ ...env, support: e.target.checked })} />
              <span>Support disponible (allié dans le camp)</span>
            </label>
          )}
        </div>
        <p className="muted small">
          Les conditions de départ (santé, mental, endurance), les restrictions et les formes se règlent sur chaque combattant.
        </p>
      </Panel>

      <div className="arena arena--wide">
        <Camp title="Camp A" tone="a" side="A" fighters={sides.A} type={type} has={has}
          onPatch={patchFighter} onAdd={addFighter} onRemove={removeFighter} />
        <div className="arena__vs" aria-hidden="true"><span className="vs-label">VS</span></div>
        <Camp title="Camp B" tone="b" side="B" fighters={sides.B} type={type} has={has}
          onPatch={patchFighter} onAdd={addFighter} onRemove={removeFighter} />
      </div>

      <ResultPanel result={result} />
    </>
  )
}

// Un camp : liste de combattants et ajout d’un combattant.
function Camp({ title, tone, side, fighters, type, has, onPatch, onAdd, onRemove }) {
  const [pick, setPick] = useState(characters[0].id)
  return (
    <Panel title={title} meta={`${fighters.length} combattant${fighters.length > 1 ? 's' : ''}`} className={`side side--${tone}`}>
      <div className="fighters">
        {fighters.map((f, i) => (
          <FighterCard key={f.uid} fighter={f} index={i} type={type} has={has}
            onPatch={(p) => onPatch(side, f.uid, p)} onRemove={() => onRemove(side, f.uid)}
            canRemove={fighters.length > 1} />
        ))}
      </div>
      <div className="add-fighter">
        <select value={pick} onChange={(e) => setPick(e.target.value)} aria-label="Ajouter un combattant">
          {characters.map((c) => <option key={c.id} value={c.id}>{c.firstName} {c.lastName}</option>)}
        </select>
        <button className="link-btn" onClick={() => onAdd(side, pick)}>+ Ajouter</button>
      </div>
    </Panel>
  )
}

// Carte d’un combattant : personnage, forme, objectif, capacités, restrictions, état de départ, issues.
function FighterCard({ fighter: f, index, type, has, onPatch, onRemove, canRemove }) {
  const c = getCharacter(f.charId)
  const form = resolveForm(c, f.formId) ?? resolveForm(c)
  const formOptions = c.forms

  const changeForm = (formId) => {
    const nf = resolveForm(c, formId) ?? resolveForm(c)
    onPatch({ formId, abilities: nf.abilities.map((a) => a.id) })
  }
  const toggleAbility = (id) => onPatch({
    abilities: f.abilities.includes(id) ? f.abilities.filter((x) => x !== id) : [...f.abilities, id],
  })
  const toggleRestriction = (id) => onPatch({
    restrictions: f.restrictions.includes(id) ? f.restrictions.filter((x) => x !== id) : [...f.restrictions, id],
  })
  const num = (key) => (e) => onPatch({ [key]: Math.max(0, Math.min(100, Number(e.target.value) || 0)) })

  return (
    <article className="fighter">
      <header className="fighter__head">
        <span className="fighter__name"><Icon name={c.icon} size={18} /> {c.firstName} {c.lastName}</span>
        <span className="muted small">#{index + 1}</span>
        {canRemove && <button className="link-btn" onClick={onRemove}>Retirer</button>}
      </header>

      <div className="fighter__grid">
        <label className="field">
          <span>Personnage</span>
          <select value={f.charId} onChange={(e) => onPatch({ charId: e.target.value, formId: 'base', abilities: resolveForm(getCharacter(e.target.value)).abilities.map((a) => a.id) })}>
            {characters.map((x) => <option key={x.id} value={x.id}>{x.firstName} {x.lastName}</option>)}
          </select>
        </label>

        {formOptions.length > 0 && (
          <label className="field">
            <span>Forme{has('superforms') ? '' : ' (super formes désactivées)'}</span>
            <select value={f.formId} disabled={!has('superforms')} onChange={(e) => changeForm(e.target.value)}>
              <option value="base">Forme de base</option>
              {formOptions.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
            </select>
          </label>
        )}

        <label className="field">
          <span>Objectif</span>
          <select value={f.objective} onChange={(e) => onPatch({ objective: e.target.value })}>
            {MATCH_TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
        </label>

        <label className="field">
          <span>Issue : victoire</span>
          <select value={f.victory} onChange={(e) => onPatch({ victory: Number(e.target.value) })}>
            {VICTORY.map((v, i) => <option key={v} value={i}>{v}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Issue : défaite</span>
          <select value={f.defeat} onChange={(e) => onPatch({ defeat: Number(e.target.value) })}>
            {DEFEAT.map((v, i) => <option key={v} value={i}>{v}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Issue : égalité</span>
          <select value={f.draw} onChange={(e) => onPatch({ draw: Number(e.target.value) })}>
            {DRAW.map((v, i) => <option key={v.label} value={i}>{v.label}</option>)}
          </select>
        </label>
      </div>

      <div className="fighter__block">
        <span className="eyebrow">Capacités disponibles</span>
        {form.abilities.length === 0 ? (
          <p className="muted small">Aucune capacité pour cette forme.</p>
        ) : (
          <div className="seg seg--chips">
            {form.abilities.map((a) => (
              <button key={a.id} className={f.abilities.includes(a.id) ? 'is-on' : ''} aria-pressed={f.abilities.includes(a.id)} onClick={() => toggleAbility(a.id)}>
                {getAbility(a.id).name}
              </button>
            ))}
          </div>
        )}
      </div>

      {has('restrictions') && (
        <div className="fighter__block">
          <span className="eyebrow">Restrictions</span>
          <div className="seg seg--chips">
            {RESTRICTIONS.map((r) => (
              <button key={r.id} className={f.restrictions.includes(r.id) ? 'is-on' : ''} aria-pressed={f.restrictions.includes(r.id)} onClick={() => toggleRestriction(r.id)}>
                {r.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {(has('health') || has('mental') || has('endurance')) && (
        <div className="fighter__grid fighter__grid--tight">
          {has('health') && (
            <label className="field"><span>Santé de départ (%)</span>
              <input type="number" min="0" max="100" value={f.health} onChange={num('health')} /></label>
          )}
          {has('mental') && (
            <label className="field"><span>Mental de départ (%)</span>
              <input type="number" min="0" max="100" value={f.mental} onChange={num('mental')} /></label>
          )}
          {has('endurance') && (
            <label className="field"><span>Endurance de départ (%)</span>
              <input type="number" min="0" max="100" value={f.endurance} onChange={num('endurance')} /></label>
          )}
        </div>
      )}

      <p className="muted small">Objectif courant : {getMatchType(f.objective).label} · forme : {form.name}</p>
    </article>
  )
}

// Résultat : pourcentages, facteurs décisifs, issues de chaque combattant, ou message d’information insuffisante.
function ResultPanel({ result }) {
  if (result.status === 'empty') {
    return <Panel title="Résultat"><p className="empty">Ajoutez au moins un combattant dans chaque camp.</p></Panel>
  }

  if (result.status === 'insufficient') {
    return (
      <Panel title="Résultat" meta={result.type.label}>
        <div className="insufficient">
          <strong>Pas assez d’information ou de contexte pour déterminer l’issue.</strong>
          <p className="muted small">Complétez les éléments suivants pour obtenir un résultat :</p>
          <ul className="plain-list">
            {result.missing.map((m) => <li key={m}>{m}</li>)}
          </ul>
        </div>
        <Outcomes outcomes={result.outcomes} />
      </Panel>
    )
  }

  const top = result.rows.slice(0, 6)
  return (
    <Panel accent title="Résultat" meta={`${result.type.label} · indicatif`}>
      <div className="odds">
        <OddsBar label={result.leadA} value={result.pA} tone="a" />
        <OddsBar label="Égalité" value={result.pDraw} tone="draw" />
        <OddsBar label={result.leadB} value={result.pB} tone="b" />
      </div>

      <span className="eyebrow">Facteurs décisifs</span>
      <div className="factors">
        {top.map((r) => (
          <div key={r.key} className="factor">
            <div className="factor__head">
              <span>{r.label}</span>
              <span className="muted small">{Math.round(r.a)} · {Math.round(r.b)}</span>
            </div>
            <div className="factor__bars">
              <div className="factor__a" style={{ width: `${r.a / 2}%` }} />
              <div className="factor__b" style={{ width: `${r.b / 2}%` }} />
            </div>
          </div>
        ))}
      </div>

      {result.missing.length > 0 && (
        <p className="muted small">Informations partielles : {result.missing.join(' · ')}.</p>
      )}

      <Outcomes outcomes={result.outcomes} timeLimit={result.timeLimit} />
    </Panel>
  )
}

function OddsBar({ label, value, tone }) {
  return (
    <div className={`odds__row tone-${tone}`}>
      <div className="odds__head"><span>{label}</span><strong>{value.toFixed(1)}%</strong></div>
      <div className="odds__track"><div className="odds__fill" style={{ width: `${value}%` }} /></div>
    </div>
  )
}

// Conditions de victoire, défaite et égalité, par combattant.
function Outcomes({ outcomes, timeLimit = true }) {
  return (
    <div className="outcomes">
      {outcomes.map((o, i) => (
        <div key={`${o.side}-${i}`} className={`outcome tone-${o.side.toLowerCase()}`}>
          <strong>{o.name}</strong>
          <span className="small"><em>Victoire :</em> {o.victory}</span>
          <span className="small"><em>Défaite :</em> {o.defeat}</span>
          <span className="small"><em>Égalité :</em> {o.draw.label}{o.draw.needsTime && !timeLimit ? ' (sans effet : pas de limite de temps)' : ''}</span>
        </div>
      ))}
    </div>
  )
}
