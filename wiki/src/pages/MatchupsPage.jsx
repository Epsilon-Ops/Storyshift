import { useMemo, useState } from 'react'
import { characters } from '../characters/index.js'
import { simulate } from '../utils/matchupEngine.js'
import { asFighter } from '../utils/forms.js'
import { tierLabel } from '../utils/tiers.js'
import PageHero from '../layout/PageHero.jsx'
import Panel from '../layout/Panel.jsx'
import Gem from '../layout/Gem.jsx'
import Icon from '../components/Icon.jsx'

// Simulation de combat. Chaque combattant peut être pris dans sa forme de base ou dans une transformation.
export default function MatchupsPage() {
  const [sideA, setSideA] = useState(() => characters.slice(0, 1).map((c) => c.id))
  const [sideB, setSideB] = useState(() => characters.slice(2, 3).map((c) => c.id))
  const [forms, setForms] = useState({}) // { [idPersonnage]: idForme }

  const teamA = useMemo(() => characters.filter((c) => sideA.includes(c.id)).map((c) => asFighter(c, forms[c.id])), [sideA, forms])
  const teamB = useMemo(() => characters.filter((c) => sideB.includes(c.id)).map((c) => asFighter(c, forms[c.id])), [sideB, forms])
  const results = useMemo(() => simulate(teamA, teamB), [teamA, teamB])

  // Un personnage ne peut pas être dans les deux camps à la fois.
  const toggle = (id, setMine, theirs) => {
    if (theirs.includes(id)) return
    setMine((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const pickForm = (id, formId) => setForms((f) => ({ ...f, [id]: formId }))

  return (
    <>
      <PageHero
        eyebrow="Arène · 06"
        title="Matchups"
        subtitle="Choisissez deux camps, puis la forme de chaque combattant. Les pourcentages se recalculent en direct."
      />

      <div className="arena">
        <Side
          title="Camp A"
          tone="a"
          selected={sideA}
          other={sideB}
          forms={forms}
          onPick={(id) => toggle(id, setSideA, sideB)}
          onForm={pickForm}
        />

        <div className="arena__vs" aria-hidden="true">
          <Gem size={72}><span className="vs-label">VS</span></Gem>
        </div>

        <Side
          title="Camp B"
          tone="b"
          selected={sideB}
          other={sideA}
          forms={forms}
          onPick={(id) => toggle(id, setSideB, sideA)}
          onForm={pickForm}
        />
      </div>

      {teamA.length > 0 && teamB.length > 0 ? (
        <Panel accent title={formatFormat(teamA.length, teamB.length)} className="result-panel">
          <p className="muted">
            {teamA.map(label).join(' & ')} <span className="vs-inline">contre</span> {teamB.map(label).join(' & ')}
          </p>
          {results.map((r) => <ResultRow key={r.id} r={r} />)}
        </Panel>
      ) : (
        <p className="empty">Sélectionnez au moins un personnage dans chaque camp.</p>
      )}
    </>
  )
}

function label(c) {
  const tier = tierLabel(c.tier)
  return `${c.firstName}${c.formLabel ? ` (${c.formLabel})` : ''} · ${tier}`
}

function Side({ title, tone, selected, other, forms, onPick, onForm }) {
  return (
    <Panel title={title} meta={`${selected.length} sélectionné${selected.length > 1 ? 's' : ''}`} className={`side side--${tone}`}>
      <div className="seg seg--chips">
        {characters.map((c) => {
          const on = selected.includes(c.id)
          return (
            <button
              key={c.id}
              className={on ? 'is-on' : ''}
              aria-pressed={on}
              disabled={other.includes(c.id)}
              onClick={() => onPick(c.id)}
            >
              <Icon name={c.icon} size={16} /> {c.firstName}
            </button>
          )
        })}
      </div>

      {selected.map((id) => {
        const c = characters.find((x) => x.id === id)
        if (!c?.forms.length) return null
        return (
          <label key={id} className="form-pick">
            <span>{c.firstName}</span>
            <select value={forms[id] ?? 'base'} onChange={(e) => onForm(id, e.target.value)}>
              <option value="base">Forme de base</option>
              {c.forms.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
            </select>
          </label>
        )
      })}
    </Panel>
  )
}

function ResultRow({ r }) {
  return (
    <div className="result-row">
      <strong>{r.label}</strong>
      <div className="vs-bar" role="img" aria-label={`${r.aPct}% pour A, ${r.interrupt}% d’interruption, ${r.bPct}% pour B`}>
        <div className="vs-a" style={{ width: `${r.aPct}%` }} />
        <div className="vs-i" style={{ width: `${r.interrupt}%` }} />
        <div className="vs-b" style={{ width: `${r.bPct}%` }} />
      </div>
      <div className="result-pcts">
        <span>{r.outcomeA} : <strong>{r.aPct}%</strong></span>
        {r.interrupt > 0 && <span className="muted">Interruption : {r.interrupt}%</span>}
        <span><strong>{r.bPct}%</strong> : {r.outcomeB}</span>
      </div>
    </div>
  )
}

function formatFormat(a, b) {
  if (a === 1 && b === 1) return 'Duel 1 contre 1'
  if (a === 1) return `1 contre ${b}`
  if (b === 1) return `${a} contre 1`
  return `${a} contre ${b}`
}
