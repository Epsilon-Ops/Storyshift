// Arborescence des lieux, du plus vaste au plus petit :
//   Multivers > Univers > Espace / Planète > Océan / Continent > Pays / Paysage > Ville / Zone > Sous-zone > Quartier
// Chaque lieu a un `parent` (null = racine). Les points d’intérêt (`pois`) sont rattachés au lieu le plus bas
// où ils se trouvent : monuments, lieux d’événements, lieux liés à un personnage précis.
//
// Champs :
//   id, name, type (voir TYPES dans pages/LocationsPage.jsx), parent, description
//   characters : ids de personnages liés au lieu ; events : ids d’événements ; objects : ids d’objets
//   pois : [{ id, name, kind: 'Monument' | 'Point d’intérêt', description, characters, events }]

export const locations = [
  // ---------- Multivers Mindscape ----------
  {
    id: 'multivers-mindscape', name: 'Multivers Mindscape', type: 'Multivers', parent: null,
    description: 'Ensemble des univers liés à Mindscape, reliés entre eux par des déchirures instables.',
    characters: [], events: [], objects: [], pois: [],
  },
  {
    id: 'univers-74', name: 'Univers 74', type: 'Univers', parent: 'multivers-mindscape',
    description: 'Univers d’origine de Pecan, aux lois physiques stables. Éryos en est la planète principale.',
    characters: ['mindscape_pecan_modern'], events: [], objects: [], pois: [],
  },
  {
    id: 'la-faille', name: 'La Faille', type: 'Univers', parent: 'multivers-mindscape',
    description: 'Dimension parallèle instable, accessible par des déchirures dans le tissu de l’espace.',
    characters: [], events: ['ouverture-faille'], objects: ['cristal-echo'], pois: [],
  },
  {
    id: 'espace-eryos', name: 'Espace d’Éryos', type: 'Espace', parent: 'univers-74',
    description: 'Le vide autour d’Éryos : ceintures de débris, stations orbitales et routes de navigation.',
    characters: [], events: ['chute-helios'], objects: [], pois: [],
  },
  {
    id: 'eryos', name: 'Planète Éryos', type: 'Planète', parent: 'univers-74',
    description: 'Monde tempéré couvert de mégapoles, berceau des conflits entre la Garde et les laboratoires privés.',
    characters: [], events: ['bataille-neo-kyrin'], objects: [], pois: [],
  },
  {
    id: 'ocean-eryen', name: 'Océan Éryen', type: 'Océan', parent: 'eryos',
    description: 'Océan qui sépare le continent septentrional du continent austral. Ses tempêtes ralentissent les convois.',
    characters: [], events: [], objects: [], pois: [],
  },
  {
    id: 'continent-septentrional', name: 'Continent Septentrional', type: 'Continent', parent: 'eryos',
    description: 'Le nord d’Éryos : mégapoles, tours énergétiques et quartiers gouvernementaux.',
    characters: [], events: [], objects: [], pois: [],
  },
  {
    id: 'continent-austral', name: 'Continent Austral', type: 'Continent', parent: 'eryos',
    description: 'Le sud d’Éryos : zones industrielles, forêts de cristal et laboratoires isolés.',
    characters: [], events: [], objects: [], pois: [],
  },
  {
    id: 'pays-kyrin', name: 'Fédération Kyrin', type: 'Pays', parent: 'continent-septentrional',
    description: 'État fédéral qui administre les mégapoles du nord.',
    characters: [], events: [], objects: [], pois: [],
  },
  {
    id: 'plaines-cendres', name: 'Plaines de Cendre', type: 'Paysage', parent: 'continent-septentrional',
    description: 'Plaines grises couvertes de cendres, restes d’anciens incendies industriels.',
    characters: [], events: [], objects: [], pois: [],
  },
  {
    id: 'neo-kyrin', name: 'Néo-Kyrin', type: 'Ville', parent: 'pays-kyrin',
    description: 'Capitale verticale de 40 millions d’habitants, bâtie autour de la Tour Hélios.',
    characters: ['mindscape_pecan_modern'], events: ['bataille-neo-kyrin'], objects: [], pois: [],
  },
  {
    id: 'quartier-tour', name: 'Quartier de la Tour', type: 'Quartier', parent: 'neo-kyrin',
    description: 'Quartier des bureaux et des relais énergétiques, dominé par la Tour Hélios.',
    characters: [], events: ['chute-helios'], objects: [],
    pois: [
      {
        id: 'tour-helios', name: 'Tour Hélios', kind: 'Monument',
        description: 'Gratte-ciel de 900 mètres qui servait de relais énergétique. Partiellement détruit lors de sa chute.',
        characters: ['mindscape_pecan_modern'], events: ['chute-helios'],
      },
    ],
  },
  {
    id: 'quartier-ouest', name: 'Quartier Ouest', type: 'Quartier', parent: 'neo-kyrin',
    description: 'Quartier résidentiel aux rues étroites, longé par le réseau de trains suspendus.',
    characters: [], events: [], objects: [], pois: [],
  },
  {
    id: 'zone-industrielle', name: 'Zone industrielle', type: 'Zone', parent: 'continent-austral',
    description: 'Ateliers, entrepôts et cheminées. Lieu de nombreux accidents de production.',
    characters: [], events: [], objects: [], pois: [],
  },
  {
    id: 'laboratoire-serov', name: 'Laboratoire Serov', type: 'Sous-zone', parent: 'zone-industrielle',
    description: 'Installation souterraine isolée où Kael a été détenu. Les salles d’expérience sont toujours scellées.',
    characters: [], events: ['ouverture-faille', 'evasion-kael'], objects: [],
    pois: [
      {
        id: 'salle-experiences', name: 'Salle d’expériences', kind: 'Point d’intérêt',
        description: 'La salle où les premières déchirures ont été mesurées. Les murs portent encore des traces de brûlure.',
        characters: [], events: ['ouverture-faille'],
      },
    ],
  },
  {
    id: 'ruines-cristal', name: 'Ruines de cristal', type: 'Zone', parent: 'la-faille',
    description: 'Vestiges d’une civilisation disparue, figés dans un cristal lumineux.',
    characters: [], events: [], objects: ['cristal-echo'],
    pois: [
      {
        id: 'cristal-echo-poi', name: 'Cristal d’Écho', kind: 'Point d’intérêt',
        description: 'Le cristal qui répète les voix qui l’approchent, même longtemps après leur départ.',
        characters: ['mindscape_pecan_modern'], events: [],
      },
    ],
  },

  // ---------- Multivers Sega ----------
  {
    id: 'multivers-sega', name: 'Multivers Sega', type: 'Multivers', parent: null,
    description: 'Ensemble des dimensions où vivent Sonic et ses amis.',
    characters: [], events: [], objects: [], pois: [],
  },
  {
    id: 'dimension-mobius', name: 'Dimension Mobius', type: 'Univers', parent: 'multivers-sega',
    description: 'Univers où vivent Sonic et ses amis. Une seule planète habitée, Mobius, aux paysages variés.',
    characters: ['sega_sonic_modern', 'sega_tails_modern'], events: [], objects: [], pois: [],
  },
  {
    id: 'orbite-mobius', name: 'Orbite de Mobius', type: 'Espace', parent: 'dimension-mobius',
    description: 'Anneaux de débris et satellites qui gravitent autour de Mobius.',
    characters: [], events: [], objects: [], pois: [],
  },
  {
    id: 'mobius', name: 'Planète Mobius', type: 'Planète', parent: 'dimension-mobius',
    description: 'Planète tempérée de mers, de déserts et de cités modernes.',
    characters: [], events: [], objects: [], pois: [],
  },
  {
    id: 'mer-centrale', name: 'Mer Centrale', type: 'Océan', parent: 'mobius',
    description: 'Mer intérieure qui baigne les côtes de Station Square.',
    characters: [], events: [], objects: [], pois: [],
  },
  {
    id: 'continent-central', name: 'Continent Central', type: 'Continent', parent: 'mobius',
    description: 'Le plus peuplé de Mobius, reliant les grandes cités aux littoraux sauvages.',
    characters: [], events: [], objects: [], pois: [],
  },
  {
    id: 'pays-central', name: 'Royaume Central', type: 'Pays', parent: 'continent-central',
    description: 'Pays des grandes villes et des routes commerciales.',
    characters: [], events: [], objects: [], pois: [],
  },
  {
    id: 'station-square', name: 'Station Square', type: 'Ville', parent: 'pays-central',
    description: 'Métropole côtière, engloutie sous la flotte du Dr. Eggman dans Sonic Adventure DX.',
    characters: ['sega_sonic_modern', 'sega_tails_modern'], events: [], objects: [],
    pois: [],
  },
  {
    id: 'quartier-port', name: 'Quartier du Port', type: 'Quartier', parent: 'station-square',
    description: 'Docks et entrepôts en bord de mer, où la flotte a pris pied en premier.',
    characters: ['sega_sonic_modern'], events: [], objects: [], pois: [],
  },
  {
    id: 'quartier-centre', name: 'Centre-ville', type: 'Quartier', parent: 'station-square',
    description: 'Le cœur de Station Square : avenues, gratte-ciel et places publiques.',
    characters: [], events: [], objects: [],
    pois: [
      {
        id: 'pont-station-square', name: 'Pont de Station Square', kind: 'Monument',
        description: 'Le pont qui relie le centre au port. Sonic y passe presque chaque jour.',
        characters: ['sega_sonic_modern', 'sega_tails_modern'], events: [],
      },
    ],
  },
  {
    id: 'paysage-cotier', name: 'Littoral', type: 'Paysage', parent: 'continent-central',
    description: 'Côtes de falaises et de dunes, bordées par la Mer Centrale.',
    characters: [], events: [], objects: [], pois: [],
  },
  {
    id: 'emerald-coast', name: 'Côte d’Émeraude', type: 'Zone', parent: 'paysage-cotier',
    description: 'Littoral de falaises et de ruines où Tails s’écrase. Stage de l’histoire Sonic Adventure DX.',
    characters: ['sega_sonic_modern', 'sega_tails_modern'], events: [], objects: [], pois: [],
  },
  {
    id: 'falaises-est', name: 'Falaises de l’Est', type: 'Sous-zone', parent: 'emerald-coast',
    description: 'Falaises battues par le vent. Le chemin y est étroit, surtout à marée haute.',
    characters: ['sega_sonic_modern'], events: [], objects: [], pois: [],
  },
  {
    id: 'ruines-cote', name: 'Ruines de la côte', type: 'Sous-zone', parent: 'emerald-coast',
    description: 'Vestiges d’un temple au bord de la mer, envahis par la végétation.',
    characters: ['sega_tails_modern'], events: [], objects: [],
    pois: [
      {
        id: 'autel-ruines', name: 'Autel des ruines', kind: 'Point d’intérêt',
        description: 'Un autel couvert de symboles, où Tails a trouvé la première pièce de son appareil.',
        characters: ['sega_tails_modern', 'sega_sonic_modern'], events: [],
      },
    ],
  },
]
