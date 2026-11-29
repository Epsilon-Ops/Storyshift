import StatsPanel from '../components/StatsPanel.jsx'
import Panel from '../layout/Panel.jsx'

// Statistiques propres à la forme affichée.
export default function CharacterStats({ form }) {
  return (
    <Panel
      title="Statistiques"
      meta={form.isBase ? 'Base Form' : form.name}
    >
      <p className="muted small">
        {form.isBase
          ? 'Statistiques de la Base Form.'
          : `Statistiques propres à ${form.name}. Elles remplacent celles de la Base Form.`}
      </p>
      <StatsPanel stats={form.stats} />
    </Panel>
  )
}
