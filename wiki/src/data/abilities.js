// Catalogue générique des capacités (nom, icône, résumé).
// Les informations propres à chaque personnage ou forme (portée, défauts, combos...) sont dans characters/<id>.js.
export const ABILITIES = [
  { id: 'forward_spindash', name: 'Forward Spindash', icon: 'sega_sonic', summary: 'The user curls into a ball then launches itself forward' },
  { id: 'teleport', name: 'Téléportation courte', icon: 'star', summary: 'Se déplacer instantanément sur une courte distance.' },
  { id: 'regen', name: 'Régénération partielle', icon: 'heart', summary: 'Refermer les blessures superficielles plus vite que la normale.' },
  { id: 'lame', name: 'Maîtrise de la lame', icon: 'sword', summary: 'Combattre au corps à corps avec une arme tranchante.' },
  { id: 'sens', name: 'Sens du danger', icon: 'eye', summary: 'Pressentir les attaques et les pièges avant qu’ils ne se produisent.' },
  { id: 'endurance', name: 'Endurance hors normes', icon: 'shield', summary: 'Tenir les efforts et les blessures bien au-delà de la moyenne.' },
  { id: 'ingenierie', name: 'Ingénierie dimensionnelle', icon: 'flask', summary: 'Concevoir et stabiliser des déchirures dans l’espace.' },
  { id: 'controle', name: 'Contrôle des créatures de La Faille', icon: 'star', summary: 'Imposer sa volonté aux créatures issues de La Faille.' },
  { id: 'reseau', name: 'Réseau d’informateurs', icon: 'eye', summary: 'Obtenir des renseignements grâce à un réseau de contacts.' },
  { id: 'chaos_surge', name: 'Onde de chaos', icon: 'fire', summary: 'Libérer une onde d’énergie instable qui déforme l’espace autour de l’utilisateur.' },
  { id: 'chaos_warp', name: 'Déchirure de chaos', icon: 'star', summary: 'Ouvrir une brève déchirure pour franchir une distance en un instant.' },
  { id: 'super_dash', name: 'Course invincible', icon: 'bolt', summary: 'Foncer à une vitesse telle que les obstacles ordinaires ne peuvent plus l’arrêter.' },
]

export const getAbility = (id) =>
  ABILITIES.find((a) => a.id === id) ?? { id, name: id, icon: 'unknown', summary: '' }
