// Catalogue générique des capacités (nom, icône, résumé).
// Les informations propres à chaque personnage (portée, défauts, combos...) sont dans characters.js.
export const ABILITIES = [
  { id: 'lumiere', name: 'Manipulation de la lumière', icon: 'bolt', summary: 'Canaliser et projeter les flux lumineux issus de La Faille.' },
  { id: 'teleport', name: 'Téléportation courte', icon: 'star', summary: 'Se déplacer instantanément sur une courte distance.' },
  { id: 'regen', name: 'Régénération partielle', icon: 'heart', summary: 'Refermer les blessures superficielles plus vite que la normale.' },
  { id: 'lame', name: 'Maîtrise de la lame', icon: 'sword', summary: 'Combattre au corps à corps avec une arme tranchante.' },
  { id: 'sens', name: 'Sens du danger', icon: 'eye', summary: 'Pressentir les attaques et les pièges avant qu’ils ne se produisent.' },
  { id: 'endurance', name: 'Endurance hors normes', icon: 'shield', summary: 'Tenir les efforts et les blessures bien au-delà de la moyenne.' },
  { id: 'ingenierie', name: 'Ingénierie dimensionnelle', icon: 'flask', summary: 'Concevoir et stabiliser des déchirures dans l’espace.' },
  { id: 'controle', name: 'Contrôle des créatures de La Faille', icon: 'star', summary: 'Imposer sa volonté aux créatures issues de La Faille.' },
  { id: 'reseau', name: 'Réseau d’informateurs', icon: 'eye', summary: 'Obtenir des renseignements grâce à un réseau de contacts.' },
]

export const getAbility = (id) =>
  ABILITIES.find((a) => a.id === id) ?? { id, name: id, icon: 'unknown', summary: '' }
