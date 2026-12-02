// Moteur de matchups.
// Chaque combattant reçoit un score sur une série de facteurs (0-100) : force, vitesse, endurance,
// intelligence, expérience, mental, aptitude sociale, capacités, relation avec l’adversaire, environnement,
// motivation, soutien. Chaque type de match pondère ces facteurs différemment. Les conditions
// (santé, météo, lieu...) modifient les facteurs. Si les données sont trop lacunaires, le moteur
// ne donne aucun pourcentage et explique ce qui manque.
import { statScore } from './stats.js'
import { resolveForm } from './forms.js'
import { locations } from '../data/locations.js'
import { getAbility } from '../data/abilities.js'
import { storiesWith } from '../data/events.js'

// ---------- Types de match ----------
// focus : importance de chaque facteur (0 = ignoré). stats / personality : clés utilisées pour les facteurs.
export const MATCH_TYPES = [
  { id: 'combat_mort', label: 'Combat à mort', lethal: true, tags: ['combat', 'vengeance'],
    focus: { force: 1, vitesse: 0.6, endurance: 0.7, intelligence: 0.3, experience: 0.4, mental: 0.4, capacites: 0.8, relation: 0.3, motivation: 0.3, environment: 0.2 } },
  { id: 'pvp', label: 'PvP / Sparring', lethal: false, tags: ['combat', 'duel'],
    focus: { force: 0.5, vitesse: 0.8, endurance: 0.6, intelligence: 0.6, experience: 0.5, mental: 0.4, capacites: 0.6, relation: 0.4, motivation: 0.2, environment: 0.2 } },
  { id: 'fuite', label: 'Fuite face à l’autre', lethal: false, tags: ['fuite', 'survie'],
    focus: { vitesse: 1, intelligence: 0.6, endurance: 0.5, environment: 0.8, mental: 0.3, experience: 0.3, capacites: 0.3 } },
  { id: 'incapacitation', label: 'Incapacitation', lethal: true, tags: ['combat', 'vengeance'],
    focus: { force: 0.9, endurance: 0.8, vitesse: 0.5, intelligence: 0.3, mental: 0.4, capacites: 0.7, experience: 0.3 } },
  { id: 'conviction', label: 'Conviction de l’adversaire', lethal: false, tags: ['debat', 'conviction'],
    focus: { social: 1, intelligence: 0.8, mental: 0.6, experience: 0.4, relation: 0.8, motivation: 0.6 } },
  { id: 'survie', label: 'Chances de survie', lethal: true, tags: ['survie', 'fuite'],
    focus: { endurance: 1, mental: 0.6, environment: 0.7, intelligence: 0.5, experience: 0.5, vitesse: 0.4 } },
  { id: 'capture', label: 'Capture de l’autre', lethal: false, tags: ['capture', 'justice'],
    focus: { force: 0.6, vitesse: 0.7, intelligence: 0.6, endurance: 0.4, relation: 0.3, motivation: 0.4, capacites: 0.5 } },
  { id: 'sauvetage', label: 'Sauvetage de l’adversaire', lethal: false, tags: ['sauvetage', 'protection'],
    focus: { vitesse: 0.7, intelligence: 0.5, environment: 0.6, motivation: 0.8, relation: 0.6, support: 0.4 } },
  { id: 'escorte', label: 'Escorte / Fuite à plusieurs', lethal: false, tags: ['protection', 'fuite'],
    focus: { intelligence: 0.6, endurance: 0.5, motivation: 0.6, environment: 0.6, experience: 0.4, support: 0.6 } },
  { id: 'defense', label: 'Défense de territoire / Invasion', lethal: true, tags: ['protection', 'combat'],
    focus: { force: 0.7, endurance: 0.6, environment: 0.8, experience: 0.6, motivation: 0.6, capacites: 0.6, support: 0.5 } },
  { id: 'course', label: 'Course', lethal: false, tags: ['course', 'duel'],
    focus: { vitesse: 1, endurance: 0.6, environment: 0.6, mental: 0.3 } },
  { id: 'chasse', label: 'Chasse', lethal: true, tags: ['capture', 'justice'],
    focus: { vitesse: 0.7, intelligence: 0.8, environment: 0.8, experience: 0.5, mental: 0.4 } },
  { id: 'investigation', label: 'Investigation', lethal: false, tags: ['investigation', 'justice'],
    focus: { intelligence: 1, experience: 0.8, environment: 0.5, mental: 0.3, social: 0.3 } },
  { id: 'duel_strat', label: 'Duel stratégique', lethal: false, tags: ['duel', 'combat'],
    focus: { intelligence: 1, experience: 0.7, mental: 0.5, capacites: 0.4 } },
  { id: 'duel_sans_armes', label: 'Duel sans armes', lethal: false, tags: ['duel', 'combat'],
    focus: { force: 0.4, vitesse: 0.6, intelligence: 0.5, endurance: 0.6, mental: 0.5, capacites: 0.3 } },
  { id: 'debat', label: 'Débat', lethal: false, tags: ['debat', 'conviction'],
    focus: { social: 1, intelligence: 0.8, mental: 0.5, relation: 0.3, motivation: 0.5 } },
]
export const getMatchType = (id) => MATCH_TYPES.find((t) => t.id === id) ?? MATCH_TYPES[0]

