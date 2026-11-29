// Fiche de Pecan.
// Chargée et indexée par ./index.js : ne pas l’importer directement ailleurs.
export default {
  id: 'sega_knuckles_modern',
  firstName: 'Modern Knuckles',
  lastName: 'The Echidna',
  alias: '???',
  icon: 'sega_sonic',
  image: null, // optionnel : URL ou chemin (ex. '/characters/pecan.png')
  colors: ['#ff1111', '#e00000'], // couleur(s) symbole : la 1re = accent principal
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
  relationships: [{}],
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
  combatTree: {
    start: 'debut',
    nodes: [
      { id: 'debut', text: '???', branches: [
        { if: '???', next: '???' },
      ] },
    ],
  },
}
