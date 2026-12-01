// Schéma des champs d’une fiche de personnage, regroupés par section (dans l’ordre d’affichage).
//
// Types :
//   text    : texte ou nombre (affiché tel quel)
//   list    : liste de textes (affichée sous forme d’étiquettes)
//   color   : liste de couleurs hex (affichées en pastilles ; la 1re = accent principal du thème)
//   image   : URL ou chemin d’une image (optionnel)
//   gallery : liste d’images (optionnel)
//   hidden  : champ utilisé ailleurs (ex. icône) et non affiché dans les sections
//
// Un champ vide (null, '' ou []) n’est pas affiché. Un groupe sans champ rempli n’est pas affiché.
// Les champs de type image/gallery sont utilisés aussi visuellement (portrait, bannière) : voir Portrait.jsx et CharactersPage.jsx.

const BASE_FIELD_GROUPS = [
  {
    id: 'identity',
    label: 'Identité',
    fields: [
      { key: 'firstName', label: 'Prénom', type: 'text' },
      { key: 'lastName', label: 'Nom', type: 'text' },
      { key: 'alias', label: 'Alias', type: 'text' },
      { key: 'nicknames', label: 'Surnoms', type: 'list' },
      { key: 'titles', label: 'Titres', type: 'list' },
      { key: 'pronouns', label: 'Pronoms', type: 'text' },
      { key: 'nationality', label: 'Nationalité', type: 'text' },
      { key: 'origin', label: 'Origine', type: 'text' },
    ],
  },
  {
    id: 'appearance',
    label: 'Apparence',
    fields: [
      { key: 'icon', label: 'Icône', type: 'text', hidden: true },
      { key: 'image', label: 'Image', type: 'image' },
      { key: 'avatar', label: 'Avatar', type: 'image' },
      { key: 'banner', label: 'Bannière', type: 'image' },
      { key: 'bonusImages', label: 'Images bonus', type: 'gallery' },
      { key: 'colors', label: 'Couleurs symboles', type: 'color' },
      { key: 'hairColor', label: 'Couleur des cheveux', type: 'text' },
      { key: 'eyeColor', label: 'Couleur des yeux', type: 'text' },
      { key: 'skinColor', label: 'Couleur de peau', type: 'text' },
      { key: 'height', label: 'Taille', type: 'text' },
      { key: 'weight', label: 'Poids', type: 'text' },
      { key: 'bodyType', label: 'Morphologie', type: 'text' },
    ],
  },
  {
    id: 'biology',
    label: 'Âge et biologie',
    fields: [
      { key: 'age', label: 'Âge', type: 'text' },
      { key: 'birthDate', label: 'Date de naissance', type: 'text' },
      { key: 'deathDate', label: 'Date de décès', type: 'text' },
      { key: 'lifespan', label: 'Espérance de vie', type: 'text' },
      { key: 'species', label: 'Espèce', type: 'text' },
      { key: 'subspecies', label: 'Sous-espèce', type: 'text' },
      { key: 'race', label: 'Race', type: 'text' },
      { key: 'gender', label: 'Genre', type: 'text' },
      { key: 'sex', label: 'Sexe', type: 'text' },
      { key: 'generation', label: 'Génération', type: 'text' },
      { key: 'maturity', label: 'Maturité', type: 'text' },
    ],
  },
  {
    id: 'classification',
    label: 'Classification',
    fields: [
      { key: 'tier', label: 'Tier', type: 'text' },
      { key: 'rank', label: 'Rang', type: 'text' },
      { key: 'category', label: 'Catégorie', type: 'text' },
      { key: 'type', label: 'Type', type: 'text' },
      { key: 'subtype', label: 'Sous-type', type: 'text' },
      { key: 'class', label: 'Classe', type: 'text' },
      { key: 'role', label: 'Rôle', type: 'text' },
      { key: 'faction', label: 'Faction', type: 'text' },
      { key: 'alignment', label: 'Alignement', type: 'text' },
      { key: 'status', label: 'Statut', type: 'text' },
    ],
  },
  {
    id: 'psychology',
    label: 'Psychologie',
    fields: [
      { key: 'traits', label: 'Traits', type: 'list' },
      { key: 'temperament', label: 'Tempérament', type: 'text' },
      { key: 'moralStrengths', label: 'Forces morales', type: 'list' },
      { key: 'moralWeaknesses', label: 'Faiblesses morales', type: 'list' },
      { key: 'likes', label: 'Aime bien', type: 'list' },
      { key: 'loves', label: 'Aime', type: 'list' },
      { key: 'dislikes', label: 'N’aime pas', type: 'list' },
      { key: 'hates', label: 'Déteste', type: 'list' },
      { key: 'fears', label: 'Craintes', type: 'list' },
      { key: 'motivations', label: 'Motivations', type: 'list' },
      { key: 'goals', label: 'Objectifs', type: 'list' },
      { key: 'beliefs', label: 'Croyances', type: 'list' },
      { key: 'habits', label: 'Habitudes', type: 'list' },
      { key: 'quirks', label: 'Manies', type: 'list' },
    ],
  },
  {
    id: 'media',
    label: 'Voix et identité',
    fields: [
      { key: 'voice', label: 'Voix', type: 'text' },
      { key: 'theme', label: 'Thème musical', type: 'text' },
      { key: 'soundtrack', label: 'Bande originale', type: 'text' },
      { key: 'emblem', label: 'Emblème', type: 'text' },
      { key: 'alternateForms', label: 'Formes alternatives', type: 'list' },
    ],
  },
  {
    id: 'story',
    label: 'Vie et entourage',
    fields: [
      { key: 'description', label: 'Description', type: 'text' },
      { key: 'biography', label: 'Biographie', type: 'text' },
      { key: 'backstory', label: 'Passé', type: 'text' },
      { key: 'lore', label: 'Lore', type: 'text' },
      { key: 'occupation', label: 'Occupation', type: 'text' },
      { key: 'residence', label: 'Résidence', type: 'text' },
      { key: 'birthplace', label: 'Lieu de naissance', type: 'text' },
      { key: 'education', label: 'Formation', type: 'list' },
      { key: 'achievements', label: 'Accomplissements', type: 'list' },
      { key: 'affiliations', label: 'Affiliations', type: 'list' },
      { key: 'family', label: 'Famille', type: 'list' },
      { key: 'friends', label: 'Amis', type: 'list' },
      { key: 'commodities', label: 'Biens', type: 'list' },
      { key: 'rivals', label: 'Rivaux', type: 'list' },
      { key: 'enemies', label: 'Ennemis', type: 'list' },
    ],
  },
]

import { DOC_GROUPS } from './fields-doc.js'

// Schéma complet : les sections de base, puis les sections du document « CHARACTER PAGE » (1.1 à 1.11).
export const FIELD_GROUPS = [...BASE_FIELD_GROUPS, ...DOC_GROUPS]

// Champs de chaque forme (section 1.4 du document), affichés dans la fiche de la forme.
export { FORM_GROUPS } from './fields-doc.js'

// Champs à afficher dans les sections (hors champs cachés).
export const visibleFields = (group) => group.fields.filter((f) => !f.hidden)

// Valeur vide selon le type de champ.
export const emptyValueFor = (type) => (type === 'list' || type === 'color' || type === 'gallery' ? [] : null)

// Une valeur est-elle renseignée ?
export function hasValue(value) {
  if (value == null || value === '') return false
  if (Array.isArray(value)) return value.length > 0
  return true
}
