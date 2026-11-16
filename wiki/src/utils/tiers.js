// Paliers de puissance, du plus faible au plus fort. L'index sert de rang de comparaison.
export const TIERS = [
  { id: '10-C', label: 'Humain ordinaire' },
  { id: '9-C', label: 'Surhumain' },
  { id: '8-B', label: 'Bâtiment' },
  { id: '7-B', label: 'Ville' },
  { id: '6-B', label: 'Pays' },
  { id: '5-C', label: 'Planète' },
  { id: '4-B', label: 'Système solaire' },
  { id: '3-C', label: 'Galaxie' },
  { id: '2-C', label: 'Univers' },
  { id: '1-C', label: 'Multivers' },
]

export const tierIndex = (id) => Math.max(0, TIERS.findIndex((t) => t.id === id))
export const tierLabel = (id) => TIERS.find((t) => t.id === id)?.label ?? 'Inconnu'
