import { useMemo, useState } from 'react'
import RefLink from './RefLink.jsx'

// Arbre de décision dessiné : chaque nœud est une décision (branches), une action (capacités) ou une issue.
// Les branches sont tracées avec leur condition. Cliquer sur un nœud affiche son détail.
const W = 200 // largeur d’un nœud
const H = 74 // hauteur d’un nœud
const GAP_X = 30
const GAP_Y = 120

// Construit l’arbre positionné à partir de tree : { start, nodes }. Un nœud déjà présent sur le chemin
// (boucle) est affiché comme une référence (↺) pour éviter une récursion infinie.
function buildModel(tree) {
  const byId = Object.fromEntries(tree.nodes.map((n) => [n.id, n]))
  const items = []
  let leaf = 0

  function place(id, depth, label, stack) {
    const node = byId[id]
    const cycle = stack.includes(id)
    const kids = !node || cycle ? [] : (node.branches ?? []).filter((b) => byId[b.next])
    const item = { id, depth, label, node, cycle, x: 0, y: depth * GAP_Y, children: [] }
    items.push(item)

    if (!node || cycle || kids.length === 0) {
      item.x = leaf * (W + GAP_X)
      leaf += 1
      return item
    }
    item.children = kids.map((b) => place(b.next, depth + 1, b.if, [...stack, id]))
    item.x = item.children.reduce((s, c) => s + c.x, 0) / item.children.length
    return item
  }

  const root = place(tree.start, 0, null, [])
  const width = Math.max(W, ...items.map((i) => i.x + W)) + 20
  const height = Math.max(...items.map((i) => i.y)) + H + 20
  const edges = []
  items.forEach((i) => i.children.forEach((c) => edges.push({ from: i, to: c, label: c.label })))
  const index = {}
  items.forEach((i) => { if (!index[i.id]) index[i.id] = i })
  return { root, items, edges, width, height, index }
}

const shorten = (text = '', n = 44) => (text.length > n ? `${text.slice(0, n - 1)}…` : text)

// Coupe un texte en au plus deux lignes de n caractères (la seconde se termine par … si besoin).
function wrap(text = '', n = 30) {
  const words = text.split(' ')
  const lines = ['']
  for (const w of words) {
    const cur = lines[lines.length - 1]
    if ((cur + ' ' + w).trim().length <= n) lines[lines.length - 1] = (cur + ' ' + w).trim()
    else if (lines.length < 2) lines.push(w)
    else { lines[1] = shorten(lines[1] + ' ' + w, n); break }
  }
  return lines.map((l) => shorten(l, n))
}

export default function DecisionGraph({ tree }) {
  const model = useMemo(() => buildModel(tree), [tree])
  const [selectedId, setSelectedId] = useState(tree.start)
  const selected = model.index[selectedId] ?? model.root

  return (
    <div className="dgraph">
      <div className="dgraph__canvas">
        <svg viewBox={`0 0 ${model.width} ${model.height}`} role="img" aria-label="Arbre de décision">
          <g transform="translate(10,10)">
            {model.edges.map((e, i) => {
              const x1 = e.from.x + W / 2
              const y1 = e.from.y + H
              const x2 = e.to.x + W / 2
              const y2 = e.to.y
              const my = (y1 + y2) / 2
              return (
                <g key={i} className="dg-edge">
                  <path d={`M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`} />
                  {e.label && (
                    <g className="dg-label" transform={`translate(${x2},${y2 - 16})`}>
                      <rect x={-(Math.min(30, e.label.length) * 3.4 + 10)} y="-11" width={Math.min(30, e.label.length) * 6.8 + 20} height="22" rx="6" />
                      <text textAnchor="middle" dy="4">{shorten(e.label, 30)}</text>
                    </g>
                  )}
                </g>
              )
            })}

            {model.items.map((n, i) => {
              const isLeaf = !n.node?.branches?.length
              const kind = n.cycle ? 'cycle' : !n.node ? 'missing' : isLeaf ? 'leaf' : 'decision'
              const isSel = n.id === selected.id
              return (
                <g
                  key={i}
                  className={`dg-node dg-${kind} ${isSel ? 'is-selected' : ''}`}
                  transform={`translate(${n.x},${n.y})`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSel}
                  onClick={() => setSelectedId(n.id)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedId(n.id) } }}
                >
                  <rect width={W} height={H} rx="12" />
                  <text x="12" y="20" className="dg-kind">
                    {n.cycle ? '↺ Retour' : kind === 'decision' ? 'Décision' : kind === 'leaf' ? 'Issue' : kind === 'missing' ? 'Non renseigné' : 'Action'}
                  </text>
                  {wrap(n.cycle ? n.id : n.node?.text ?? n.id, 30).map((line, li) => (
                    <text key={li} x="12" y={44 + li * 15} className="dg-text">{line}</text>
                  ))}
                </g>
              )
            })}
          </g>
        </svg>
      </div>

      <aside className="dgraph__detail" aria-live="polite">
        <span className="eyebrow">{selected.cycle ? 'Retour vers un nœud déjà vu' : selected.node?.branches?.length ? 'Décision' : 'Issue'}</span>
        <p className="prose">{selected.node?.text ?? `Nœud « ${selected.id} » non renseigné.`}</p>

        {selected.label && <p className="muted small">Atteint avec la condition : <em>{selected.label}</em></p>}

        {selected.node?.abilities?.length > 0 && (
          <>
            <span className="eyebrow">Actions</span>
            <div className="reflist">
              {selected.node.abilities.map((id) => <RefLink key={id} kind="capacite" id={id} />)}
            </div>
          </>
        )}

        {selected.node?.outcome && (
          <p className="dgraph__outcome"><strong>Issue :</strong> {selected.node.outcome}</p>
        )}

        {selected.node?.branches?.length > 0 && (
          <>
            <span className="eyebrow">Branches</span>
            <ul className="plain-list">
              {selected.node.branches.map((b) => (
                <li key={b.next}>
                  <button className="link-btn" onClick={() => setSelectedId(b.next)}>{b.if}</button>
                </li>
              ))}
            </ul>
          </>
        )}
      </aside>
    </div>
  )
}
