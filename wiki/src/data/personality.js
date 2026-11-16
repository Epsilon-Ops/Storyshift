// Traits de personnalité : un spectre de 0 à 100 (pas de 5).
// anchors : repères à 0 / 25 / 50 / 75 / 100 % avec le nom du trait et sa signification.
// colors : dégradé de gauche (0 %) à droite (100 %).
export const PERSONALITY_GROUPS = [
  { id: 'combat', label: 'Combat', description: 'Comment le personnage aborde la confrontation.' },
  { id: 'social', label: 'Social', description: 'Comment il se rapporte aux autres.' },
  { id: 'esprit', label: 'Esprit', description: 'Comment il réfléchit et manœuvre.' },
]

export const PERSONALITY_DEFS = [
  {
    key: 'aggression',
    label: 'Agressivité',
    group: 'combat',
    colors: ['#7e87a8', '#ff5470'],
    anchors: [
      { at: 0, label: 'Pacifiste', desc: 'Évite le conflit et cherche toujours une sortie sans violence.' },
      { at: 25, label: 'Prudent', desc: 'N’attaque qu’en cas de nécessité, après avoir bien évalué la situation.' },
      { at: 50, label: 'Équilibré', desc: 'Frappe quand il le faut, mais sait aussi reculer.' },
      { at: 75, label: 'Combatif', desc: 'Engage volontiers le combat et prend l’initiative.' },
      { at: 100, label: 'Belliqueux', desc: 'Cherche la confrontation et ne recule presque jamais.' },
    ],
  },
  {
    key: 'courage',
    label: 'Courage',
    group: 'combat',
    colors: ['#7e87a8', '#f5b942'],
    anchors: [
      { at: 0, label: 'Craintif', desc: 'Fuit au moindre danger et paralyse sous la pression.' },
      { at: 25, label: 'Précautionneux', desc: 'N’affronte un danger qu’après l’avoir longuement mesuré.' },
      { at: 50, label: 'Mesuré', desc: 'Affronte les dangers réels sans inconscience.' },
      { at: 75, label: 'Vaillant', desc: 'Va au-devant du danger pour protéger les siens.' },
      { at: 100, label: 'Téméraire', desc: 'Ignore le risque et met souvent sa vie en jeu.' },
    ],
  },
  {
    key: 'cunning',
    label: 'Ruse',
    group: 'esprit',
    colors: ['#7c5cff', '#f5b942'],
    anchors: [
      { at: 0, label: 'Naïf', desc: 'Croit ce qu’on lui dit et se laisse facilement manipuler.' },
      { at: 25, label: 'Franc', desc: 'Dit ce qu’il pense et joue rarement un double jeu.' },
      { at: 50, label: 'Pragmatique', desc: 'Adapte sa stratégie aux circonstances, sans calcul à long terme.' },
      { at: 75, label: 'Rusé', desc: 'Anticipe les réactions des autres et prépare ses coups.' },
      { at: 100, label: 'Machiavélique', desc: 'Tout est calcul : manipule, trahit et sacrifie sans hésiter.' },
    ],
  },
  {
    key: 'empathy',
    label: 'Empathie',
    group: 'social',
    colors: ['#ff5470', '#3ddc97'],
    anchors: [
      { at: 0, label: 'Apathique', desc: 'Ne ressent presque rien pour les autres et ignore leur souffrance.' },
      { at: 25, label: 'Distant', desc: 'Comprend les émotions des autres sans vraiment s’en soucier.' },
      { at: 50, label: 'Sensible', desc: 'Remarque la détresse d’autrui et réagit quand on le sollicite.' },
      { at: 75, label: 'Empathique', desc: 'Ressent les émotions d’autrui et adapte son comportement en conséquence.' },
      { at: 100, label: 'Hyperpathique', desc: 'Absorbe la douleur des autres et en est submergé.' },
    ],
  },
]
