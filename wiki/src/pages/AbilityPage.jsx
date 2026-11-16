import { getAbility } from '../data/abilities.js'
import { characters } from '../data/characters.js'
import Icon from '../components/Icon.jsx'

// Page dédiée à une capacité. Les informations (portée, défauts, combos...) appartiennent
// au personnage : une même capacité peut être utilisée très différemment d’une personne à l’autre.
export default function AbilityPage({ character: c, abilityId, onBack }) {
  const info = getAbility(abilityId)
  const a = c.abilities.find((x) => x.id === abilityId)

  return (
    <section>
      <button className="back-btn" onClick={onBack}>← Retour à {c.firstName}</button>

      <div className="detail-header">
        <div className="detail-avatar"><Icon name={info.icon} size={56} /></div>
        <div>
          <h1 className="page-title">{info.name}</h1>
          <p className="muted">{info.summary}</p>
          <div className="tags">
            {a.tags.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
      </div>

      <p className="muted small" style={{ marginTop: 16 }}>
        Informations propres à {c.firstName} {c.lastName}.
      </p>

      <div className="two-cols">
        <div className="panel">
          <h2>Portée et puissance</h2>
          <table className="info-table">
            <tbody>
              <Row label="Portée" value={a.range} />
              <Row label="Puissance" value={a.power} />
            </tbody>
          </table>
        </div>
        <div className="panel">
          <h2>Détails</h2>
          <p style={{ lineHeight: 1.7 }}>{a.details}</p>
        </div>
      </div>

      <div className="two-cols">
        <div className="panel">
          <h2>Avantages</h2>
          <ul className="plain-list">
            {a.advantages.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <div className="panel">
          <h2>Défauts</h2>
          <ul className="plain-list">
            {a.drawbacks.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>

      <div className="panel">
        <h2>Combos</h2>
        {a.combos.length === 0 ? (
          <p className="muted">Aucun combo connu.</p>
        ) : (
          <ul className="plain-list">
            {a.combos.map((cb, i) => {
              const other = characters.find((x) => x.id === cb.with)
              const who = cb.with ? (other ? `Avec ${other.firstName}` : cb.with) : 'Seul'
              return (
                <li key={i}>
                  <strong>{who} :</strong> {cb.text}
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}

function Row({ label, value }) {
  return (
    <tr>
      <td>{label}</td>
      <td>{value}</td>
    </tr>
  )
}
