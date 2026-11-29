import AbilitiesSection from '../components/AbilitiesSection.jsx'
import AbilityDetail from '../components/AbilityDetail.jsx'
import DecisionTree from '../components/DecisionTree.jsx'
import Panel from '../layout/Panel.jsx'

// Capacités et arbre de décision en combat, propres à la forme affichée.
// La capacité ouverte est portée par l’URL (?capacite=) pour pouvoir être partagée.
export default function CharacterAbilities({ character: c, form, route, go }) {
  const abilities = form.abilities
  const open = abilities.find((a) => a.id === route.ability) ?? null

  const openAbility = (id) => go({ section: 'personnages', id: c.id, form: form.id, tab: 'capacites', ability: id })

  return (
    <div className="stack">
      <Panel title="Capacités" meta={form.isBase ? 'Forme de base' : form.name}>
        {abilities.length === 0 ? (
          <p className="empty">Aucune capacité définie pour cette forme.</p>
        ) : (
          <AbilitiesSection
            abilities={abilities}
            selectedId={open?.id ?? null}
            onSelect={(id) => openAbility(id === open?.id ? null : id)}
          />
        )}
        {open && <AbilityDetail ability={open} character={c} onClose={() => openAbility(null)} />}
      </Panel>

      {form.combatTree && (
        <Panel title="Arbre de décision en combat" meta={form.isBase ? 'Forme de base' : form.name}>
          <DecisionTree
            key={form.id}
            tree={form.combatTree}
            abilities={abilities}
            onOpenAbility={openAbility}
          />
        </Panel>
      )}
    </div>
  )
}
