// Fiche de Pecan.
// Chargée et indexée par ./index.js : ne pas l’importer directement ailleurs.
export default {
  id: 'sega_sonic_modern',
  firstName: 'Modern Sonic',
  lastName: 'The Hedgehog',
  alias: '???',
  icon: 'sega_sonic',
  image: null, // optionnel : URL ou chemin (ex. '/characters/pecan.png')
  colors: ['#1178ff', '#003ce0'], // couleur(s) symbole : la 1re = accent principal
  traits: ['???'],
  motivations: ['???'],
  age: '???',
  species: '???',
  gender: '???',
  tier: '???',
  nicknames: [],
  stats: {
    striking_strength: 0,
    attack_potency: 0,
    durability: 0,
    endurance: 0,
    combat_speed: 0,
    general_intelligence: 0
  },
  personality: {
    aggressiveness: '?',
    bravery: '?',
    discipline: '?',
    resilience: '?',
    instinct: '?',
    temerity: '?',
    daringness: '?',
    heroism: '?',
    grit: '?',

    empathy: '?',
    charisma: '?',
    honesty: '?',
    assertiveness: '?',
    loyalty: '?',
    sociability: '?',
    positivity: '?',
    encouragement: '?',
    courtesy: '?',
    care: '?',
    love: '?',

    cunning: '?',
    curiosity: '?',
    patience: '?',
    adaptability: '?',
    determination: '?',
    spontaneity: '?',
    flexibility: '?',
    initiative: '?',
    ambition: '?',
    self_control: '?',
    open_mindedness: '?',
    persistence: '?',
    faith: '?',
    confidence: '?',
    hope: '?',

    independence: '?',
    composure: '?',
    devotion: '?',
    conscientiousness: '?',
    motivation: '?',
    passion: '?',
    diligence: '?',
    steadfastness: '?',

    justice: '?',
    selflessness: '?',
    kindness: '?',
    honor: '?',
    fairness: '?',
    integrity: '?',
    decency: '?',
    mercy: '?',
    humility: '?',
    tolerance: '?',
    hate: '?'
  },
  history:
    "???",
  relationships: [
    { with: 'sega_tails_modern', type: 'Alliée', description: 'Compagnon de toujours, il court à ses côtés sur chaque mission.' },
    { with: 'sega_amy_modern', type: 'Amie', description: 'Elle le poursuit depuis des années, et il l’apprécie sans jamais vraiment l’admettre.' },
    { with: 'sega_knuckles_modern', type: 'Rivale', description: 'Leurs duels finissent souvent en bagarre sur le sol d’une île.' },
    { with: 'sega_shadow_modern', type: 'Rival', description: 'Un miroir sombre qui ne supporte pas d’être comparé à lui.' },
    { with: 'sega_metal_sonic_modern', type: 'Ennemi', description: 'Une copie mécanique qui le défie sans relâche.' },
  ],
  /*relationships: [
    { with: 'kael', type: 'Alliée', description: 'Ancien partenaire de patrouille, devenu un allié de confiance malgré leurs désaccords.' },
    { with: 'serov', type: 'Ennemie', description: 'Serov a orchestré les expériences qui ont tué son mentor.' },
    { with: 'mira', type: 'Contact', description: 'Lui achète des informations sur les mouvements de La Faille.' },
  ],*/
  locations: ['???'],
  objects: ['???'],
  abilities: [
    {
      id: '???',
      tags: ['???', '???'],
      range: '???',
      power: '???',
      details:
        '???',
      drawbacks: ['???'],
      advantages: ['???'],
      combos: [{}],
      /*combos: [
        { with: 'kael', text: 'Aveugle l’ennemi d’un flash, puis Kael frappe dans l’angle mort créé.' },
        { with: null, text: 'Un flash suivi d’une téléportation derrière la cible pour une attaque surprise.' },
      ],*/
    },
  ],
  arcs: [
    {
      id: '???',
      title: '???',
      dateLabel: '???',
      summary: '???',
      steps: [
        {}
      ],
    },
  ],
  forms: [
    {
      id: 'super',
      name: 'Super Sonic',
      subtitle: 'Éveil par les Émeraudes du Chaos',
      unlock: 'Obtenue en réunissant les Émeraudes du Chaos.',
      acquiredLabel: '???',
      description: 'Une aura dorée enveloppe Sonic. Il vole, frappe plus fort et ne ressent plus la fatigue, mais la forme dépend d’une énergie qui s’épuise.',
      colors: ['#ffd23f', '#1178ff'],
      tier: '9-C',
      stats: {
        striking_strength: 0,
        attack_potency: 3200000,
        durability: 650000,
        endurance: 2000000,
        combat_speed: 900000,
        general_intelligence: 48000
      },
      abilities: [
        {
          id: 'super_dash',
          tags: ['Offensive', 'Mobilité'],
          range: 'Plusieurs centaines de mètres',
          power: 'Très élevée',
          details: 'Sonic accélère jusqu’à rendre ses mouvements presque invisibles et frappe chaque cible sur son passage.',
          drawbacks: ['Consomme l’énergie du chaos à chaque seconde', 'Impossible à maintenir longtemps'],
          advantages: ['Très difficile à suivre', 'Peut traverser plusieurs adversaires'],
          combos: [
            { with: 'sega_tails_modern', text: 'Tails lance un anneau de lumière ; Sonic le traverse à pleine vitesse pour frapper deux fois.' },
            { with: null, text: 'Une course en cercle qui désoriente l’adversaire avant le coup final.' },
          ],
        },
        {
          id: 'chaos_surge',
          tags: ['Offensive'],
          range: 'Quelques mètres autour de Sonic',
          power: 'Élevée',
          details: 'Une onde dorée repousse les adversaires et brise les défenses légères.',
          drawbacks: ['Ouvre Sonic aux attaques pendant la charge'],
          advantages: ['Touche plusieurs cibles à la fois'],
          combos: [],
        },
      ],
      combatTree: {
        start: 'debut',
        nodes: [
          { id: 'debut', text: 'Super Sonic est active. Chaque seconde coûte de l’énergie du chaos.', branches: [
            { if: 'Si l’adversaire est loin', next: 'loin' },
            { if: 'Si l’adversaire est à portée', next: 'proche' },
          ] },
          { id: 'loin', text: 'Une cible éloignée peut être atteinte en un instant.', abilities: ['chaos_surge'], outcome: 'Onde dorée à distance, puis repli.' },
          { id: 'proche', text: 'Au contact, la course décide de tout.', abilities: ['super_dash'], outcome: 'Course invincible à travers l’adversaire.' },
        ],
      },
    },
  ],
  combatTree: {
    start: 'debut',
    nodes: [
      { id: 'debut', text: '???', branches: [
        { if: '???', next: '???' },
      ] },
    ],
  },
}
