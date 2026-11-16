
// Statistiques : chaque valeur est un nombre, rangé dans une catégorie selon des seuils.
// Les 5 niveaux (tier + nom) sont communs à toutes les stats.
// Chaque statistique peut définir ses propres noms alternatifs (aliases).
// Les infos décrivent ce que peuvent faire les personnes de la catégorie (pas le personnage lui-même).

export const STAT_GROUPS = [
  { id: 'offensif', label: 'Offensif', description: 'Ce qui permet d’infliger des dégâts.' },
  { id: 'defensif', label: 'Défensif', description: 'Ce qui permet d’encaisser et de tenir.' },
  { id: 'mobilite', label: 'Mobilité', description: 'Ce qui permet de se déplacer et de réagir.' },
  { id: 'mental', label: 'Mental', description: 'Ce qui permet de penser et de planifier.' },
]

const LEVELS = [
  { tier: '10-C', name: 'Humain' },
  { tier: '9-C', name: 'Surhumain' },
  { tier: '8-B', name: 'Bâtiment' },
  { tier: '7-B', name: 'Petite Montagne' },
  { tier: '6-B', name: 'Grande Montagne' },
]

// upperBounds : bornes hautes incluses des 4 premières catégories.
// La 5e catégorie est ouverte (Infinity).
// aliases : noms alternatifs propres à chaque statistique et à chaque catégorie.
function buildCategories(upperBounds, infos, aliases = []) {
  let min = 0

  return LEVELS.map((level, i) => {
    const max = i < upperBounds.length ? upperBounds[i] : Infinity

    const category = {
      ...level,
      min,
      max,
      info: infos[i],
      aliases: aliases[i] ?? [],
    }

    min = max + 1
    return category
  })
}

export const STAT_DEFS = [
  {
    key: 'strength',
    label: 'Force',
    group: 'offensif',
    description: 'Puissance physique brute : frapper, soulever, déchirer.',
    categories: buildCategories([999, 99999, 899999, 1999999], [
      'Force humaine ordinaire : soulève un adulte, casse une porte de bois, blesse un humain sans entraînement.',
      'Peut briser du béton armé, arracher une porte blindée, soulever une voiture et frapper à travers un mur léger.',
      'Peut effondrer un petit immeuble, déplacer des blocs de plusieurs tonnes et percer des murs épais.',
      'Peut déplacer des rochers entiers, creuser une tranchée profonde d’un seul coup et renverser des véhicules blindés.',
      'Peut fracturer le relief sur une large zone, faire s’effondrer une chaîne de collines, déplacer des masses rocheuses considérables.',
    ], [
      [],
      [],
      [],
      [],
      [],
    ]),
  },
  {
    key: 'power',
    label: 'Puissance',
    group: 'offensif',
    description: 'Intensité des attaques énergétiques, magiques ou technologiques, à distance ou à travers une défense.',
    categories: buildCategories([499, 49999, 499999, 4999999], [
      'Armes à feu, explosifs artisanaux ou pouvoirs très faibles : blessent, mais peu de dégâts structurels.',
      'Peut détruire un véhicule, faire exploser une pièce et blesser sérieusement un groupe de soldats équipés.',
      'Peut détruire une structure entière, faire s’effondrer des étages et mettre hors service des installations militaires.',
      'Peut pulvériser un quartier, creuser des cratères visibles de loin et détruire des défenses lourdes.',
      'Peut ravager une région entière, provoquer des tremblements de terre localisés et détruire des flottes.',
    ], [
      [],
      [],
      [],
      [],
      [],
    ]),
  },
  {
    key: 'durability',
    label: 'Durabilité',
    group: 'defensif',
    description: 'Résistance aux coups, aux chocs et aux dégâts physiques ou énergétiques.',
    categories: buildCategories([299, 29999, 299999, 1999999], [
      'Peut être blessé par une balle ou une chute importante, mais survit à des coups violents.',
      'Résiste aux coups d’armes lourdes et à une chute de plusieurs étages sans blessure grave.',
      'Encaisse l’effondrement partiel d’un bâtiment et des explosions rapprochées.',
      'Survit à une explosion de grande ampleur et aux impacts d’engins blindés.',
      'Résiste à des cataclysmes régionaux, aux impacts de structures géantes et à des chocs énergétiques massifs.',
    ], [
      [],
      [],
      [],
      [],
      [],
    ]),
  },
  {
    key: 'endurance',
    label: 'Endurance',
    group: 'defensif',
    description: 'Capacité à tenir l’effort, la douleur et la fatigue sur la durée.',
    categories: buildCategories([99, 9999, 199999, 1499999], [
      'Tient quelques heures d’effort intense et supporte une nuit sans sommeil.',
      'Peut combattre une journée entière et survivre plusieurs jours sans nourriture.',
      'Tient des semaines d’effort continu et récupère vite entre deux combats.',
      'Peut survivre longtemps dans des environnements hostiles et enchaîner les affrontements sans répit.',
      'Peut tenir des mois de combat ou d’errance, résister à des conditions extrêmes et se régénérer lentement.',
    ], [
      [],
      [],
      [],
      [],
      [],
    ]),
  },
  {
    key: 'speed',
    label: 'Vitesse',
    group: 'mobilite',
    description: 'Vitesse de déplacement et de réaction, en équivalent kilomètres par heure.',
    categories: buildCategories([199, 4999, 59999, 299999], [
      'Course humaine : quelques dizaines de km/h, réactions de l’ordre d’une fraction de seconde.',
      'Peut dépasser un véhicule sur route, esquiver des balles et traverser une rue en un instant.',
      'Peut franchir une ville en quelques minutes et rattraper un avion en vol.',
      'Peut traverser une région entière en une heure et réagir plus vite qu’un système de défense automatique.',
      'Peut voyager d’un continent à l’autre en quelques heures et échapper à presque tout poursuivant.',
    ], [
      ['Normale'],
      ['Supersonique'],
      ['Hypersonique'],
      ['Relativiste'],
      ['Lumière', 'Supraluminique'],
    ]),
  },
  {
    key: 'intelligence',
    label: 'Intelligence',
    group: 'mental',
    description: 'Capacité à raisonner, apprendre, planifier et analyser une situation.',
    categories: buildCategories([199, 2999, 49999, 499999], [
      'Esprit humain moyen : apprend à un rythme normal et raisonne dans un cadre familier.',
      'Maîtrise plusieurs disciplines à un niveau expert et apprend très vite.',
      'Peut concevoir des technologies avancées et anticiper le comportement de groupes entiers.',
      'Peut comprendre des phénomènes physiques inconnus et élaborer des plans à grande échelle.',
      'Peut résoudre des problèmes scientifiques majeurs et prévoir des évènements à l’échelle d’une société.',
    ], [
      [],
      [],
      [],
      [],
      [],
    ]),
  },
]