// ---------- Conditions de match (activables une à une) ----------
export const CONDITIONS = [
  { id: 'health', label: 'Santé de départ' },
  { id: 'location', label: 'Lieu' },
  { id: 'time', label: 'Temps limité' },
  { id: 'weather', label: 'Météo' },
  { id: 'mental', label: 'Santé mentale de départ' },
  { id: 'endurance', label: 'Endurance de départ' },
  { id: 'disruptive', label: 'Éléments hors-combat perturbateurs' },
  { id: 'support', label: 'Support disponible' },
  { id: 'superforms', label: 'Super formes' },
  { id: 'restrictions', label: 'Restrictions' },
]

export const WEATHER = {
  clair: { label: 'Clair', mods: {} },
  pluie: { label: 'Pluie', mods: { vitesse: 0.95, environment: 0.95 } },
  tempete: { label: 'Tempête', mods: { vitesse: 0.85, endurance: 0.95, environment: 0.85 } },
  nuit: { label: 'Nuit', mods: { intelligence: 0.95, vitesse: 0.98 } },
  brouillard: { label: 'Brouillard', mods: { intelligence: 0.9, vitesse: 0.9 } },
}

export const RESTRICTIONS = [
  { id: 'no_kill', label: 'Ne pas tuer', lethal: true },
  { id: 'unarmed', label: 'Sans arme' },
  { id: 'stay', label: 'Ne pas quitter la zone' },
  { id: 'no_air', label: 'Pas de capacités aériennes' },
]

export const VICTORY = ['Mettre l’adversaire hors combat', 'Atteindre l’objectif', 'Capturer l’adversaire', 'Fuir sans être rattrapé', 'Survivre jusqu’à la fin', 'Convaincre l’adversaire', 'Protéger la cible', 'Garder son point de vue']
export const DEFEAT = ['Être mis hors combat', 'Échouer l’objectif', 'Être capturé', 'Être rattrapé', 'Être convaincu', 'Être épuisé', 'Perdre la cible', 'Être dépassé dans le débat']
export const DRAW = [
  { label: 'Temps écoulé', bonus: 8, needsTime: true },
  { label: 'Égalité de points', bonus: 4 },
  { label: 'Retraite mutuelle', bonus: 6 },
  { label: 'Interruption extérieure', bonus: 3 },
  { label: 'Objectif partagé', bonus: 5 },
]

