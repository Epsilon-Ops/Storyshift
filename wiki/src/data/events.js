// Événements, histoires et points de vue.
//
// Un événement est vécu par des participants (personnages). Chaque participant a son propre point de vue
// (`povs`) : la même scène peut être perçue, et vécue, très différemment selon la personne.
// Une histoire regroupe des événements dans une saga ; son début et sa fin sont le premier et le dernier événement.
//
// Champs d’un événement :
//   id, title, dateLabel, year (tri), kind ('majeur' | 'combat' | 'scene' | 'voyage'), scale, description
//   locations : ids de lieux ; participants : ids de personnages ; objects : ids d’objets
//   opponent  : (combat) { name, characterId? } — l’adversaire du combat
//   povs      : { [idPersonnage | 'neutre']: point de vue }
//
// Point de vue (champs selon le type) :
//   perspective, mental, objective, reached (objectif atteint), status (état final)
//   combat : relation, context, equipment[], form, environment, constraints[], result
//   voyage : location (id de lieu), means[], description

export const SAGAS = [
  { id: 'sega', label: 'Timeline SEGA' },
  { id: 'mindscape', label: 'Timeline Mindscape' },
]

export const KINDS = {
  majeur: { label: 'Événement majeur', icon: '🌋' },
  combat: { label: 'Combat de boss', icon: '⚔️' },
  scene: { label: 'Scène', icon: '🎬' },
  voyage: { label: 'Voyage / niveau', icon: '🗺️' },
}

// État final possible d’un personnage à la fin d’un événement.
export const STATUS = ['Intact', 'Traumatisé', 'Très blessé', 'Assommé', 'À terre', 'Enfui', 'Sauvé', 'Capturé', 'Mort']

export const STORIES = [
  {
    id: 'sa-dx',
    saga: 'sega',
    title: 'Sonic Adventure DX',
    summary: 'Une flotte engloutit Station Square. Sonic affronte Chaos 0, croise Tails échoué sur la plage, puis part le chercher à travers la Côte d’Émeraude.',
    events: ['sa1', 'sa2', 'sa3', 'sa4'],
  },
  {
    id: 'defense-neo-kyrin',
    saga: 'mindscape',
    title: 'Défense de Néo-Kyrin',
    summary: 'La chute de la Tour Hélios ouvre la voie aux créatures de La Faille, jusqu’à la bataille de la capitale.',
    events: ['chute-helios', 'bataille-neo-kyrin'],
  },
  {
    id: 'faille',
    saga: 'mindscape',
    title: 'Ouverture de La Faille',
    summary: 'Une expérience au laboratoire Serov ouvre une déchirure, et une traversée mène jusqu’au bastion caché de l’autre côté.',
    events: ['ouverture-faille', 'evasion-kael', 'voyage-vers-faille'],
  },
]

