// Paliers de maîtrise (document « Ability Mastery Stages »). Valeur 0 = Unknown, 14 = Transcendent.
// Les paliers peuvent être personnalisés par univers ; la maîtrise est distincte de la puissance brute.
export const MASTERY_STAGES = [
  'Unknown', 'Discovered', 'Awakened', 'Untrained', 'Beginner', 'Novice', 'Intermediate', 'Competent',
  'Advanced', 'Expert', 'Highly Skilled', 'Master', 'Grandmaster', 'Perfected', 'Transcendent',
]

// Familles de paliers, pour la couleur et le rang affiché.
export const MASTERY_TIERS = [
  { key: 'eveil', label: 'Éveil', from: 0, to: 2 },
  { key: 'apprentissage', label: 'Apprentissage', from: 3, to: 8 },
  { key: 'maitrise', label: 'Maîtrise', from: 9, to: 11 },
  { key: 'legende', label: 'Légende', from: 12, to: 14 },
]

export function masteryTier(value = 0) {
  const v = Math.max(0, Math.min(14, Math.round(value)))
  return MASTERY_TIERS.find((t) => v >= t.from && v <= t.to)
}

// Notes de compétence (document « Skill Ratings »), de 0 à 100.
export const SKILL_RATINGS = [
  { key: 'theoretical', label: 'Connaissance théorique' },
  { key: 'practical', label: 'Application pratique' },
  { key: 'precision', label: 'Précision' },
  { key: 'consistency', label: 'Régularité' },
  { key: 'executionSpeed', label: 'Vitesse d’exécution' },
  { key: 'efficiency', label: 'Efficacité' },
  { key: 'adaptability', label: 'Adaptabilité' },
  { key: 'creativity', label: 'Créativité' },
  { key: 'improvisation', label: 'Improvisation' },
  { key: 'experience', label: 'Expérience' },
]

// Caractéristiques de combat d’un mouvement, de 0 à 100 (document « Move Combat Properties »).
export const MOVE_PROPERTIES = [
  { key: 'power', label: 'Puissance' },
  { key: 'speed', label: 'Vitesse' },
  { key: 'range', label: 'Portée' },
  { key: 'precision', label: 'Précision' },
  { key: 'mobility', label: 'Mobilité' },
  { key: 'versatility', label: 'Polyvalence' },
  { key: 'reliability', label: 'Fiabilité' },
]

// Catégories d’entrées du codex.
export const KINDS = {
  capacite: { label: 'Capacité', plural: 'Capacités', icon: 'bolt' },
  mouvement: { label: 'Mouvement', plural: 'Mouvements', icon: 'sword' },
  passif: { label: 'Passif', plural: 'Passifs', icon: 'shield' },
  competence: { label: 'Compétence', plural: 'Compétences', icon: 'flask' },
}