// Motivations : mots-clés -> types de match qu’elles servent.
const MOTIVATION_KEYWORDS = [
  { re: /protéger|protect|défendre/i, types: ['sauvetage', 'escorte', 'defense'] },
  { re: /retrouver|find|chercher|search/i, types: ['sauvetage', 'capture', 'chasse', 'escorte'] },
  { re: /justice|vérité|truth/i, types: ['capture', 'chasse', 'investigation', 'debat'] },
  { re: /vengeance|revenge|venger/i, types: ['combat_mort', 'incapacitation', 'pvp', 'duel_strat'] },
  { re: /liberté|freedom|liberty/i, types: ['fuite', 'course', 'survie'] },
  { re: /pouvoir|power|ambition|domin/i, types: ['defense', 'duel_strat', 'combat_mort'] },
  { re: /savoir|knowledge|curiosit/i, types: ['investigation', 'debat'] },
]

// Facteurs : libellés et clés d’affichage.
export const FACTORS = [
  { key: 'force', label: 'Force' },
  { key: 'vitesse', label: 'Vitesse' },
  { key: 'endurance', label: 'Endurance' },
  { key: 'intelligence', label: 'Intelligence' },
  { key: 'experience', label: 'Expérience' },
  { key: 'mental', label: 'Mental' },
  { key: 'social', label: 'Aptitude sociale' },
  { key: 'capacites', label: 'Capacités' },
  { key: 'relation', label: 'Relation' },
  { key: 'environment', label: 'Environnement' },
  { key: 'motivation', label: 'Motivation' },
  { key: 'support', label: 'Soutien' },
]

const STAT_GROUPS = {
  force: ['striking_strength', 'attack_potency'],
  vitesse: ['combat_speed', 'movement_speed', 'reaction_speed'],
  endurance: ['endurance', 'stamina', 'durability'],
  intelligence: ['general_intelligence', 'battle_iq', 'tactical_skill'],
}
const PERSONALITY_GROUPS = {
  mental: ['composure', 'stoicism', 'determination', 'confidence'],
  social: ['persuasiveness', 'charisma', 'empathy', 'diplomacy'],
}
const MOBILITY_BY_TYPE = {
  Océan: ['underwater_mobility'],
  Espace: ['aerial_mobility', 'spatial_mobility'],
}
const DEFAULT_MOBILITY = ['ground_mobility', 'movement_speed']
const SIGMOID_SCALE = 12
const NO_SIDE_WEIGHT = 0.35

// ---------- Utilitaires ----------
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v))
const sigmoid = (x) => 1 / (1 + Math.exp(-x))
const avg = (xs) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : null)

// Moyenne des stats d’un groupe (0-100), ou null si aucune stat renseignée.
function statGroup(stats = {}, keys) {
  const vals = keys.filter((k) => (stats[k] ?? 0) > 0).map((k) => statScore(k, stats[k]))
  return avg(vals)
}
// Moyenne des traits d’un groupe (0-100), 50 par défaut.
function traitGroup(personality = {}, keys) {
  return avg(keys.map((k) => personality[k] ?? 50)) ?? 50
}
// Chemin d’un lieu : lui et ses ancêtres (ids).
function ancestorsOf(id) {
  const ids = []
  let cur = locations.find((l) => l.id === id)
  while (cur && !ids.includes(cur.id)) {
    ids.push(cur.id)
    cur = locations.find((l) => l.id === cur.parent)
  }
  return ids
}

// Relation la plus forte entre un combattant et un autre : 'ally' | 'rival' | 'enemy' | null.
function relationKind(char, otherId) {
  const rel = (char.relationships ?? []).find((r) => r.with === otherId)
  if (!rel) return null
  if (/ami|alli|meilleur/i.test(rel.type ?? '')) return 'ally'
  if (/rival/i.test(rel.type ?? '')) return 'rival'
  if (/ennemi|enem|hostile/i.test(rel.type ?? '')) return 'enemy'
  return null
}

// Ce que la relation fait à la motivation de combattre (valeur 0-100 autour de 50).
function relationValue(kind, type) {
  if (!kind) return 50
  const duel = ['combat_mort', 'pvp', 'duel_strat', 'duel_sans_armes', 'course'].includes(type.id)
  const coop = ['sauvetage', 'escorte', 'defense', 'survie'].includes(type.id)
  if (kind === 'ally') return type.lethal ? 38 : coop ? 70 : 56
  if (kind === 'rival') return duel ? 64 : 55
  if (kind === 'enemy') return type.lethal ? 68 : 58
  return 50
}

