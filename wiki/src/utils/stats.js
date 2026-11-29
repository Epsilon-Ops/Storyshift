import { STAT_DEFS } from '../data/stats.js'

const DEFS = new Map(STAT_DEFS.map((s) => [s.key, s]))

export const getStatDef = (key) => DEFS.get(key)
export const hasStat = (key) => DEFS.has(key)

// Catégorie d’une valeur brute pour une stat donnée.
export function getStatCategory(key, value) {
  const categories = getStatDef(key).categories
  let index = categories.findIndex((c) => value <= c.max)
  if (index === -1) index = categories.length - 1
  return { index, count: categories.length, category: categories[index] }
}

// Score normalisé de 0 à 100 (position dans l’échelle complète), utilisé par le moteur de matchups.
// Dans une catégorie, la position est interpolée sur une échelle logarithmique.
export function statScore(key, value) {
  const { index, count, category } = getStatCategory(key, value)
  const upper = Number.isFinite(category.max) ? category.max : Math.max(category.min, 1) * 100
  const lo = Math.log10(category.min + 1)
  const hi = Math.log10(upper + 1)
  const v = Math.log10(Math.max(value, 0) + 1)
  const fraction = hi > lo ? Math.min(1, Math.max(0, (v - lo) / (hi - lo))) : 1
  return ((index + fraction) / count) * 100
}

export const formatStat = (value) => Number(value).toLocaleString('fr-FR')

export function formatRange(category) {
  return Number.isFinite(category.max)
    ? `${formatStat(category.min)} à ${formatStat(category.max)}`
    : `${formatStat(category.min)} et plus`
}
