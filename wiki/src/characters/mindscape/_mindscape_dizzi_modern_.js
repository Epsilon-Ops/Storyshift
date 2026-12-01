// Fiche de Pecan.
// Chargée et indexée par ./index.js : ne pas l’importer directement ailleurs.
export default {
  id: 'mindscape_dizzi_modern',
  firstName: 'Dizzi',
  lastName: 'Flutterbloon',
  alias: '???',
  icon: 'bat',
  image: null, // optionnel : URL ou chemin (ex. '/characters/pecan.png')
  colors: ['#42d1f5', '#2d65ff'], // couleur(s) symbole : la 1re = accent principal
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
    instinct: '?',
    heroism: '?',
    grit: '?',

    empathy: '?',
    charisma: '?',
    honesty: '?',
    assertiveness: '?',
    loyalty: '?',
    sociability: '?',
    courtesy: '?',
    care: '?',
    love: '?',

    cunning: '?',
    curiosity: '?',
    patience: '?',
    adaptability: '?',
    determination: '?',
    ambition: '?',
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
  forms: [
    {
      id: 'pearl',
      name: 'Pearlskin Form',
      subtitle: '???',
      unlock: '???',
      acquiredLabel: '???',
      description: '???',
      colors: ['#ffffff', '#d4f6ff'],
    },
    {
      id: 'flowerstand',
      name: 'Flowerstand',
      subtitle: '???',
      unlock: '???',
      acquiredLabel: '???',
      description: '???',
      colors: ['#ff0077', '#ca0033'],
    },
    {
      id: 'heartboom',
      name: 'Heartboom Form',
      subtitle: '???',
      unlock: '???',
      acquiredLabel: '???',
      description: '???',
      colors: ['#ff61f7', '#ffffff', '#ff0077'],
    },
  ],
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
