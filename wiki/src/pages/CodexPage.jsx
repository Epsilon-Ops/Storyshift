import { useMemo, useState } from 'react'
import { KINDS, SKILL_RATINGS, MOVE_PROPERTIES, MASTERY_STAGES } from '../data/mastery.js'
import { allEntries, entriesOfKind, getEntry, ownerOf } from '../utils/codex.js'
import { buildHash } from '../app/router.js'
import { getMove } from '../data/moves.js'
import PageHero from '../layout/PageHero.jsx'
import Panel from '../layout/Panel.jsx'
import Tabs from '../layout/Tabs.jsx'
import NotFound from '../layout/NotFound.jsx'
import Icon from '../components/Icon.jsx'
import { MasteryPips, RatingBar } from '../components/Mastery.jsx'
import { RefList } from '../components/RefLink.jsx'

// Codex : toutes les capacités, mouvements, passifs et compétences. Route : #/capacites/<type>/<id>.
export default function CodexPage({ route, go }) {
  if (route.id) {
    const entry = getEntry(route.id, route.form)
    if (!entry) return <NotFound label="Entrée introuvable dans le codex." onBack={() => go({ section: 'capacites' })} />
    return <EntryPage entry={entry} go={go} />
  }
  return <CodexIndex />
}

function CodexIndex() {
  const [kind, setKind] = useState('all')
  const [query, setQuery] = useState('')
  const entries = useMemo(() => (kind === 'all' ? allEntries() : entriesOfKind(kind)), [kind])
  const q = query.trim().toLowerCase()
  const visible = entries.filter((e) => !q || e.name.toLowerCase().includes(q) || e.summary?.toLowerCase().includes(q))
  const filters = [{ id: 'all', label: 'Tout' }, ...Object.entries(KINDS).map(([id, k]) => ({ id, label: k.plural }))]

  return (
    <>
      <PageHero
        eyebrow="Codex · 07"
        title="Capacités"
        subtitle={`${allEntries().length} entrées : capacités, mouvements, passifs et compétences. Chacune a sa fiche et peut en citer d’autres.`}
      />
      <Tabs items={filters} value={kind} onChange={setKind} label="Type d’entrée" variant="chips" />
      <input className="field-search" type="search" placeholder="Rechercher dans le codex…" aria-label="Rechercher dans le codex" value={query} onChange={(e) => setQuery(e.target.value)} />

      <div className="entry-grid">
        {visible.map((e) => (
          <a key={`${e.kind}/${e.id}`} className="entry-card" href={buildHash({ section: 'capacites', id: e.kind, form: e.id })}>
            <span className="entry-card__type">
              <Icon name={e.icon} size={16} /> {KINDS[e.kind].label}
            </span>
            <span className="entry-card__name">{e.name}</span>
            <span className="muted small">{e.summary}</span>
            <MasteryPips value={e.mastery} compact />
          </a>
        ))}
        {visible.length === 0 && <p className="empty">Aucune entrée ne correspond.</p>}
      </div>
    </>
  )
}

function EntryPage({ entry: e, go }) {
  const owners = e.owners.map(ownerOf).filter(Boolean)
  const move = e.kind === 'mouvement' ? getMove(e.id) : null
  const skillRatings = e.kind === 'competence' ? e.data.ratings : null

  return (
    <>
      <button className="back" onClick={() => go({ section: 'capacites' })}>← Codex</button>

      <header className="char-hero">
        <div className="char-hero__text">
          <span className="eyebrow"><Icon name={e.icon} size={14} /> {KINDS[e.kind].label}</span>
          <h1 className="hero__title">{e.name}</h1>
          <p className="hero__subtitle">{e.summary}</p>
          <div className="char-hero__meta">
            {e.category && <span className="badge">{e.category}</span>}
            <MasteryPips value={e.mastery} />
          </div>
        </div>
      </header>

      <div className="grid-main">
        <Panel title="Description">
          <p className="prose">{move?.description ?? e.data.description ?? e.data.details ?? e.summary}</p>
          {e.kind === 'passif' && (
            <>
              <span className="eyebrow">Déclenchement</span>
              <p className="prose">{e.data.trigger}</p>
            </>
          )}
          {move && (
            <>
              <span className="eyebrow">Exécution</span>
              <table className="info-table">
                <tbody>
                  {Object.entries(move.execution).map(([k, v]) => (
                    <tr key={k}><td>{labelOf(k)}</td><td>{v}</td></tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </Panel>

        <Panel title="Présence">
          <span className="eyebrow">Portée par</span>
          {owners.length === 0 ? <p className="muted small">Aucun personnage.</p> : (
            <ul className="plain-list">
              {owners.map((o) => (
                <li key={o.id}>
                  <a className="reflink" href={buildHash({ section: 'personnages', id: o.id })}>{o.firstName} {o.lastName}</a>
                </li>
              ))}
            </ul>
          )}
          {e.backlinks.length > 0 && (
            <>
              <span className="eyebrow">Référencé par</span>
              <RefList refs={e.backlinks} />
            </>
          )}
          {e.links.length > 0 && (
            <>
              <span className="eyebrow">Voir aussi</span>
              <RefList refs={e.links} />
            </>
          )}
        </Panel>
      </div>

      {move && (
        <Panel title="Caractéristiques de combat" meta="sur 100">
          <div className="ratings">
            {MOVE_PROPERTIES.map((p) => <RatingBar key={p.key} label={p.label} value={move.combat[p.key]} />)}
          </div>
          <div className="grid-2">
            <div><span className="eyebrow">Avantages</span><ul className="plain-list">{move.advantages.map((t, i) => <li key={i}>{t}</li>)}</ul></div>
            <div><span className="eyebrow">Inconvénients</span><ul className="plain-list">{move.drawbacks.map((t, i) => <li key={i}>{t}</li>)}</ul></div>
          </div>
        </Panel>
      )}

      {skillRatings && (
        <Panel title="Notes" meta="sur 100">
          <div className="ratings">
            {SKILL_RATINGS.map((r) => <RatingBar key={r.key} label={r.label} value={skillRatings[r.key] ?? 0} />)}
          </div>
        </Panel>
      )}

      <Panel title="Niveaux de maîtrise" meta="15 paliers">
        <ol className="stage-list">
          {MASTERY_STAGES.map((s, i) => (
            <li key={s} className={i <= e.mastery ? 'is-reached' : ''}>{i + 1}. {s}</li>
          ))}
        </ol>
      </Panel>
    </>
  )
}

const LABELS = {
  startingPosition: 'Position de départ',
  trigger: 'Déclenchement',
  duration: 'Durée',
  cooldown: 'Recharge',
  cost: 'Coût',
}
const labelOf = (k) => LABELS[k] ?? k