export const events = [
  // ---------- Sonic Adventure DX ----------
  {
    id: 'sa1', kind: 'majeur', dateLabel: 'Jour 1', year: 1, scale: 'Urbain',
    title: 'Station Square engloutie',
    description: 'La flotte du Dr. Eggman recouvre Station Square. Les rues se vident, la ville disparaît sous l’ombre des navires.',
    locations: ['station-square'], participants: ['sega_sonic_modern', 'sega_tails_modern'], objects: [],
    povs: {
      sega_sonic_modern: {
        perspective: 'Sonic voit l’ombre de la flotte tomber sur la ville, et comprend qu’il arrive trop tard pour l’empêcher d’atterrir.',
        mental: 'Concentré, inquiet pour la ville', objective: 'Comprendre ce qui se passe', reached: false, status: 'Intact',
      },
      sega_tails_modern: {
        perspective: 'Tails scrute les navires depuis le Tornado et voit les premières lumières s’allumer sur les coques.',
        mental: 'Paniqué', objective: 'Rejoindre Sonic', reached: true, status: 'Intact',
      },
    },
  },
  {
    id: 'sa2', kind: 'combat', dateLabel: 'Jour 1', year: 2, scale: 'Urbain',
    title: 'Modern Sonic contre Chaos 0',
    description: 'Un duel 1 contre 1 classique au cœur des ruines. Sonic remporte le combat face à Chaos 0.',
    locations: ['station-square'], participants: ['sega_sonic_modern'], objects: [],
    opponent: { name: 'Chaos 0' },
    povs: {
      sega_sonic_modern: {
        perspective: 'Sonic ne voit d’abord qu’une masse d’énergie ; puis la créature s’arrête, comme si elle l’attendait.',
        relation: 'Ennemi : Chaos 0 a déjà dévasté la ville sous ses yeux',
        context: 'La créature s’est élevée au-dessus des ruines. Sonic doit la faire tomber avant qu’elle n’atteigne le centre.',
        objective: 'Stopper Chaos 0', reached: true,
        equipment: ['Chaussures à réaction'], form: 'Forme de base', environment: 'Ruines urbaines',
        constraints: ['Ville en ruines', 'Pas d’aide extérieure'],
        mental: 'Déterminé', result: 'Victoire en duel 1 contre 1 classique', status: 'Très blessé',
      },
    },
  },
  {
    id: 'sa3', kind: 'scene', dateLabel: 'Jour 2', year: 3, scale: 'Local',
    title: 'Tails s’écrase sur la plage',
    description: 'En pleine course, Sonic croise Modern Tails dont l’appareil s’écrase sur le sable.',
    locations: ['emerald-coast'], participants: ['sega_sonic_modern', 'sega_tails_modern'], objects: [],
    povs: {
      sega_sonic_modern: {
        perspective: 'Sonic entend le bruit du moteur avant de voir le Tornado perdre son altitude au-dessus de la plage.',
        mental: 'Soulagé de retrouver quelqu’un, inquiet pour lui', objective: 'Aider Tails', reached: true, status: 'Intact',
      },
      sega_tails_modern: {
        perspective: 'Le Tornado perd de l’altitude. Tails n’a que quelques secondes pour se poser, et il les utilise.',
        mental: 'Terrifié, puis rassuré', objective: 'Se poser sans se tuer', reached: false, status: 'À terre',
      },
    },
  },
  {
    id: 'sa4', kind: 'voyage', dateLabel: 'Jour 2', year: 4, scale: 'Régional',
    title: 'Stage : Côte d’Émeraude',
    description: 'Objectif : retrouver Tails. Sonic traverse falaises et ruines de la Côte d’Émeraude avant que la flotte ne prenne le contrôle du littoral.',
    locations: ['emerald-coast'], participants: ['sega_sonic_modern', 'sega_tails_modern'], objects: [],
    povs: {
      sega_sonic_modern: {
        location: 'emerald-coast',
        means: ['Course à pied', 'Sauts entre les falaises', 'Anneaux'],
        description: 'Un littoral de falaises et de ruines. Sonic suit les traces de Tails à travers le sable.',
        mental: 'Motivé, en quête de Tails', objective: 'Retrouver Tails', reached: true, status: 'Intact',
      },
      sega_tails_modern: {
        location: 'ruines-cote',
        means: ['Attente dans les ruines'],
        description: 'Tails attend dans les ruines, en réparant ce qu’il peut du Tornado.',
        mental: 'Soulagé, en colère contre lui-même', objective: 'Être retrouvé', reached: true, status: 'Sauvé',
      },
    },
  },

  // ---------- Défense de Néo-Kyrin ----------
  {
    id: 'chute-helios', kind: 'majeur', dateLabel: 'An -12', year: -12, scale: 'Planétaire',
    title: 'Chute de la Tour Hélios',
    description: 'Une surcharge dans le réacteur de la Tour Hélios provoque l’effondrement d’une partie de Néo-Kyrin. Le bilan humain est lourd, et la faille spatiale apparaît pour la première fois.',
    locations: ['quartier-tour'], participants: ['mindscape_pecan_modern'], objects: [],
    povs: {
      mindscape_pecan_modern: {
        perspective: 'Pecan voit la tour basculer depuis la rue, et comprend que la faille n’est pas un accident.',
        mental: 'Sidéré', objective: 'Mettre les civils à l’abri', reached: true, status: 'Intact',
      },
    },
  },
  {
    id: 'bataille-neo-kyrin', kind: 'combat', dateLabel: 'An 6', year: 6, scale: 'Urbain',
    title: 'Bataille de Néo-Kyrin',
    description: 'Les créatures de La Faille déferlent dans les rues de la capitale. Trois quartiers sont détruits avant la fin des combats.',
    locations: ['neo-kyrin'], participants: ['mindscape_pecan_modern'], objects: ['cristal-echo', 'serum-vital'],
    opponent: { name: 'Créature de La Faille' },
    povs: {
      mindscape_pecan_modern: {
        perspective: 'Pecan voit la créature se nourrir des vibrations de la ville, et comprend qu’elle est attirée par le chaos qu’il porte.',
        relation: 'Aucun lien : créature venue de La Faille',
        context: 'Les créatures ont percé la ligne de défense. Pecan doit les repousser avant qu’elles n’atteignent les quartiers résidentiels.',
        objective: 'Protéger les civils et tenir Néo-Kyrin', reached: true,
        equipment: ['Aucun (pouvoirs seuls)'], form: 'Forme Chaos', environment: 'Rues de Néo-Kyrin',
        constraints: ['Énergie de chaos limitée', 'Civils dans la zone'],
        mental: 'Déterminé mais épuisé', result: 'Victoire : la créature est repoussée dans La Faille', status: 'Très blessé',
      },
    },
  },

  // ---------- Ouverture de La Faille ----------
  {
    id: 'ouverture-faille', kind: 'majeur', dateLabel: 'An 0', year: 0, scale: 'Multi-dimensionnel',
    title: 'Ouverture de La Faille',
    description: 'Serov tente de stabiliser une déchirure dans l’espace-temps depuis son laboratoire. L’expérience réussit partiellement, et la lumière qui en sort emporte Aria dans l’autre dimension.',
    locations: ['salle-experiences'], participants: ['mindscape_pecan_modern'], objects: ['cristal-echo'],
    povs: {
      mindscape_pecan_modern: {
        perspective: 'Pecan sent la pression changer dans la salle, et voit la lumière se refermer sur quelqu’un qu’il ne peut pas atteindre.',
        mental: 'Choqué, impuissant', objective: 'Empêcher la déchirure de s’élargir', reached: false, status: 'Intact',
      },
    },
  },
  {
    id: 'evasion-kael', kind: 'scene', dateLabel: 'An 3', year: 3, scale: 'Local',
    title: 'Évasion de Kael',
    description: 'Kael tue deux gardes avec une lame improvisée, traverse les couloirs scellés du laboratoire et atteint la sortie avant l’activation des protocoles de confinement.',
    locations: ['laboratoire-serov'], participants: [], objects: ['lame-morrow'],
    povs: {
      neutre: {
        perspective: 'Témoignage extérieur : les gardes du laboratoire n’ont rien vu venir.',
        mental: 'Sans émotion particulière', objective: 'Sortir du laboratoire', reached: true, status: 'Intact',
      },
    },
  },
  {
    id: 'voyage-vers-faille', kind: 'voyage', dateLabel: 'An 7', year: 7, scale: 'Interdimensionnel',
    title: 'Traversée vers La Faille',
    description: 'Une traversée à travers la déchirure, avec une mission précise : retrouver Serov dans son bastion caché, de l’autre côté du voile.',
    locations: ['la-faille'], participants: ['mindscape_pecan_modern'], objects: [],
    povs: {
      mindscape_pecan_modern: {
        location: 'ruines-cristal',
        means: ['Déchirure instable', 'Marche sur le cristal'],
        description: 'Les ruines de cristal brillent d’une lumière qui répète les voix. Pecan avance en suivant les vibrations.',
        mental: 'Inquiet, concentré', objective: 'Atteindre le bastion de Serov', reached: true, status: 'Intact',
      },
    },
  },
]

const byId = Object.fromEntries(events.map((e) => [e.id, e]))
export const getEvent = (id) => byId[id]

// Histoire contenant un événement, ou undefined.
export const storyOf = (eventId) => STORIES.find((s) => s.events.includes(eventId))

// Début et fin d’une histoire : premier et dernier événement.
export const storyBounds = (story) => ({
  start: story.events[0],
  end: story.events[story.events.length - 1],
})

// Événements d’un personnage, comme participant.
export const eventsWith = (charId) => events.filter((e) => e.participants.includes(charId))

// Histoires dans lesquelles un personnage apparaît (avec les événements où il est présent).
export const storiesWith = (charId) =>
  STORIES
    .map((s) => ({ ...s, events: s.events.filter((id) => byId[id]?.participants.includes(charId)) }))
    .filter((s) => s.events.length > 0)

// Point de vue d’un personnage sur un événement (ou 'neutre').
export const povFor = (event, key) => event.povs?.[key] ?? null
