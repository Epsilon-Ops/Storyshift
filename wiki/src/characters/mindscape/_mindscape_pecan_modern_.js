// Fiche de Pecan.
// Chargée et indexée par ./index.js : ne pas l’importer directement ailleurs.
export default {
  id: 'mindscape_pecan_modern',
  firstName: 'Modern Pecan',
  lastName: 'Lündstrøm',
  alias: 'Botania\'s fastest athlete',
  icon: 'acorn',
  image: null, // optionnel : URL ou chemin (ex. '/characters/pecan.png')
  colors: ['#f5b942', '#ff7a2d'], // couleur(s) symbole : la 1re = accent principal
  traits: ['Loyal', 'Spontané', 'Plein d’espoir'],
  motivations: ['Retrouver les siens', 'Protéger les autres'],
  age: 25,
  species: 'Rosegold Squirrel',
  gender: 'Masculine',
  tier: '???',
  nicknames: ['Golden Blur'],
  titles: ['Sunstride Guild Leader'],
  pronouns: 'He/Him',
  nationality: 'Botanian',
  origin: 'Universe 74 - Planet Lum - Edrimore - New Midland - Botania - Rosewood Bosquet',

  hairColor: 'none',
  eyeColor: 'Black',
  skinColor: 'Gold',
  height: '114cm',
  weight: '25kg',
  bodyType: 'Slim',

  birthDate: '07/09/47007',
  deathDate: 'none',
  lifespan: '195 years',
  subspecies: 'Regaliscuridae',
  race: 'New Midlandic Ancestry',
  sex: 'Male',
  generation: 'Gen Φ',
  maturity: 'Pre-Teen',

  rank: 'Guildleader',
  category: 'Offensive Fighter',
  type: 'Speedster',
  subtype: 'Chaos Energy Manipulator',
  class: 'Chaser',
  faction: 'Sunstride Guild',
  alignment: '???',
  stats: {
    striking_strength: 0,
    attack_potency: 620000,
    durability: 45000,
    endurance: 350000,
    combat_speed: 61000,
    general_intelligence: 48000
  },
  personality: {
    determination: 138, // Base [71] (dépasse 100 : affiché au-delà de la barre)
    aggressiveness: 52, // Base [52]
  },
  history:
    "???",
  relationships: [{}],
  /*relationships: [
    { with: 'kael', type: 'Alliée', description: 'Ancien partenaire de patrouille, devenu un allié de confiance malgré leurs désaccords.' },
    { with: 'serov', type: 'Ennemie', description: 'Serov a orchestré les expériences qui ont tué son mentor.' },
    { with: 'mira', type: 'Contact', description: 'Lui achète des informations sur les mouvements de La Faille.' },
  ],*/
  locations: ['chaos-gadget', 'titanic-monarch', 'rosewood-bosquet'],
  objects: ['black-chaos-emerald', 'golden-hourglass'],
  abilities: [
    {
      id: 'forward_spindash',
      tags: ['Offensive'],
      range: '???',
      power: '???',
      details:
        'Pecan curls into a ball and releases',
      drawbacks: ['Is long to charge', 'Exposes to danger'],
      advantages: ['Useful against direct targets', 'Fast after launch'],
      combos: [{}],
      /*combos: [
        { with: 'kael', text: 'Aveugle l’ennemi d’un flash, puis Kael frappe dans l’angle mort créé.' },
        { with: null, text: 'Un flash suivi d’une téléportation derrière la cible pour une attaque surprise.' },
      ],*/
    },
  ],
  arcs: [
    {
      id: 'faille',
      title: 'L’ouverture de La Faille',
      dateLabel: 'An 0',
      summary: 'Le jour où un laboratoire a déchiré le ciel et emporté Aria dans une autre dimension.',
      steps: [
        { id: 'f1', dateLabel: 'An 0', kind: 'scene', title: 'Témoin de l’expérience', description: 'Aria patrouille près du laboratoire lorsque la lumière éclate.' },
        { id: 'f2', dateLabel: 'An 0', kind: 'voyage', title: 'Traversée du voile', description: 'Emportée par le flux, elle atterrit dans un monde couvert de cristaux.' },
        { id: 'f3', dateLabel: 'An 0', kind: 'combat', result: 'Victoire', title: 'Premier affrontement', description: 'Elle repousse une meute de créatures avant de trouver un chemin de retour.' },
      ],
    },
    {
      id: 'neo',
      title: 'Défense de Néo-Kyrin',
      dateLabel: 'An 6',
      summary: 'Une défense désespérée de la capitale, contre les créatures et les mercenaires de Serov.',
      steps: [
        { id: 'n1', dateLabel: 'An 6', kind: 'scene', title: 'Alerte générale', description: 'Les sirènes retentissent dans toute la ville.' },
        { id: 'n2', dateLabel: 'An 6', kind: 'combat', result: 'Victoire partielle', title: 'Affrontement avec les mercenaires', description: 'Plusieurs quartiers sont sauvés, d’autres sont détruits.' },
        { id: 'n3', dateLabel: 'An 6', kind: 'combat', result: 'Interrompu', title: 'Duel contre Serov', description: 'Serov s’échappe par une faille avant la fin du combat.' },
      ],
    },
  ],
  forms: [
    {
      id: 'chaos',
      name: 'Chaos Form',
      subtitle: 'Surcharge d’énergie primordiale',
      unlock: 'Obtenue en absorbant l’Émeraude Noire pendant la défense de Néo-Kyrin.',
      acquiredLabel: 'An 6',
      description: 'Pecan s’enveloppe d’une aura noire et dorée. Sa vitesse dépasse ses limites, mais chaque seconde consomme ses réserves de chaos.',
      colors: ['#7b2cff', '#f5b942'],
      tier: '9-C',
      stats: {
        striking_strength: 0,
        attack_potency: 4800000,
        durability: 180000,
        endurance: 900000,
        combat_speed: 240000,
        general_intelligence: 48000
      },
      abilities: [
        {
          id: 'chaos_surge',
          tags: ['Offensive'],
          range: 'Quelques mètres autour de Pecan',
          power: 'Élevée',
          details: 'Pecan libère une onde de chaos qui déforme l’espace autour de lui et frappe tout ce qui s’y trouve.',
          drawbacks: ['Consomme les réserves en quelques secondes', 'Attire les créatures de La Faille'],
          advantages: ['Touche plusieurs cibles', 'Ignore une partie des défenses légères'],
          combos: [{ with: null, text: 'Une onde suivie d’une déchirure pour frapper par surprise.' }],
        },
        {
          id: 'chaos_warp',
          tags: ['Mobilité'],
          range: 'Jusqu’à 500 mètres',
          power: 'Moyenne',
          details: 'Pecan ouvre une déchirure brève, s’y engouffre et ressort derrière sa cible.',
          drawbacks: ['Laisse une trace visible', 'Impossible à travers un mur épais'],
          advantages: ['Quasi instantanée', 'Permet de frapper dans l’angle mort'],
          combos: [],
        },
      ],
      combatTree: {
        start: 'debut',
        nodes: [
          { id: 'debut', text: 'La forme Chaos est active. Pecan dispose de quelques secondes avant l’épuisement.', branches: [
            { if: 'Si l’adversaire est à distance', next: 'onde' },
            { if: 'Si l’adversaire est au contact', next: 'proche' },
          ] },
          { id: 'onde', text: 'Une cible éloignée reste dans la ligne de l’onde.', abilities: ['chaos_surge'], outcome: 'Lancer l’onde de chaos, puis se replier.' },
          { id: 'proche', text: 'Au contact, la vitesse de Pecan décide de tout.', branches: [
            { if: 'Si ses réserves dépassent la moitié', next: 'warp' },
            { if: 'Si ses réserves sont faibles', next: 'retour' },
          ] },
          { id: 'warp', text: 'Les réserves permettent une déchirure.', abilities: ['chaos_warp'], outcome: 'Se téléporter derrière la cible et frapper avant qu’elle ne réagisse.' },
          { id: 'retour', text: 'Les réserves baissent. Pecan doit quitter la forme.', outcome: 'Revenir à la Base Form pour récupérer.' },
        ],
      },
    },
    {
      id: 'super',
      name: 'Super Form',
      subtitle: '???',
      unlock: '???',
      acquiredLabel: '???',
      description: '???',
      colors: ['#ffaa00', '#5d00ff'],
    }
  ],
  passives: [
    {
      id: 'aura_chaos',
      name: 'Aura de chaos',
      category: 'Énergie',
      summary: 'Une aura instable qui dévie légèrement les projectiles.',
      description: 'En permanence, une fine couche de chaos entoure Pecan. Les projectiles légers sont déviés ; les plus lourds traversent sans effet.',
      mastery: 5,
      always: true,
      trigger: 'Permanent',
      effects: ['Dévie les projectiles légers'],
      limits: ['Inefficace contre les projectiles lourds', 'Consomme un peu d’énergie en continu'],
      links: [{ kind: 'capacite', id: 'chaos_surge' }],
    },
  ],
  skills: [
    {
      id: 'lecture_chaos',
      name: 'Lecture du chaos',
      category: 'Perception',
      summary: 'Sentir les variations d’énergie autour de soi avant qu’elles ne se produisent.',
      mastery: 7,
      ratings: { theoretical: 70, practical: 55, precision: 60, consistency: 58, executionSpeed: 62, efficiency: 50, adaptability: 66, creativity: 60, improvisation: 64, experience: 52 },
      links: [{ kind: 'capacite', id: 'chaos_warp' }],
    },
  ],
  combatTree: {
    start: 'debut',
    nodes: [
      { id: 'debut', text: 'Le combat commence. Pecan évalue la distance et l’état de ses réserves de lumière.', branches: [
        { if: 'Si l’adversaire est à plus de vingt mètres', next: 'loin' },
        { if: 'Si l’adversaire est à portée de bras', next: 'proche' },
        { if: 'Si ses réserves de lumière sont épuisées', next: 'vide' },
      ] },
      { id: 'loin', text: 'L’adversaire reste à distance. Pecan cherche une ligne de vue dégagée.', branches: [
        { if: 'Si la ligne de vue est dégagée', next: 'flash' },
        { if: 'Si un mur ou un obstacle bloque la vue', next: 'contourner' },
      ] },
      { id: 'flash', text: 'Le faisceau aveugle l’ennemi un instant.', abilities: ['lumiere', 'teleport'], outcome: 'Flash de lumière, puis téléportation derrière la cible pour une attaque surprise.' },
      { id: 'contourner', text: 'Un mur épais empêche la téléportation : Pecan doit se déplacer à pied.', branches: [
        { if: 'Si l’adversaire sort de sa couverture', next: 'flash' },
        { if: 'Si l’adversaire reste caché', next: 'attendre' },
      ] },
      { id: 'attendre', text: 'Pecan garde ses réserves pour le moment décisif.', outcome: 'Attendre en silence, sans dépenser de lumière inutilement.' },
      { id: 'proche', text: 'Au corps à corps, Pecan choisit entre attaque directe et repli.', branches: [
        { if: 'Si l’adversaire est seul', next: 'seul' },
        { if: 'Si plusieurs adversaires sont présents', next: 'groupe' },
      ] },
      { id: 'seul', text: 'Pecan peut concentrer la lumière en une décharge directe.', branches: [
        { if: 'Si la cible tient une défense solide', next: 'percer' },
        { if: 'Si la cible est à découvert', next: 'frapper' },
        { if: 'Si Pecan vient d’encaisser une brûlure', next: 'soigner' },
      ] },
      { id: 'percer', text: 'Décharge concentrée contre la défense.', abilities: ['lumiere'], outcome: 'Percer la défense légère avec une décharge concentrée.' },
      { id: 'frapper', text: 'La cible n’a pas le temps de réagir.', abilities: ['teleport'], outcome: 'Se téléporter au contact et frapper avant que la cible ne se protège.' },
      { id: 'soigner', text: 'Une brûlure superficielle ralentit Pecan.', abilities: ['regen', 'lumiere'], outcome: 'Refermer la blessure, puis reprendre la décharge.' },
      { id: 'groupe', text: 'Plusieurs ennemis à la fois : la lumière doit couvrir tout le groupe.', abilities: ['lumiere'], outcome: 'Flash sur l’ensemble du groupe, puis repli.' },
      { id: 'vide', text: 'Sans lumière, les capacités de Pecan sont réduites.', branches: [
        { if: 'Si l’adversaire est déjà blessé', next: 'finir' },
        { if: 'Si l’adversaire est indemne', next: 'fuite' },
      ] },
      { id: 'finir', text: 'Un dernier coup peut suffire.', outcome: 'Porter le coup final au corps à corps.' },
      { id: 'fuite', text: 'Pecan ne peut pas tenir un échange long.', abilities: ['teleport'], outcome: 'Se replier par téléportation, attendre la recharge des réserves et revenir plus tard.' },
    ],
  },
}