function motivationValue(char, objective, type) {
  let v = 50
  if (objective === type.id) v += 15
  else if (getMatchType(objective).tags.some((t) => type.tags.includes(t))) v += 5
  else v -= 5
  const matched = new Set()
  for (const m of char.motivations ?? []) {
    for (const k of MOTIVATION_KEYWORDS) {
      if (k.re.test(m) && k.types.includes(type.id)) matched.add(k.re.source)
    }
  }
  v += Math.min(18, matched.size * 6)
  return clamp(v)
}

// ---------- Profil d’un combattant ----------
// Étape 1 : valeurs brutes. Les facteurs statistiques sont gardés en logarithme (log10 de la valeur),
// car les échelles de stats sont très larges ; ils seront centrés sur les autres combattants à l’étape 2.
function rawProfile(fighter, globals, opponents, teammates) {
  const { char } = fighter
  const type = getMatchType(globals.type)
  const active = globals.active
  const form = resolveForm(char, active.has('superforms') && fighter.superForm ? fighter.formId : 'base') ?? resolveForm(char)
  const stats = form.stats
  const missing = []

  const knownStats = Object.values(STAT_GROUPS).flat().filter((k) => (stats[k] ?? 0) > 0).length
  if (knownStats === 0) missing.push(`Statistiques de ${char.firstName} : non renseignées`)
  const traitsKnown = Object.values(PERSONALITY_GROUPS).flat().filter((k) => char.personality?.[k] !== undefined && char.personality[k] !== 50).length
  if (traitsKnown === 0) missing.push(`Personnalité de ${char.firstName} : traits non renseignés`)

  // Capacités activées et expérience
  const enabledAbilities = form.abilities.filter((a) => fighter.abilities.includes(a.id))
  const mastery = avg(enabledAbilities.map((a) => a.mastery ?? 0))
  const skillExp = avg(char.skills.map((sk) => sk.ratings?.experience).filter((x) => x != null))
  const expParts = [
    storiesWith(char.id).length ? clamp(storiesWith(char.id).length * 25) : null,
    mastery != null ? clamp((mastery / 14) * 100) : null,
    skillExp,
  ].filter((x) => x != null)
  if (!expParts.length) missing.push(`Expérience de ${char.firstName} : ni histoire, ni capacité, ni compétence`)
  if (!form.abilities.length) missing.push(`Capacités de ${char.firstName} : aucune définie pour cette forme`)

  // Logarithmes des stats (ou null si absentes)
  const logOf = (keys) => {
    const vals = keys.filter((k) => (stats[k] ?? 0) > 0).map((k) => Math.log10(stats[k] + 1))
    return avg(vals)
  }
  const logs = {
    force: logOf(STAT_GROUPS.force),
    vitesse: logOf(STAT_GROUPS.vitesse),
    endurance: logOf(STAT_GROUPS.endurance),
    intelligence: logOf(STAT_GROUPS.intelligence),
  }

  const f = {
    force: 50, vitesse: 50, endurance: 50, intelligence: 50, // remplis à l’étape 2
    experience: avg(expParts) ?? 25,
    mental: traitGroup(char.personality, PERSONALITY_GROUPS.mental),
    social: traitGroup(char.personality, PERSONALITY_GROUPS.social),
    capacites: enabledAbilities.length ? clamp(35 + 50 * ((mastery ?? 0) / 14)) : 25,
    relation: 50,
    environment: 50,
    motivation: motivationValue(char, fighter.objective, type),
    support: 50,
  }

  // Relation avec les adversaires : la plus forte influence.
  const kinds = opponents.map((o) => relationKind(char, o.char.id)).filter(Boolean)
  const best = kinds.includes('enemy') ? 'enemy' : kinds.includes('rival') ? 'rival' : kinds.includes('ally') ? 'ally' : null
  f.relation = relationValue(best, type)
  if (!kinds.length) missing.push(`Relation de ${char.firstName} avec l’adversaire : non renseignée`)

  // Environnement : chez soi + mobilité adaptée au lieu (mobilité en log, centrée plus tard si besoin)
  const loc = locations.find((l) => l.id === globals.location)
  if (loc && active.has('location')) {
    const home = ancestorsOf(loc.id).some((id) => char.locations.includes(id))
    const mobLog = logOf(MOBILITY_BY_TYPE[loc.type] ?? DEFAULT_MOBILITY)
    const mob = mobLog == null ? 35 : clamp(50 + 25 * (mobLog - 5))
    f.environment = clamp(0.5 * (home ? 75 : 40) + 0.5 * mob)
    if (!char.locations.length) missing.push(`Lieux de ${char.firstName} : non renseignés`)
  }

  // Soutien : un allié dans le camp renforce le camp.
  if (active.has('support') && globals.support) {
    const ally = teammates.some((t) => relationKind(char, t.char.id) === 'ally')
    f.support = ally ? 70 : 50
  }

  const kindsKnown = kinds.length > 0
  return { fighter, side: fighter.side, char, form, f, logs, missing, enabledAbilities, expParts, kindsKnown, knownStats, traitsKnown, type }
}

