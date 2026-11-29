// Fiche de Pecan.
// Chargée et indexée par ./index.js : ne pas l’importer directement ailleurs.
export default {
  id: 'sega_tails_modern',
  firstName: 'Modern Tails',
  lastName: 'Miles Prower',
  alias: '???',
  icon: 'sega_sonic',
  image: null, // optionnel : URL ou chemin (ex. '/characters/pecan.png')
  colors: ['#ffd311', '#e0b700'], // couleur(s) symbole : la 1re = accent principal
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
  relationships: [
    {
      with: 'sega_sonic_modern',
      type: 'Meilleur ami',
      description: "Sonic est le héros qu’il a toujours voulu suivre. Il est là dans chaque course, chaque mission folle, et Tails ne l’abandonnerait pour rien au monde.",
    },
  ],
  /*relationships: [
    { with: 'kael', type: 'Alliée', description: 'Ancien partenaire de patrouille, devenu un allié de confiance malgré leurs désaccords.' },
    { with: 'serov', type: 'Ennemie', description: 'Serov a orchestré les expériences qui ont tué son mentor.' },
    { with: 'mira', type: 'Contact', description: 'Lui achète des informations sur les mouvements de La Faille.' },
  ],*/
  locations: ['station-square', 'emerald-coast'],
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
      id: 'sa-dx-tails',
      title: 'Sonic Adventure DX',
      dateLabel: 'Époque Mobius',
      summary: 'Le crash de Tails sur la plage, et la course pour le retrouver.',
      steps: [
        { id: 't1', dateLabel: 'Jour 2', kind: 'scene', title: 'Atterrissage forcé', description: 'Le Tornado perd de l’altitude au-dessus de la plage. Tails n’a que quelques secondes pour se poser.' },
        { id: 't2', dateLabel: 'Jour 2', kind: 'scene', title: 'Sonic arrive', description: 'Sonic le retrouve dans le sable, encore étourdi, mais déjà prêt à repartir.' },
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
