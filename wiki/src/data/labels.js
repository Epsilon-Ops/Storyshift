// Libellés dérivés des définitions (utilisés notamment pour les bonus d’objets).
import { STAT_DEFS } from './stats.js'
import { PERSONALITY_DEFS } from './personality.js'

export const STAT_LABELS = Object.fromEntries(STAT_DEFS.map((s) => [s.key, s.label]))
export const PERSONALITY_LABELS = Object.fromEntries(PERSONALITY_DEFS.map((p) => [p.key, p.label]))
