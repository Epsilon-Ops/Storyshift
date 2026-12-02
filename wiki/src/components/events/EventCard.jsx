import { useState } from 'react'
import { getCharacter } from '../../characters/index.js'
import { locations } from '../../data/locations.js'
import { KINDS, STATUS, povFor } from '../../data/events.js'
import { buildHash } from '../../app/router.js'
import { relationBetween } from '../../utils/relations.js'

const placeName = (id) => locations.find((l) => l.id === id)?.name ?? id
const nameOf = (key) => (key === 'neutre' ? 'Témoin extérieur' : getCharacter(key)?.firstName ?? key)

// Carte d’un événement : son format dépend de son type. Le point de vue se choisit parmi les participants.
export default function EventCard({ event, role = null, initialPov }) {
  const keys = event.participants.length ? event.participants : ['neutre']
  const [pov, setPov] = useState(initialPov && keys.includes(initialPov) ? initialPov : keys[0])
  const data = povFor(event, pov) ?? {}
  const kind = KINDS[event.kind] ?? KINDS.scene
  const others = keys.filter((k) => k !== pov && k !== 'neutre')

  return (
    <article className={`ev ev--${event.kind} ${role ? `is-${role}` : ''}`}>
      <header className="ev__head">
        <span className="ev__date">{event.dateLabel}</span>
        <span className="badge">{kind.icon} {kind.label}</span>
        <span className="muted small">{event.scale}</span>
        {role === 'start' && <span className="marker marker--start">Début de l’histoire</span>}
        {role === 'end' && <span className="marker marker--end">Fin de l’histoire</span>}
      </header>
      <h3 className="ev__title">{event.title}</h3>
      <p className="ev__desc">{event.description}</p>

      <div className="pov">
        <span className="eyebrow">Point de vue</span>
        <div className="seg seg--chips" role="group" aria-label="Point de vue">
          {keys.map((k) => (
            <button key={k} className={pov === k ? 'is-on' : ''} aria-pressed={pov === k} onClick={() => setPov(k)}>
              {nameOf(k)}
            </button>
          ))}
        </div>
        {data.perspective && <blockquote className="pov__quote">« {data.perspective} »</blockquote>}
        {others.length > 0 && (
          <p className="small muted">
            Vécu aussi par :{' '}
            {others.map((k, i) => (
              <span key={k}>
                {i > 0 && ', '}
                <a className="reflink" href={buildHash({ section: 'personnages', id: k })}>{nameOf(k)}</a>
              </span>
            ))}
          </p>
        )}
      </div>

      {event.kind === 'combat' && <CombatBody event={event} pov={pov} data={data} />}
      {event.kind === 'voyage' && <TravelBody event={event} data={data} />}
      {event.kind !== 'combat' && event.kind !== 'voyage' && <GenericBody data={data} />}
    </article>
  )
}

// Format combat de boss : contexte, relation, objectif, contexte du combat, état mental, issue, état final.
function CombatBody({ event, pov, data }) {
  const opp = event.opponent
  const self = pov !== 'neutre' ? getCharacter(pov) : null
  const oppChar = opp?.characterId ? getCharacter(opp.characterId) : null
  const rel = self && oppChar ? relationBetween(self, oppChar.id) : null

  return (
    <div className="ev-body">
      <Section label="Contexte">{data.context ?? event.description}</Section>
      <Section label="Relation avec l’adversaire">
        <strong>{opp?.name ?? 'Adversaire inconnu'}</strong>
        {' — '}{data.relation ?? 'non renseignée'}
        {rel && <span className="badge badge--rel">{rel.type}</span>}
      </Section>
      <Section label="Objectif">
        {data.objective ?? 'Non renseigné'} <Reached value={data.reached} />
      </Section>
      <Section label="Contexte du combat">
        <dl className="ctx">
          <dt>Équipement</dt><dd>{(data.equipment ?? []).join(', ') || '—'}</dd>
          <dt>Forme</dt><dd>{data.form ?? '—'}</dd>
          <dt>Environnement</dt><dd>{data.environment ?? '—'}</dd>
          <dt>Contraintes</dt><dd>{(data.constraints ?? []).join(' · ') || '—'}</dd>
        </dl>
      </Section>
      <Section label="État mental">{data.mental ?? 'Non renseigné'}</Section>
      <Section label="Issue">{data.result ?? 'Non renseignée'}</Section>
      <Section label="État final"><StatusBadge status={data.status} /></Section>
    </div>
  )
}

// Format voyage / niveau : lieu traversé, moyens, description, état mental, objectif, état final.
function TravelBody({ event, data }) {
  const where = data.location ?? event.locations[0]
  return (
    <div className="ev-body">
      <Section label="Niveau / zone">{placeName(where)}</Section>
      <Section label="Moyens">
        {data.means?.length ? (
          <div className="tags">{data.means.map((m) => <span key={m} className="tag">{m}</span>)}</div>
        ) : '—'}
      </Section>
      <Section label="Description">{data.description ?? event.description}</Section>
      <Section label="État mental">{data.mental ?? 'Non renseigné'}</Section>
      <Section label="Objectif">{data.objective ?? 'Non renseigné'} <Reached value={data.reached} /></Section>
      <Section label="État final"><StatusBadge status={data.status} /></Section>
    </div>
  )
}

// Format standard : description et état du point de vue.
function GenericBody({ data }) {
  if (!data || (!data.mental && !data.objective && !data.status)) return null
  return (
    <div className="ev-body">
      {data.mental && <Section label="État mental">{data.mental}</Section>}
      {data.objective && <Section label="Objectif">{data.objective} <Reached value={data.reached} /></Section>}
      {data.status && <Section label="État final"><StatusBadge status={data.status} /></Section>}
    </div>
  )
}

function Section({ label, children }) {
  return (
    <div className="ev-section">
      <span className="eyebrow">{label}</span>
      <div>{children}</div>
    </div>
  )
}

function Reached({ value }) {
  if (value === undefined) return null
  return <span className={`reached ${value ? 'is-yes' : 'is-no'}`}>{value ? 'Atteint' : 'Non atteint'}</span>
}

// État final : couleur selon la gravité.
export function StatusBadge({ status }) {
  if (!status) return <span className="muted">—</span>
  const tone = ['Mort', 'Capturé'].includes(status) ? 'bad' : ['Intact', 'Sauvé', 'Enfui'].includes(status) ? 'good' : 'warn'
  return <span className={`status status--${tone}`} title={STATUS.join(' · ')}>{status}</span>
}
