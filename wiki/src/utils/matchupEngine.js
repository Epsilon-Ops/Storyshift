import { tierIndex } from './tiers.js'
import { statScore, hasStat } from './stats.js'

/**
 * Moteur de simulation de matchups.
 * Chaque scénario définit un profil d’attaque et de défense : pondérations sur les stats
 * (converties en score 0-100 par statScore) et sur la personnalité (0-100).
 * Les camps sont des listes : 1v1, 1vN, Nv1 et NvN passent par le même calcul.
 * Les clés de stats sont celles de data/stats.js ; les clés de personnalité celles de data/personality.js.
 */

const COMBAT = {
  stats: { striking_strength: 0.25, combat_speed: 0.2, durability: 0.2, attack_potency: 0.25, general_intelligence: 0.1 },
  personality: { bravery: 0.05 },
}

export const SCENARIOS = [
  {
    id: 'combat',
    label: 'Combat à mort',
    interruptible: true,
    attack: COMBAT,
    defense: COMBAT,
    outcomes: ['Victoire de {A}', 'Victoire de {B}'],
  },
  {
    id: 'pvp',
    label: 'PvP (combat sans intention de tuer)',
    interruptible: true,
    attack: { stats: { combat_speed: 0.2, general_intelligence: 0.25, endurance: 0.25, attack_potency: 0.15, striking_strength: 0.15 }, personality: { cunning: 0.1 } },
    defense: { stats: { combat_speed: 0.2, general_intelligence: 0.25, endurance: 0.25, attack_potency: 0.15, striking_strength: 0.15 }, personality: { cunning: 0.1 } },
    outcomes: ['Victoire de {A} aux points', 'Victoire de {B} aux points'],
  },
  {
    id: 'escape',
    label: "Fuite face à l’autre",
    interruptible: false,
    attack: { stats: { movement_speed: 0.5, general_intelligence: 0.3, endurance: 0.2 }, personality: { cunning: 0.1 } },
    defense: { stats: { movement_speed: 0.4, general_intelligence: 0.2, endurance: 0.2, attack_potency: 0.2 } },
    outcomes: ['{A} parvient à fuir', '{B} rattrape {A}'],
  },
  {
    id: 'incapacitation',
    label: "Incapacitation de l’autre",
    interruptible: false,
    attack: { stats: { attack_potency: 0.35, striking_strength: 0.25, combat_speed: 0.2, endurance: 0.2 } },
    defense: { stats: { durability: 0.4, endurance: 0.3, attack_potency: 0.3 } },
    outcomes: ['{A} met {B} hors de combat', '{B} tient et résiste'],
  },
  {
    id: 'conviction',
    label: "Conviction de l’autre",
    interruptible: false,
    attack: { stats: { general_intelligence: 0.4 }, personality: { empathy: 0.3, cunning: 0.3 } },
    defense: { stats: { general_intelligence: 0.3 }, personality: { bravery: 0.4, cunning: 0.3 } },
    outcomes: ['{A} convainc {B}', '{B} reste sur ses positions'],
  },
]

const SIGMOID_SCALE = 25 // sensibilité : plus il est grand, plus les écarts pèsent peu
const TIER_STEP = 5      // points de valeur accordés par palier d’écart

const sigmoid = (x) => 1 / (1 + Math.exp(-x))

const num = (x, fallback) => (typeof x === 'number' && Number.isFinite(x) ? x : fallback)

const profileValue = (c, profile) => {
  let v = 0
  for (const [k, w] of Object.entries(profile.stats ?? {})) v += statScore(k, num(c.stats?.[k], 0)) * w
  for (const [k, w] of Object.entries(profile.personality ?? {})) v += num(c.personality?.[k], 50) * w
  return v
}

// Le meilleur combattant compte pleinement, les autres apportent un appoint (coordination imparfaite).
const teamValue = (team, profile) => {
  const vals = team.map((c) => profileValue(c, profile)).sort((a, b) => b - a)
  return vals[0] + 0.35 * vals.slice(1).reduce((s, v) => s + v, 0)
}

const maxTier = (team) => Math.max(...team.map((c) => tierIndex(c.tier)))
const names = (team) => team.map((c) => c.firstName).join(' & ')
const fill = (text, a, b) => text.replaceAll('{A}', names(a)).replaceAll('{B}', names(b))

// Vérifie que toutes les clés de stats d’un profil existent (utile en développement).
export function checkProfiles() {
  const bad = []
  for (const s of SCENARIOS) for (const side of [s.attack, s.defense]) {
    for (const k of Object.keys(side.stats ?? {})) if (!hasStat(k)) bad.push(`${s.id}: ${k}`)
  }
  return bad
}

/**
 * Pour chaque scénario : pourcentages de réussite de A, de B et d’interruption (aPct + bPct + interrupt = 100).
 */
export function simulate(sideA, sideB) {
  if (!sideA.length || !sideB.length) return []
  const tierBonus = (maxTier(sideA) - maxTier(sideB)) * TIER_STEP

  return SCENARIOS.map((s) => {
    const diff = teamValue(sideA, s.attack) - teamValue(sideB, s.defense) + tierBonus
    const p = sigmoid(diff / SIGMOID_SCALE)
    // Plus l’issue est serrée, plus une interruption (abandon, intervention) est probable.
    const interrupt = s.interruptible ? Math.round(6 * (1 - Math.abs(2 * p - 1))) : 0
    const aPct = Math.round(p * (100 - interrupt))

    return {
      id: s.id,
      label: s.label,
      aPct,
      bPct: 100 - aPct - interrupt,
      interrupt,
      outcomeA: fill(s.outcomes[0], sideA, sideB),
      outcomeB: fill(s.outcomes[1], sideA, sideB),
    }
  })
}
