import { useMemo, useState } from 'react'
import { FIELD_GROUPS } from '../characters/fields.js'
import FieldGroup from '../components/FieldsPanel.jsx'
import Panel from '../layout/Panel.jsx'

// Dossier complet : chaque section du document est un groupe repliable, avec recherche.
export default function CharacterDossier({ character: c }) {
  const [query, setQuery] = useState('')
  const total = useMemo(() => FIELD_GROUPS.reduce((n, g) => n + g.fields.length, 0), [])

  return (
    <div className="stack">
      <Panel title="Histoire">
        <p className="prose">{c.history !== '???' ? c.history : 'Non renseignée.'}</p>
      </Panel>

      <Panel title="Dossier" meta={`${FIELD_GROUPS.length} sections · ${total} champs`}>
        <input
          className="field-search"
          type="search"
          placeholder="Rechercher un champ…"
          aria-label="Rechercher un champ"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="field-groups">
          {FIELD_GROUPS.map((group) => (
            <FieldGroup key={group.id} group={group} source={c} query={query} />
          ))}
        </div>
      </Panel>
    </div>
  )
}
