// Formes d’un personnage.
// Une forme remplace ce qui lui est propre : stats, capacités, arbre de combat, et si besoin couleurs, tier,
// icône et image. La personnalité et l’identité restent celles du personnage (voir characters/index.js).

export const BASE_FORM = 'base'

// Renvoie la forme demandée, normalisée pour l’affichage, ou null si elle n’existe pas.
export function resolveForm(character, formId = BASE_FORM) {
  if (!formId || formId === BASE_FORM) {
    return {
      id: BASE_FORM,
      isBase: true,
      name: 'Forme de base',
      subtitle: null,
      unlock: null,
      acquiredLabel: null,
      description: null,
      icon: character.icon,
      image: null,
      colors: character.colors,
      tier: character.tier,
      stats: character.stats,
      abilities: character.abilities,
      combatTree: character.combatTree,
    }
  }

  const form = character.forms.find((f) => f.id === formId)
  if (!form) return null

  return {
    ...form,
    isBase: false,
    icon: form.icon ?? character.icon,
    colors: form.colors ?? character.colors,
    tier: form.tier ?? character.tier,
  }
}

// Version d’un personnage prête pour le moteur de matchups : mêmes champs, stats et tier de la forme choisie.
export function asFighter(character, formId) {
  const form = resolveForm(character, formId) ?? resolveForm(character)
  return {
    ...character,
    stats: form.stats,
    tier: form.tier,
    formLabel: form.isBase ? null : form.name,
  }
}