// Étape 2 : facteurs finaux (centrage des stats, météo, temps, santé, restrictions) et score.
function finalize(p, globals) {
  const { fighter, f, form, type } = p
  const active = globals.active
  const weights = { ...type.focus }

  // Météo
  const w = WEATHER[globals.weather]?.mods ?? {}
  if (active.has('weather')) Object.entries(w).forEach(([k, m]) => { f[k] = f[k] * m })

  // Temps limité : l’endurance pèse moins, la vitesse plus. Lieu perturbateur : l’intelligence pèse plus.
  if (active.has('time') && globals.time) { weights.endurance = (weights.endurance ?? 0) * 0.6; weights.vitesse = (weights.vitesse ?? 0) * 1.1 }
  if (active.has('disruptive') && globals.disruptive) weights.intelligence = (weights.intelligence ?? 0) * 1.2

  // Santé, endurance, mental de départ
  if (active.has('health')) f.endurance *= fighter.health / 100
  if (active.has('endurance')) f.endurance *= fighter.endurance / 100
  if (active.has('mental')) f.mental *= fighter.mental / 100

  // Restrictions
  const r = new Set(fighter.restrictions)
  if (active.has('restrictions')) {
    if (r.has('no_kill')) { f.force *= 0.85; f.motivation -= type.lethal ? 10 : 0 }
    if (r.has('unarmed')) f.force *= 0.75
    if (r.has('stay')) { f.vitesse *= 0.9; f.environment += 5 }
    if (r.has('no_air')) f.capacites *= 0.85
  }

  for (const k of Object.keys(f)) f[k] = clamp(f[k], 0, 100)

  let num = 0
  let den = 0
  for (const fac of FACTORS) {
    const wgt = weights[fac.key] ?? 0
    if (!wgt) continue
    num += wgt * f[fac.key]
    den += wgt
  }
  const score = den ? num / den : 0

  // Complétude : part des informations de base disponibles (0 à 1)
  const signals = [p.knownStats > 0, p.traitsKnown > 0, form.abilities.length > 0, p.expParts.length > 0, (p.char.motivations ?? []).length > 0, p.kindsKnown]
  const completeness = signals.filter(Boolean).length / signals.length

  return { ...p, factors: f, weights, score, completeness }
}

