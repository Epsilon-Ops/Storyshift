import { useState } from 'react'
import { characters } from '../data/characters.js'
import { tierLabel } from '../utils/tiers.js'
import Icon from '../components/Icon.jsx'
import StatsPanel from '../components/StatsPanel.jsx'
import PersonalityPanel from '../components/PersonalityPanel.jsx'
import AbilitiesSection from '../components/AbilitiesSection.jsx'
import RelationsPanel from '../components/RelationsPanel.jsx'
import ArcsTimeline from '../components/ArcsTimeline.jsx'
import AbilityPage from './AbilityPage.jsx'

export default function CharactersPage() {
  const [selectedId, setSelectedId] = useState(null)
  const selected = characters.find((c) => c.id === selectedId)

  if (selected) {
    return <CharacterDetail key={selected.id} character={selected} onBack={() => setSelectedId(null)} />
  }

  return (
    <section>
      <h1 className="page-title">Personnages</h1>
      <p className="page-subtitle">{characters.length} fiches disponibles</p>
      <div className="card-grid">
        {characters.map((c) => (
          <button key={c.id} className="card" onClick={() => setSelectedId(c.id)}>
            <Icon name={c.icon} size={48} />
            <h3>{c.firstName} {c.lastName}</h3>
            <span className="muted">{c.alias}</span>
            <span className="badge">{c.tier} · {tierLabel(c.tier)}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

function CharacterDetail({ character: c, onBack }) {
  const [abilityId, setAbilityId] = useState(null)

  if (abilityId) {
    return <AbilityPage character={c} abilityId={abilityId} onBack={() => setAbilityId(null)} />
  }

  return (
    <section>
      <button className="back-btn" onClick={onBack}>← Retour aux personnages</button>

      <div className="detail-header">
        <div className="detail-avatar"><Icon name={c.icon} size={56} /></div>
        <div>
          <h1 className="page-title">{c.firstName} {c.lastName}</h1>
          <p className="muted">« {c.alias} »</p>
          <span className="badge">Tier {c.tier} · {tierLabel(c.tier)}</span>
        </div>
      </div>

      <div className="two-cols">
        <div className="panel">
          <h2>Fiche</h2>
          <table className="info-table">
            <tbody>
              <InfoRow label="Prénom" value={c.firstName} />
              <InfoRow label="Nom" value={c.lastName} />
              <InfoRow label="Alias" value={c.alias} />
              <InfoRow label="Âge" value={c.age} />
              <InfoRow label="Espèce" value={c.species} />
              <InfoRow label="Genre" value={c.gender} />
            </tbody>
          </table>
        </div>

        <div className="panel">
          <h2>Statistiques</h2>
          <StatsPanel stats={c.stats} />
        </div>
      </div>

      <div className="panel">
        <h2>Personnalité</h2>
        <PersonalityPanel personality={c.personality} />
      </div>

      <div className="panel">
        <h2>Capacités</h2>
        <AbilitiesSection character={c} onOpen={setAbilityId} />
      </div>

      <div className="panel">
        <h2>Histoire</h2>
        <p style={{ lineHeight: 1.7 }}>{c.history}</p>
      </div>

      <div className="panel">
        <h2>Toile de relations</h2>
        <RelationsPanel character={c} />
      </div>

      <div className="panel">
        <h2>Parcours</h2>
        <ArcsTimeline arcs={c.arcs} />
      </div>
    </section>
  )
}

function InfoRow({ label, value }) {
  return (
    <tr>
      <td>{label}</td>
      <td>{value}</td>
    </tr>
  )
}
