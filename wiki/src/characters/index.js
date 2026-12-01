// Index des personnages.
// Chaque personnage est défini dans son propre fichier (./<dossier>/<id>.js). Ce fichier les rassemble,
// les normalise et permet de les retrouver par identifiant.
//
// Champs d’une fiche :
//   id, firstName, lastName, alias, icon   : identité ; icon = nom d’une icône de icons/bank.js
//   image    : OPTIONNEL. URL ou chemin d’une image (ex. '/characters/kael.png'). null si absente.
//   colors   : une ou plusieurs couleurs symbole (hex). La 1re = accent principal du thème.
//   stats    : valeurs brutes, clés de data/stats.js. Les clés absentes valent 0.
//   personality : valeurs de 0 à 100 (pas de 5), clés de data/personality.js. Absentes = 50.
//                 Commune à toutes les formes du personnage.
//   combatTree : arbre de décisions de la Base Form (voir components/DecisionTree.jsx). Optionnel.
//   forms    : OPTIONNEL. Transformations acquises par le personnage (voir ci-dessous).
//   Champs détaillés (identité, apparence, psychologie, etc.) : voir fields.js. Tous optionnels.
//
// Champs d’une forme (forms[]) : chaque forme a sa propre page.
//   id (unique, sert dans l’URL), name, subtitle, unlock (comment elle est obtenue),
//   acquiredLabel (date ou moment d’obtention), description, icon, image, colors, tier (sinon celui du personnage),
//   stats (clés de data/stats.js), abilities (capacités propres à la forme), combatTree (arbre propre à la forme).

import mindscape_pecan_modern from './mindscape/_mindscape_pecan_modern_.js'
import mindscape_dizzi_modern from './mindscape/_mindscape_dizzi_modern_.js'
import mindscape_laval_modern from './mindscape/_mindscape_laval_modern_.js'
import mindscape_mabel_modern from './mindscape/_mindscape_mabel_modern_.js'

import sega_sonic_modern from './sega/_sega_sonic_modern_.js'
import sega_tails_modern from './sega/_sega_tails_modern_.js'
import sega_knuckles_modern from './sega/_sega_knuckles_modern_.js'
import sega_amy_modern from './sega/_sega_amy_modern_.js'
import sega_metal_sonic_modern from './sega/_sega_metal_sonic_modern_.js'
import sega_shadow_modern from './sega/_sega_shadow_modern_.js'

import { STAT_DEFS } from '../data/stats.js'
import { PERSONALITY_DEFS } from '../data/personality.js'
import { FIELD_GROUPS, FORM_GROUPS, emptyValueFor } from './fields.js'

const STAT_KEYS = STAT_DEFS.map((d) => d.key)
const PERSONALITY_KEYS = PERSONALITY_DEFS.map((d) => d.key)
const DEFAULT_COLORS = ['#f5b942']

// Complète les stats : clés absentes à 0, avertissement pour les clés inconnues.
function normalizeStats(raw, owner) {
  const stats = {}
  for (const key of STAT_KEYS) stats[key] = raw?.[key] ?? 0
  for (const key of Object.keys(raw ?? {})) {
    if (!STAT_KEYS.includes(key)) console.warn(`[${owner}] stat inconnue : "${key}"`)
  }
  return stats
}

// Complète une forme. Les champs absents valent null (la Base Form sert de repli pour l’affichage).
function normalizeForm(raw, owner) {
  // Champs propres à la forme (section 1.4) : absents = vides.
  const formFields = {}
  for (const group of FORM_GROUPS) for (const f of group.fields) {
    formFields[f.key] = raw[f.key] ?? emptyValueFor(f.type)
  }
  return {
    ...formFields,
    id: raw.id,
    name: raw.name ?? raw.id,
    subtitle: raw.subtitle ?? null,
    unlock: raw.unlock ?? null,
    acquiredLabel: raw.acquiredLabel ?? null,
    description: raw.description ?? null,
    icon: raw.icon ?? null,
    image: raw.image ?? null,
    colors: raw.colors?.length ? raw.colors : null,
    tier: raw.tier ?? null,
    stats: normalizeStats(raw.stats, `${owner}/${raw.id}`),
    abilities: raw.abilities ?? [],
    combatTree: raw.combatTree ?? null,
  }
}

// Complète une fiche : valeurs manquantes par défaut.
function normalize(raw) {
  const personality = {}
  // Une valeur non numérique (fiche modèle « ? ») compte comme 50, sinon le moteur de matchups produit NaN.
  for (const key of PERSONALITY_KEYS) {
    const v = raw.personality?.[key]
    // Les valeurs au-delà de 100 (ex. 117 %) sont conservées : seule la barre d’affichage est bornée.
    personality[key] = typeof v === 'number' && Number.isFinite(v) ? v : 50
  }
  for (const key of Object.keys(raw.personality ?? {})) {
    if (!PERSONALITY_KEYS.includes(key)) console.warn(`[${raw.id}] trait inconnu : "${key}"`)
  }

  // Tous les champs du schéma existent, même vides (voir fields.js).
  const extra = {}
  for (const group of FIELD_GROUPS) for (const f of group.fields) {
    extra[f.key] = raw[f.key] ?? emptyValueFor(f.type)
  }

  const forms = (raw.forms ?? []).map((f) => normalizeForm(f, raw.id))
  const formIds = forms.map((f) => f.id)
  const dupes = formIds.filter((id, i) => formIds.indexOf(id) !== i)
  if (dupes.length) console.warn(`[${raw.id}] formes en double : ${dupes.join(', ')}`)

  return {
    ...extra,
    ...raw,
    image: raw.image ?? null,
    colors: raw.colors?.length ? raw.colors : DEFAULT_COLORS,
    combatTree: raw.combatTree ?? null,
    stats: normalizeStats(raw.stats, raw.id),
    personality,
    abilities: raw.abilities ?? [],
    passives: raw.passives ?? [],
    skills: raw.skills ?? [],
    arcs: raw.arcs ?? [],
    relationships: (raw.relationships ?? []).filter((r) => r && r.with),
    locations: raw.locations ?? [],
    objects: raw.objects ?? [],
    forms,
  }
}

// Liste ordonnée de tous les personnages.
// Médias : les personnages sont regroupés par média dans la galerie.
export const MEDIA = [
  { id: 'mindscape', label: 'Mindscape' },
  { id: 'sega', label: 'SEGA' },
]

const MINDSCAPE = [mindscape_pecan_modern, mindscape_dizzi_modern, mindscape_laval_modern, mindscape_mabel_modern]
const SEGA = [sega_sonic_modern, sega_tails_modern, sega_knuckles_modern, sega_amy_modern, sega_metal_sonic_modern, sega_shadow_modern]

// Liste ordonnée de tous les personnages (médias d’abord, puis ordre de déclaration).
export const characters = [
  ...MINDSCAPE.map((c) => normalize({ ...c, media: 'mindscape' })),
  ...SEGA.map((c) => normalize({ ...c, media: 'sega' })),
]

// Index : identifiant -> fiche.
export const charactersById = Object.fromEntries(characters.map((c) => [c.id, c]))

// Renvoie la fiche d’un identifiant, ou undefined.
export const getCharacter = (id) => charactersById[id]