// ---------- Simulation ----------
// sides : { A: [fighter], B: [fighter] }. Renvoie { status, ... } ; status = 'insufficient' si trop peu d’informations.
export function simulateMatch(sides, globals) {
  const type = getMatchType(globals.type)
  if (!sides.A.length || !sides.B.length) return { status: 'empty' }
  const all = [...sides.A.map((f) => ({ ...f, side: 'A' })), ...sides.B.map((f) => ({ ...f, side: 'B' }))]

  // Étape 1 : profils bruts (adversaires et coéquipiers)
  const raw = all.map((fighter) => {
    const opp = (fighter.side === 'A' ? sides.B : sides.A).map((f) => ({ char: f.char }))
    const team = (fighter.side === 'A' ? sides.A : sides.B).filter((f) => f !== fighter).map((f) => ({ char: f.char }))
    return rawProfile(fighter, globals, opp, team)
  })

  // Étape 2 : centrage des facteurs statistiques sur la moyenne du match (échelle logarithmique).
  for (const key of ['force', 'vitesse', 'endurance', 'intelligence']) {
    const logs = raw.map((p) => p.logs[key]).filter((x) => x != null)
    const mean = avg(logs)
    for (const p of raw) {
      p.f[key] = p.logs[key] == null || mean == null ? 35 : clamp(50 + 30 * (p.logs[key] - mean))
    }
  }
  const profiles = raw.map((p) => finalize(p, globals))

  const missing = [...new Set(profiles.flatMap((p) => p.missing))]
  if (!globals.active.has('location')) {
    // Sans condition « lieu », l’environnement reste neutre : ce n’est pas une information manquante.
  }
  const worst = Math.min(...profiles.map((p) => p.completeness))
  const insufficient = worst < 0.5 || profiles.some((p) => p.knownStats === 0 && p.traitsKnown === 0)

  const outcomes = profiles.map((p) => ({
    name: p.char.firstName,
    side: p.side,
    victory: VICTORY[p.fighter.victory] ?? VICTORY[0],
    defeat: DEFEAT[p.fighter.defeat] ?? DEFEAT[0],
    draw: DRAW[p.fighter.draw] ?? DRAW[0],
  }))

  if (insufficient) {
    return { status: 'insufficient', missing, profiles, outcomes, type }
  }

  const sideScore = (side) => {
    const vals = profiles.filter((p) => p.side === side).map((p) => p.score).sort((a, b) => b - a)
    return vals.length ? vals[0] + NO_SIDE_WEIGHT * vals.slice(1).reduce((s, v) => s + v, 0) : 0
  }
  const sA = sideScore('A')
  const sB = sideScore('B')
  const pRaw = sigmoid((sA - sB) / SIGMOID_SCALE)

  // Nul : base + bonus des conditions de fin choisies
  let pDraw = 3
  if (globals.active.has('time') && globals.time) pDraw += 8
  if (globals.active.has('disruptive') && globals.disruptive) pDraw += 4
  const drawBonus = profiles.map((p) => DRAW[p.fighter.draw] ?? DRAW[0])
    .map((d) => (d.needsTime && !(globals.active.has('time') && globals.time) ? 0 : d.bonus))
  pDraw += avg(drawBonus) ?? 0
  pDraw = clamp(pDraw, 0, 30)

  const pA = pRaw * (1 - pDraw / 100)
  const pB = (1 - pRaw) * (1 - pDraw / 100)

  // Facteurs décisifs : écart entre les combattants principaux de chaque camp.
  const leadA = profiles.find((p) => p.side === 'A')
  const leadB = profiles.find((p) => p.side === 'B')
  const rows = FACTORS.map((fac) => {
    const wgt = Math.max(leadA.weights[fac.key] ?? 0, leadB.weights[fac.key] ?? 0)
    return { key: fac.key, label: fac.label, a: leadA.factors[fac.key], b: leadB.factors[fac.key], weight: wgt }
  }).filter((r) => r.weight > 0)
    .sort((x, y) => y.weight * Math.abs(y.a - y.b) - x.weight * Math.abs(x.a - x.b))

  return {
    status: 'ok', type, pA: pA * 100, pB: pB * 100, pDraw, sA, sB,
    timeLimit: !!(globals.active.has('time') && globals.time),
    profiles, rows, outcomes, missing, leadA: leadA.char.firstName, leadB: leadB.char.firstName,
  }
}

export const DEFAULT_GLOBALS = { type: 'combat_mort', location: 'station-square', weather: 'clair', time: false, disruptive: false, support: false, active: new Set() }
