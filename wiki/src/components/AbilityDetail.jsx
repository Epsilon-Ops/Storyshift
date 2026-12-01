import { getAbility } from '../data/abilities.js'
import { characters } from '../characters/index.js'
import Icon from './Icon.jsx'
import { MasteryPips } from './Mastery.jsx'
import { RefList } from './RefLink.jsx'

// Détail d’une capacité pour un personnage ou une forme donné : maîtrise, mécanique, combos, liens.
export default function AbilityDetail({ ability: a, character: c, onClose }) {
  const info = getAbility(a.id)

  return (
    <div className="ability-detail" role="region" aria-label={info.name}>
      <header className="ability-detail__head">
        <Icon name={info.icon} size={44} />
        <div>
          <h3>{info.name}</h3>
          <p className="muted">{info.summary}</p>
        </div>
        <button className="back" onClick={onClose}>Fermer ✕</button>
      </header>

      <MasteryPips value={a.mastery ?? 0} />

      <div className="grid-2">
        <div>
          <table className="info-table">
            <tbody>
              <tr><td>Portée</td><td>{a.range}</td></tr>
              <tr><td>Puissance</td><td>{a.power}</td></tr>
            </tbody>
          </table>
          <p className="prose">{a.details}</p>
        </div>
        <div className="grid-2 grid-2--tight">
          <div>
            <span className="eyebrow">Avantages</span>
            <ul className="plain-list">{a.advantages.map((t, i) => <li key={`${i}-${t}`}>{t}</li>)}</ul>
          </div>
          <div>
            <span className="eyebrow">Défauts</span>
            <ul className="plain-list">{a.drawbacks.map((t, i) => <li key={`${i}-${t}`}>{t}</li>)}</ul>
          </div>
        </div>
      </div>

      <span className="eyebrow">Combos</span>
      {a.combos.length === 0 ? (
        <p className="muted small">Aucun combo connu.</p>
      ) : (
        <ul className="plain-list">
          {a.combos.map((cb, i) => {
            const other = characters.find((x) => x.id === cb.with)
            const who = cb.with ? (other ? `Avec ${other.firstName}` : cb.with) : 'Seul'
            return <li key={i}><strong>{who} :</strong> {cb.text}</li>
          })}
        </ul>
      )}

      {a.links?.length > 0 && (
        <>
          <span className="eyebrow">Voir aussi</span>
          <RefList refs={a.links} />
        </>
      )}
      <p className="muted small">Informations propres à {c.firstName} {c.lastName}.</p>
    </div>
  )
}
