// Personality traits: a spectrum from 0 to 100 (in increments of 5).
// anchors: milestones at 0 / 25 / 50 / 75 / 100% with the trait name and its meaning.
// colors: gradient from left (0%) to right (100%).
// Échelle : la barre va de 0 à 100. Une valeur peut dépasser 100 (ex. 117) : le repère affiché est alors
// le dernier seuil atteint (ex. 117 atteint le seuil 105). Un repère sans texte (« {} ») est signalé « à rédiger ».
export const PERSONALITY_GROUPS = [
  { id: 'combat', label: 'Combat', description: 'How the character approaches confrontation and conflict.' },
  { id: 'social', label: 'Social', description: 'How the character relates to and interacts with others.' },
  { id: 'mind', label: 'Mind', description: 'How the character thinks, adapts, and maneuvers mentally.' },
  { id: 'personal', label: 'Personal', description: 'Internal drive, self-management, and personal temperament.' },
  { id: 'moral', label: 'Moral', description: 'Ethical values, principles, and treatment of others.' },
  { id: 'behavior', label: 'Behavior', description: 'Actions, habits, conduct, and patterns of behavior.' },
]

export const PERSONALITY_DEFS = [
  // COMBAT ----------------------------------------------
  { // Indecisiveness VS Obstinacy
    key: 'determination',
    label: 'Determination',
    group: 'combat',
    colors: ['#808080', '#FF0000'],
    anchors: [
      { at: 0, label: 'Complete Indecisiveness', desc: 'Almost incapable of making decisions independently. Constantly doubts personal judgment, avoids responsibility for choices, and may become paralyzed even by simple decisions.' },
      { at: 15, label: 'Severe Hesitation', desc: 'Frequently changes their mind, struggles to commit to plans, and relies heavily on other people’s opinions. Fear of making the wrong choice often outweighs the desire to move forward.' },
      { at: 25, label: 'Strong Indecisiveness', desc: 'Struggles to commit to important decisions. Frequently postpones choices, overthinks possible outcomes, and prefers to let circumstances decide on their behalf.' },
      { at: 35, label: 'Noticeable Hesitation', desc: 'Can make decisions but frequently second-guesses them. May abandon promising opportunities because of uncertainty or fear of failure.' },
      { at: 45, label: 'Mild Indecisiveness', desc: 'Usually capable of committing, but may hesitate when facing uncertainty, conflicting options, or potential consequences.' },
      { at: 50, label: 'Moderate Determination', desc: 'Can make decisions and pursue goals while remaining flexible. Understands that some decisions require commitment and others require reconsideration.' },
      { at: 65, label: 'Stable Determination', desc: 'Generally confident in personal decisions. Willingly overcomes obstacles, maintains motivation, and does not abandon goals simply because they become difficult.' },
      { at: 75, label: 'Strong Determination', desc: 'Very persistent and disciplined. Takes commitments seriously, tolerates setbacks, and is willing to make sacrifices to achieve important objectives. May occasionally struggle to recognize when a different approach would be better.' },
      { at: 82, label: 'Emerging Obstinacy', desc: 'Strongly attached to personal decisions. Reluctant to change direction, even when presented with reasonable alternatives. May interpret disagreement as a challenge to their judgment.' },
      { at: 88, label: 'Pronounced Obstinacy', desc: 'Becomes increasingly resistant to criticism and outside influence. Continues pursuing objectives despite mounting difficulties, sometimes overlooking the costs of persistence. Can struggle to acknowledge mistakes and may prioritize proving a point over achieving the best outcome.' },
      { at: 97, label: 'Extreme Obstinacy', desc: 'Personal convictions become exceptionally rigid. Almost impossible to persuade once a decision has been made. May disregard contradictory evidence, reject compromises, and continue pursuing unsuccessful objectives simply because abandoning them feels unacceptable. Being right becomes more important than finding the right solution.' },
      { at: 105, label: 'Delusional Stubbornness', desc: 'Changing one\'s mind is practically unthinkable. Even overwhelming evidence is dismissed or rationalized. The individual may sacrifice relationships, opportunities, and personal well-being rather than acknowledge that a decision was wrong.' },
      { at: 118, label: 'Fanatical Stubbornness', desc: 'A particular goal, belief, or decision becomes central to the individual\'s identity. Any opposition is perceived as something that must be defeated. Personal judgment becomes increasingly disconnected from external reality.' },
      { at: 138, label: 'Absolute Stubbornness', desc: 'No meaningful capacity for compromise or reconsideration remains in the relevant area. The individual continues following their convictions regardless of consequences, even when doing so is clearly self-destructive.' },
    ],
  },
  // COMBAT ----------------------------------------------
  { // Passivity VS Berserking
    key: 'aggressiveness',
    label: 'Aggressiveness',
    group: 'combat',
    colors: ['#131111', '#4e0000'],
    anchors: [
      { at: 0, label: 'Complete Passivity', desc: 'Almost entirely incapable of displaying aggression, even when facing direct threats or serious provocation. Avoids confrontation at all costs, rarely defends personal interests, and may submit to others regardless of how unreasonable their demands are.' },
      { at: 15, label: 'Extreme Passivity', desc: 'Strongly avoids conflict and confrontation. Rarely expresses anger, resists aggression, or challenges hostile behavior. May tolerate significant mistreatment rather than risk escalating a situation.' },
      { at: 25, label: 'Strong Passivity', desc: 'Generally reluctant to engage in confrontation. Prefers withdrawal, compromise, or appeasement over assertive responses. Often suppresses frustration and struggles to stand up for personal boundaries.' },
      { at: 35, label: 'Noticeable Restraint', desc: 'Usually avoids aggressive behavior but can become confrontational when sufficiently provoked. Tends to de-escalate disagreements and may struggle to respond firmly to intimidation or hostility.' },
      { at: 45, label: 'Mild Passivity', desc: 'Generally calm and non-confrontational. Can defend personal interests when necessary but usually prefers peaceful solutions. May occasionally hesitate to express anger or respond to provocation.' },
      { at: 50, label: 'Moderate Aggressiveness', desc: 'Displays a balanced level of aggression. Can remain peaceful and cooperative while being capable of confrontation when circumstances demand it. Understands the difference between necessary assertiveness and unnecessary hostility.' },
      { at: 65, label: 'Assertive Aggressiveness', desc: 'Comfortable confronting opposition and defending personal interests. Responds firmly to threats, challenges, and provocation. Willing to use intimidation or force when considered necessary, but generally retains emotional control.' },
      { at: 75, label: 'Strong Aggressiveness', desc: 'Highly confrontational and competitive. Rarely backs down from challenges and readily responds to hostility with hostility. Displays intense anger when provoked and may prefer direct confrontation over negotiation. Usually retains enough self-control to act deliberately.' },
      { at: 82, label: 'Emerging Berserking', desc: 'Increasingly prone to emotional escalation and aggressive reactions. Provocation can trigger disproportionate anger, making it difficult to disengage from confrontations. May become fixated on retaliation rather than resolving the original conflict.' },
      { at: 88, label: 'Pronounced Berserking', desc: 'Frequently struggles to control aggressive impulses once anger takes hold. Can become excessively hostile, intimidating, and destructive during confrontations. Rational judgment deteriorates under emotional pressure, and consequences become less important than expressing aggression.' },
      { at: 97, label: 'Extreme Berserking', desc: 'Aggression becomes overwhelming and exceptionally difficult to regulate. Minor provocations may trigger explosive reactions. The individual may disregard personal safety, social consequences, and the well-being of others while consumed by anger. De-escalation becomes extremely difficult once an aggressive episode begins.' },
      { at: 105, label: 'Uncontrollable Rage', desc: 'Aggressive impulses almost completely overwhelm rational restraint during episodes of anger. The individual may lose awareness of proportionality, react violently to perceived opposition, and continue escalating conflicts despite severe consequences. Little consideration is given to whether aggression is justified or necessary.' },
      { at: 118, label: 'Frenzied Rage', desc: 'Aggression becomes an all-consuming state during which ordinary emotional and behavioral restraints are largely abandoned. The individual may perceive nearly every obstacle or opposing presence as a threat requiring an aggressive response. Reasoning, negotiation, and self-preservation become severely impaired.' },
      { at: 138, label: 'Absolute Rage', desc: 'Aggression reaches an extreme state of near-total behavioral domination. No meaningful capacity for emotional restraint remains during the relevant episode. The individual continues escalating regardless of danger, consequences, or the possibility of catastrophic harm to themselves or others.' },
    ],
  },
  { // Cowardice VS Recklessness
    key: 'bravery',
    label: 'Bravery',
    group: 'combat',
    colors: ['#85845A', '#FF6D00'],
    anchors : [
      {}
    ]
  },
  { // Weakness vs Fanaticism
    key: 'grit',
    label: 'Grit',
    group: 'combat',
    colors: ['#B9AA96', '#6A0DAD'],
    anchors : [
      {}
    ]
  },
  { // Timidity vs Foolhardiness
    key: 'valor',
    label: 'Valor',
    group: 'combat',
    colors: ['#5C6B73', '#D90429'],
    anchors : [
      {}
    ]
  },
  { // Compliance vs Insubordination
    key: 'defiance',
    label: 'Defiance',
    group: 'combat',
    colors: ['#A9A9A9', '#8B0000'],
    anchors : [
      {}
    ]
  },
  { // Apathy vs Ruthlessness
    key: 'competitiveness',
    label: 'Competitiveness',
    group: 'combat',
    colors: ['#778899', '#E63946'],
    anchors : [
      {}
    ]
  },

  // BEHAVIOR ----------------------------------------------
  { // Indulgence VS Rigidity
    key: 'discipline',
    label: 'Discipline',
    group: 'behavior',
    colors: ['#CC5500', '#172A45'],
    anchors : [
      {}
    ]
  },
  { // Succumbing VS Intransigence
    key: 'perseverance',
    label: 'Perseverance',
    group: 'behavior',
    colors: ['#B5A0C9', '#191970'],
    anchors : [
      {}
    ]
  },
  { // Doubt VS Impulsivity
    key: 'instinct',
    label: 'Instinct',
    group: 'behavior',
    colors: ['#82758F', '#FFC400'],
    anchors : [
      {}
    ]
  },
  { // Submissiveness vs Dominance
    key: 'assertiveness',
    label: 'Assertiveness',
    group: 'behavior',
    colors: ['#F4C2D7', '#0000C0'],
    anchors : [
      {}
    ]
  },
  { // Negligence vs Overprotectiveness
    key: 'care',
    label: 'Care',
    group: 'behavior',
    colors: ['#729b98', '#50dda7'],
    anchors : [
      {}
    ]
  },
  { // Sloth vs Workaholism
    key: 'diligence',
    label: 'Diligence',
    group: 'behavior',
    colors: ['#8D8741', '#2B2D42'],
    anchors : [
      {}
    ]
  },
  { // Carelessness vs Perfectionism
    key: 'meticulousness',
    label: 'Meticulousness',
    group: 'behavior',
    colors: ['#BC8F8F', '#003566'],
    anchors : [
      {}
    ]
  },
  { // Irresponsibility vs Obsessiveness
    key: 'conscientiousness',
    label: 'Conscientiousness',
    group: 'behavior',
    colors: ['#A39BA8', '#1D3557'],
    anchors : [
      {}
    ]
  },
  { // Fickleness vs Stubbornness
    key: 'steadfastness',
    label: 'Steadfastness',
    group: 'behavior',
    colors: ['#C9ADA7', '#22223B'],
    anchors : [
      {}
    ]
  },
  { // Excess vs Asceticism
    key: 'temperance',
    label: 'Temperance',
    group: 'behavior',
    colors: ['#9B2226', '#94D2BD'],
    anchors : [
      {}
    ]
  },
  { // Panic vs Emotional Numbness
    key: 'composure',
    label: 'Composure',
    group: 'behavior',
    colors: ['#E76F51', '#264653'],
    anchors : [
      {}
    ]
  },
  { // Lethargy vs Mania
    key: 'enthusiasm',
    label: 'Enthusiasm',
    group: 'behavior',
    colors: ['#6C757D', '#FFB703'],
    anchors : [
      {}
    ]
  },
  { // Gravity vs Frivolity
    key: 'playfulness',
    label: 'Playfulness',
    group: 'behavior',
    colors: ['#3D405B', '#F4A261'],
    anchors : [
      {}
    ]
  },
  { // Stagnation vs Rootlessness
    key: 'wanderlust',
    label: 'Wanderlust',
    group: 'behavior',
    colors: ['#582F0E', '#00B4D8'],
    anchors : [
      {}
    ]
  },

  // MORAL ----------------------------------------------
  { // Dastardliness VS Martyrdom 
    key: 'heroism',
    label: 'Heroism',
    group: 'moral',
    colors: ['#686B3C', '#D4AF37'],
    anchors : [
      {}
    ]
  },
  { // Deceitfulness vs Bluntness
    key: 'honesty',
    label: 'Honesty',
    group: 'moral',
    colors: ['#4B3048', '#F4C542'],
    anchors : [
      {}
    ]
  },
  { // Betrayal vs Overdevotion
    key: 'loyalty',
    label: 'Loyalty',
    group: 'moral',
    colors: ['#4B5320', '#C71585'],
    anchors : [
      {}
    ]
  },
  { // Tyranny vs Legalism
    key: 'justice',
    label: 'Justice',
    group: 'moral',
    colors: ['#370617', '#48CAE4'],
    anchors : [
      {}
    ]
  },
  { // Selfishness vs Self-Erasure
    key: 'selflessness',
    label: 'Selflessness',
    group: 'moral',
    colors: ['#540B0E', '#FFF3B0'],
    anchors : [
      {}
    ]
  },
  { // Cruelty vs Enabling
    key: 'kindness',
    label: 'Kindness',
    group: 'moral',
    colors: ['#2B0902', '#FFCAD4'],
    anchors : [
      {}
    ]
  },
  { // Dishonor vs Pridefulness
    key: 'honor',
    label: 'Honor',
    group: 'moral',
    colors: ['#4A4E69', '#C9A227'],
    anchors : [
      {}
    ]
  },
  { // Corruption vs Sanctimony
    key: 'integrity',
    label: 'Integrity',
    group: 'moral',
    colors: ['#3D348B', '#F7B801'],
    anchors : [
      {}
    ]
  },
  { // Bias vs Indecision
    key: 'fairness',
    label: 'Fairness',
    group: 'moral',
    colors: ['#6B2D5C', '#80ED99'],
    anchors : [
      {}
    ]
  },
  { // Depravity vs Prudishness
    key: 'decency',
    label: 'Decency',
    group: 'moral',
    colors: ['#3C096C', '#E0AAFF'],
    anchors : [
      {}
    ]
  },
  { // Vengeance vs Impunity
    key: 'mercy',
    label: 'Mercy',
    group: 'moral',
    colors: ['#6A040F', '#ADE8F4'],
    anchors : [
      {}
    ]
  },
  { // Arrogance vs Self-Deprecation
    key: 'humility',
    label: 'Humility',
    group: 'moral',
    colors: ['#7209B7', '#B8C0FF'],
    anchors : [
      {}
    ]
  },
  { // Bigotry vs Permissiveness
    key: 'tolerance',
    label: 'Tolerance',
    group: 'moral',
    colors: ['#4F000B', '#CE4257'],
    anchors : [
      {}
    ]
  },
  { // Resentment vs Gullibility
    key: 'forgiveness',
    label: 'Forgiveness',
    group: 'moral',
    colors: ['#2D3142', '#EF8354'],
    anchors : [
      {}
    ]
  },

  // SOCIAL ----------------------------------------------
  { // Indifference vs Hyperempathy
    key: 'empathy',
    label: 'Empathy',
    group: 'social',
    colors: ['#607D8B', '#FF6F61'],
    anchors : [
      {}
    ]
  },
  { // Unappealingness vs Manipulativeness
    key: 'charisma',
    label: 'Charisma',
    group: 'social',
    colors: ['#8B7765', '#4f7212'],
    anchors : [
      {}
    ]
  },
  { // Reclusiveness vs. Intrusiveness
    key: 'sociability',
    label: 'Sociability',
    group: 'social',
    colors: ['#708090', '#FF4500'],
    anchors : [
      {}
    ]
  },
  { // Discouragement vs Overpraising
    key: 'encouragment',
    label: 'Encouragment',
    group: 'social',
    colors: ['#395a8b', '#FFB07C'],
    anchors : [
      {}
    ]
  },
  { // Rudeness vs Overformality
    key: 'courtesy',
    label: 'Courtesy',
    group: 'social',
    colors: ['#4e261f', '#6edb25'],
    anchors : [
      {}
    ]
  },
  { // Tactlessness vs Appeasement
    key: 'diplomacy',
    label: 'Diplomacy',
    group: 'social',
    colors: ['#5F0F40', '#0F4C5C'],
    anchors : [
      {}
    ]
  },
  { // Inarticulateness vs Coercion
    key: 'persuasiveness',
    label: 'Persuasiveness',
    group: 'social',
    colors: ['#6D6875', '#B5838D'],
    anchors : [
      {}
    ]
  },
  { // Intimidation vs Overfamiliarity
    key: 'approachability',
    label: 'Approachability',
    group: 'social',
    colors: ['#2B2D42', '#FFD166'],
    anchors : [
      {}
    ]
  },
  { // Obstruction vs Codependency
    key: 'cooperation',
    label: 'Cooperation',
    group: 'social',
    colors: ['#5C4D7D', '#52B788'],
    anchors : [
      {}
    ]
  },
  { // Coldness vs Temptation
    key: 'seductiveness',
    label: 'Seductiveness',
    group: 'social',
    colors: ['#4A5759', '#9E0059'],
    anchors : [
      {}
    ]
  },
  { // Humorlessness vs Buffoonery
    key: 'humor',
    label: 'Humor',
    group: 'social',
    colors: ['#353535', '#F77F00'],
    anchors : [
      {}
    ]
  },
  { // Callousness vs Fragility
    key: 'tenderness',
    label: 'Tenderness',
    group: 'social',
    colors: ['#495057', '#FFAFCC'],
    anchors : [
      {}
    ]
  },

  // PERSONAL ----------------------------------------------
  { // Hate vs Obssession
    key: 'love',
    label: 'Love',
    group: 'personal',
    colors: ['#000000', '#da005b'],
    anchors : [
      {}
    ]
  },
  { // Laziness vs Hunger
    key: 'ambition',
    label: 'Ambition',
    group: 'personal',
    colors: ['#291755', '#580e48'],
    anchors : [
      {}
    ]
  },
  { // Aimlessness vs Fixation
    key: 'determination',
    label: 'Determination',
    group: 'personal',
    colors: ['#6B705C', '#9B2226'],
    anchors : [
      {}
    ]
  },
  { // Cynicism vs Blindness
    key: 'faith',
    label: 'Faith',
    group: 'personal',
    colors: ['#343A40', '#F8F9FA'],
    anchors : [
      {}
    ]
  },
  { // Insecurity vs Hubris
    key: 'confidence',
    label: 'Confidence',
    group: 'personal',
    colors: ['#7F5539', '#E09F3E'],
    anchors : [
      {}
    ]
  },
  { // Despair vs Delusion
    key: 'hope',
    label: 'Hope',
    group: 'personal',
    colors: ['#1B263B', '#90E0EF'],
    anchors : [
      {}
    ]
  },
  { // Dependence vs Isolation
    key: 'independence',
    label: 'Independence',
    group: 'personal',
    colors: ['#9C6644', '#2EC4B6'],
    anchors : [
      {}
    ]
  },
  { // Neglect vs Idolatry
    key: 'devotion',
    label: 'Devotion',
    group: 'personal',
    colors: ['#463F3A', '#D00000'],
    anchors : [
      {}
    ]
  },
  { // Listlessness vs Compulsion
    key: 'motivation',
    label: 'Motivation',
group: 'personal',
colors: ['#5E6472', '#FF9F1C'],
anchors : [
{}
]
},
{ // Coldness vs Consumption
key: 'passion',
label: 'Passion',
group: 'personal',
colors: ['#274C77', '#DC2F02'],
anchors : [
{}
]
},
{ // Self-Doubt vs Megalomania
key: 'self_belief',
label: 'Self-Belief',
group: 'personal',
colors: ['#52796F', '#FFBA08'],
anchors : [
{}
]
},
{ // Vulnerability vs Repression
key: 'stoicism',
label: 'Stoicism',
group: 'personal',
colors: ['#A4AC86', '#333D29'],
anchors : [
{}
]
},
// MIND ----------------------------------------------
// ----------------------------------------------
{ // Naivety vs Deviousness
key: 'cunning',
label: 'Cunning',
group: 'mind',
colors: ['#A8D8B9', '#142cb3'],
anchors : [
{}
]
},
{ // Ignorance vs Voyeurism
key: 'curiosity',
label: 'Curiosity',
group: 'mind',
colors: ['#9e8b56', '#300066'],
anchors : [
{}
]
},
{ // Haste vs Doormatism
key: 'patience',
label: 'Patience',
group: 'mind',
colors: ['#F2E30D', '#d1ffff'],
anchors : [
{}
]
},
{ // Inflexibility vs Conformism
key: 'adaptability',
label: 'Adaptability',
group: 'mind',
colors: ['#7C80DE', '#BB1629'],
anchors : [
{}
]
},
{ // Dogmatism vs Gullibility
key: 'openness',
label: 'Openness',
group: 'mind',
colors: ['#3D5A80', '#98C1D9'],
anchors : [
{}
]
},
{ // Folly vs Detachment
key: 'wisdom',
label: 'Wisdom',
group: 'mind',
colors: ['#774936', '#5E548E'],
anchors : [
{}
]
},
{ // Helplessness vs Expediency
key: 'resourcefulness',
label: 'Resourcefulness',
group: 'mind',
colors: ['#8A817C', '#386641'],
anchors : [
{}
]
},
{ // Rashness vs Paralysis
key: 'prudence',
label: 'Prudence',
group: 'mind',
colors: ['#BC4749', '#6A994E'],
anchors : [
{}
]
},
{ // Derivativeness vs Impracticality
key: 'creativity',
label: 'Creativity',
group: 'mind',
colors: ['#6C757D', '#FF006E'],
anchors : [
{}
]
},
{ // Mundanity vs Alienation
key: 'eccentricity',
label: 'Eccentricity',
group: 'mind',
colors: ['#ADB5BD', '#7209B7'],
anchors : [
{}
]
},
{ // Humorlessness vs Malice
key: 'mischievousness',
label: 'Mischievousness',
group: 'mind',
colors: ['#495057', '#9D4EDD'],
anchors : [
{}
]
},
{ // Materialism vs Superstition
key: 'mysticism',
label: 'Mysticism',
group: 'mind',
colors: ['#588157', '#3A0CA3'],
anchors : [
{}
]
},
{ // Rigidity vs Unscrupulousness
key: 'opportunism',
label: 'Opportunism',
group: 'mind',
colors: ['#415A77', '#E36414'],
anchors : [
{}
]
},
]