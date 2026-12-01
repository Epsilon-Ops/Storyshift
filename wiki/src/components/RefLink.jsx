import { buildHash } from '../app/router.js'
import { getEntry } from '../utils/codex.js'
import { KINDS } from '../data/mastery.js'

// Lien vers une entrée du codex. Si l’entrée n’existe pas encore, le texte reste affiché sans lien.
export default function RefLink({ kind, id, note }) {
  const entry = getEntry(kind, id)
  const kindLabel = KINDS[kind]?.label ?? kind
  if (!entry) {
    return <span className="reflink is-missing" title="Entrée pas encore renseignée">{id} <small>({kindLabel}, non renseigné)</small></span>
  }
  return (
    <a className="reflink" href={buildHash({ section: 'capacites', id: kind, form: id })} title={note ?? entry.summary}>
      <span className="reflink__kind">{kindLabel}</span>
      {entry.name}
    </a>
  )
}

// Liste de liens (ex. « Voir aussi »).
export function RefList({ refs = [] }) {
  if (!refs.length) return null
  return (
    <div className="reflist">
      {refs.map((r, i) => <RefLink key={`${r.kind}-${r.id}-${i}`} kind={r.kind} id={r.id} note={r.note} />)}
    </div>
  )
}
