import { useMemo, useState } from 'react'
import { getAbility } from '../data/abilities.js'
import Icon from './Icon.jsx'

// Arbre de décisions en combat, parcouru pas à pas.
// tree : { start, nodes }. Un nœud peut contenir un texte, des capacités ordonnées (abilities : ids),
// des branches (« Si … ») et, pour une feuille, une issue (outcome). Un nœud peut combiner texte et capacités.
// abilities (prop) : capacités du personnage ; seules celles-ci ouvrent leur fiche au clic.
export default function DecisionTree({ tree, abilities = [], onOpenAbility }) {
  const nodes = useMemo(() => Object.fromEntries(tree.nodes.map((n) => [n.id, n])), [tree])
  const owned = useMemo(() => new Set(abilities.map((a) => a.id)), [abilities])
  // Chemin suivi : chaque étape garde le nœud atteint et la condition qui y a mené.
  const [path, setPath] = useState([{ node: tree.start, label: null }])

  const current = nodes[path[path.length - 1].node]
  const isLeaf = !current.branches?.length

  const choose = (branch) => setPath((p) => [...p, { node: branch.next, label: branch.if }])
  const back = () => setPath((p) => (p.length > 1 ? p.slice(0, -1) : p))
  const restart = () => setPath([{ node: tree.start, label: null }])

  const flow = current.abilities?.length ? (
    <AbilityFlow ids={current.abilities} owned={owned} onOpen={onOpenAbility} />
  ) : null

  return (
    <div className="decision">
      <ol className="decision-path">
        {path.map((step, i) => (
          <li key={i} className={i === path.length - 1 ? 'current' : ''}>
            {step.label ? step.label : 'Début'}
          </li>
        ))}
      </ol>

      <div className={`decision-node ${isLeaf ? 'leaf' : ''}`}>
        {current.text && <p>{current.text}</p>}
        {!isLeaf && flow && <div className="decision-usage"><span className="muted small">Capacités à utiliser</span>{flow}</div>}
        {isLeaf && (
          <div className="decision-outcome">
            <span className="badge">Issue</span>
            {flow && <div className="decision-usage"><span className="muted small">Séquence</span>{flow}</div>}
            <strong>{current.outcome}</strong>
          </div>
        )}
      </div>

      {!isLeaf && (
        <div className="decision-branches">
          {current.branches.map((b, i) => (
            <button key={`${i}-${b.next}`} className="decision-branch" onClick={() => choose(b)}>
              <span aria-hidden="true">↳</span> {b.if}
            </button>
          ))}
        </div>
      )}

      <div className="decision-actions">
        <button className="back-btn" onClick={back} disabled={path.length === 1}>← Étape précédente</button>
        <button className="back-btn" onClick={restart} disabled={path.length === 1}>Recommencer</button>
      </div>
    </div>
  )
}

// Capacités enchaînées dans l’ordre d’utilisation, reliées par des flèches.
function AbilityFlow({ ids, owned, onOpen }) {
  return (
    <ol className="ability-flow" aria-label="Ordre d’utilisation des capacités">
      {ids.map((id, i) => {
        const info = getAbility(id)
        const canOpen = owned.has(id) && onOpen
        return (
          <li key={`${id}-${i}`} className="ability-step">
            <button
              className="ability-chip"
              onClick={() => canOpen && onOpen(id)}
              disabled={!canOpen}
              title={info.summary}
            >
              <span className="ability-order">{i + 1}</span>
              <Icon name={info.icon} size={18} />
              <span>{info.name}</span>
            </button>
            {i < ids.length - 1 && <span className="ability-arrow" aria-hidden="true" />}
          </li>
        )
      })}
    </ol>
  )
}
