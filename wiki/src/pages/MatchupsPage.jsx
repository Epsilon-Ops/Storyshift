import { useState } from 'react'
import { characters } from '../data/characters.js'
import { simulate } from '../utils/matchupEngine.js'
import { tierLabel } from '../utils/tiers.js'
import Icon from '../components/Icon.jsx'

export default function MatchupsPage() {
  const [sideA, setSideA] = useState(['aria'])
  const [sideB, setSideB] = useState(['serov'])

  const teamA = characters.filter((c) => sideA.includes(c.id))
  const teamB = characters.filter((c) => sideB.includes(c.id))
  const results = simulate(teamA, teamB)

  // Un personnage ne peut pas être dans les deux camps à la fois.
  const toggle = (id, setMine, theirs) => {
    if (theirs.includes(id)) return
    setMine((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  return (
    <section>
      <h1 className="page-title">Matchups</h1>
      <p className="page-subtitle">
        Choisissez deux camps : duel, équipe contre équipe ou guerre. Les pourcentages se recalculent en direct.
      </p>

      <div className="two-cols">
        <Side
          title="Camp A"
          color="var(--accent)"
          selected={sideA}
          other={sideB}
          onPick={(id) => toggle(id, setSideA, sideB)}
        />
        <Side
          title="Camp B"
          color="var(--hostile)"
          selected={sideB}
          other={sideA}
          onPick={(id) => toggle(id, setSideB, sideA)}
        />
      </div>

      {teamA.length && teamB.length ? (
        <div className="panel">
          <h2>{formatFormat(teamA.length, teamB.length)}</h2>
          <p className="muted">
            {teamA.map((c) => `${c.firstName} (${tierLabel(c.tier)})`).join(' & ')}
            {' '}contre{' '}
            {teamB.map((c) => `${c.firstName} (${tierLabel(c.tier)})`).join(' & ')}
          </p>

          {results.map((r) => (
            <ResultRow key={r.id} r={r} />
          ))}
        </div>
      ) : (
        <p className="muted" style={{ marginTop: 24 }}>
          Sélectionnez au moins un personnage dans chaque camp.
        </p>
      )}
    </section>
  )
}

function Side({ title, color, selected, other, onPick }) {
  return (
    <div className="panel" style={{ marginTop: 0 }}>
      <h2 style={{ color }}>
        {title} <span className="muted" style={{ fontSize: '.9rem' }}>({selected.length})</span>
      </h2>
      <div className="tags">
        {characters.map((c) => (
          <button
            key={c.id}
            className={`chip ${selected.includes(c.id) ? 'selected' : ''}`}
            disabled={other.includes(c.id)}
            onClick={() => onPick(c.id)}
          >
            <Icon name={c.icon} size={16} /> {c.firstName}
          </button>
        ))}
      </div>
    </div>
  )
}

function ResultRow({ r }) {
  return (
    <div className="result-row">
      <strong>{r.label}</strong>
      <div className="vs-bar">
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
