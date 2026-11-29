// kind : 'majeur' | 'combat' | 'scene' | 'voyage' (sert au filtre et à la couleur).

import { characters } from "../characters";

// scale : portée de l'événement. year : tri chronologique.
export const events = [
  {
    id: 'chute-helios',
    kind: 'majeur',
    dateLabel: 'An -12',
    year: -12,
    scale: 'Planétaire',
    title: 'Chute de la Tour Hélios',
    description:
      "Une surcharge dans le réacteur de la Tour Hélios provoque l'effondrement d'une partie de Néo-Kyrin. Le bilan humain est lourd, et la faille spatiale apparaît pour la première fois.",
    locations: ['tour-helios', 'neo-kyrin', 'eryos'],
    characters: [],
    // characters: ['serov'],
    objects: [],
  },
  {
    id: 'ouverture-faille',
    kind: 'majeur',
    dateLabel: 'An 0',
    year: 0,
    scale: 'Multi-dimensionnel',
    title: 'Ouverture de La Faille',
    description:
      "Serov tente de stabiliser une déchirure dans l'espace-temps depuis son laboratoire. L'expérience réussit partiellement, et la lumière qui en sort emporte Aria dans l'autre dimension.",
    locations: ['laboratoire-serov', 'la-faille'],
    characters: [],
    // characters: ['serov', 'pecan'],
    objects: ['cristal-echo'],
  },
  {
    id: 'evasion-kael',
    kind: 'scene',
    dateLabel: 'An 3',
    year: 3,
    scale: 'Local',
    title: 'Évasion de Kael',
    description:
      "Kael tue deux gardes avec une lame improvisée, traverse les couloirs scellés du laboratoire et atteint la sortie avant l'activation des protocoles de confinement.",
    locations: ['laboratoire-serov'],
    characters: [],
    // characters: ['kael', 'serov'],
    objects: ['lame-morrow'],
  },
  {
    id: 'bataille-neo-kyrin',
    kind: 'combat',
    dateLabel: 'An 6',
    year: 6,
    scale: 'Urbain',
    title: 'Bataille de Néo-Kyrin',
    description:
      "Aria, Kael et une escouade de la Garde affrontent les créatures de La Faille et les mercenaires de Serov dans les rues de la capitale. Trois quartiers sont détruits avant la fin des combats.",
    locations: ['neo-kyrin'],
    characters: [],
    // characters: ['pecan', 'kael', 'serov'],
    objects: ['cristal-echo', 'serum-vital'],
  },
  {
    id: 'voyage-vers-faille',
    kind: 'voyage',
    dateLabel: 'An 7',
    year: 7,
    scale: 'Interdimensionnel',
    title: 'Traversée vers La Faille',
    description:
      "Aria et Kael traversent la déchirure avec une mission précise : retrouver Serov dans son bastion caché, de l'autre côté du voile.",
    locations: ['la-faille'],
    characters: [],
    //characters: ['pecan', 'kael'],
    objects: [],
  },
]
