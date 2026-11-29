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
  {// Cowardice VS Recklessness
    key: 'bravery',
    label: 'Bravery',
    group: 'combat',
    colors: ['#85845A', '#FF6D00'],
    anchors: [
      { at: 0, label: 'Complete Cowardice', desc: 'Almost entirely incapable of displaying courage when confronted with danger, threats, or adversity. Prioritizes personal safety above virtually everything else, even when abandoning others or sacrificing important principles. Avoids dangerous situations at all costs and may surrender immediately when faced with even relatively minor risks.' },
      { at: 15, label: 'Extreme Cowardice', desc: 'Overwhelmingly governed by fear and self-preservation. Rarely accepts risks, even when necessary or morally justified. May abandon allies, refuse responsibilities, or submit to intimidation rather than face potential harm. The possibility of danger frequently overrides loyalty, duty, and personal convictions.' },
      { at: 25, label: 'Strong Cowardice', desc: 'Generally reluctant to face danger or uncertainty. Frequently hesitates, withdraws, or seeks protection when confronted with threatening circumstances. May struggle to defend others or uphold personal principles when doing so involves significant personal risk. Courage occasionally emerges, but fear usually determines behavior.' },
      { at: 35, label: 'Noticeable Timidity', desc: 'Tends to avoid dangerous situations and becomes visibly apprehensive when confronted with threats. Can overcome fear when sufficiently motivated but often requires reassurance, encouragement, or external pressure. May retreat from challenges that demand considerable personal courage.' },
      { at: 45, label: 'Mild Timidity', desc: 'Generally cautious and somewhat apprehensive in dangerous circumstances. Recognizes personal limitations and prefers avoiding unnecessary risks. Can confront danger when circumstances demand it, although hesitation and fear may influence decisions. Usually needs a compelling reason to expose themselves to serious harm.' },
      { at: 50, label: 'Moderate Bravery', desc: 'Displays a balanced relationship with fear and danger. Can confront threatening circumstances when necessary without actively seeking unnecessary risks. Understands that courage involves acting despite fear rather than being completely fearless. Capable of protecting others, accepting responsibilities, and retreating when survival or practicality demands it.' },
      { at: 65, label: 'Considerable Bravery', desc: 'Comfortable confronting dangerous situations and accepting meaningful personal risks. Rarely allows fear to prevent necessary action. Willingly defends others, stands by personal convictions, and faces intimidating opponents. Maintains enough judgment to distinguish worthwhile risks from pointless danger.' },
      { at: 75, label: 'Exceptional Bravery', desc: 'Demonstrates remarkable courage even under severe pressure or when facing overwhelming opposition. Willingly places personal safety at risk to protect others, fulfill responsibilities, or accomplish important objectives. Rarely retreats simply because circumstances become frightening. Fear has relatively little influence over decision-making, although rational judgment generally remains intact.' },
      { at: 82, label: 'Emerging Recklessness', desc: 'Increasingly inclined to underestimate danger and accept unnecessary risks. Confidence and courage can develop into overconfidence, making potentially disastrous situations seem manageable. May disregard warnings, neglect precautions, or expose themselves to avoidable harm. The distinction between admirable bravery and irresponsible risk-taking begins to deteriorate.' },
      { at: 88, label: 'Pronounced Recklessness', desc: 'Frequently disregards personal safety and seriously underestimates the consequences of dangerous decisions. May willingly confront overwhelmingly powerful opponents, enter hazardous situations without preparation, or endanger others through impulsive displays of courage. Fear rarely provides an effective warning, and rational risk assessment becomes increasingly unreliable.' },
      { at: 97, label: 'Extreme Recklessness', desc: 'Displays an overwhelming willingness to expose themselves to potentially catastrophic danger. Frequently ignores obvious threats, overwhelming odds, and reasonable opportunities to retreat. May sacrifice survival for relatively insignificant objectives or interpret caution as weakness. Personal safety and long-term consequences receive very little consideration.' },
      { at: 105, label: 'Suicidal Fearlessness', desc: 'Almost completely disregards the possibility of personal injury or death when pursuing an objective. May willingly undertake virtually impossible challenges, charge into overwhelming danger, or sacrifice themselves without meaningful hesitation. Fear no longer functions as an effective protective mechanism. Courage becomes difficult to distinguish from a complete disregard for survival.' },
      { at: 118, label: 'Frenzied Recklessness', desc: 'Danger becomes almost irrelevant to behavioral decision-making. The individual may actively seek out overwhelming threats, pursue impossible objectives, and repeatedly expose themselves and others to catastrophic risks. Retreat, preparation, and self-preservation are largely abandoned. Actions are increasingly driven by impulsive fearlessness rather than rational assessments of necessity or possibility.' },
      { at: 138, label: 'Absolute Recklessness', desc: 'Recklessness reaches an extreme state of near-total domination over judgment and self-preservation. No meaningful consideration is given to personal safety, survival, consequences, or the likelihood of failure. The individual willingly confronts virtually any danger regardless of how hopeless or destructive the situation may be. Fear has effectively ceased to serve any protective purpose, and even certain death may appear insufficient to justify retreat.' },
    ],
  },
  { // Weakness VS Fanaticism
    key: 'grit',
    label: 'Grit',
    group: 'combat',
    colors: ['#B9AA96', '#6A0DAD'],
    anchors: [
      { at: 0, label: 'Complete Weakness', desc: 'Almost entirely incapable of enduring hardship, discomfort, frustration, or adversity. Quickly abandons objectives when confronted with difficulties and possesses virtually no capacity to withstand physical or psychological pressure. Even relatively minor setbacks can cause complete discouragement, surrender, or emotional collapse.' },
      { at: 15, label: 'Extreme Weakness', desc: 'Displays very little resilience when facing challenges or prolonged difficulties. Frequently gives up when circumstances become uncomfortable, demanding, or discouraging. Struggles to tolerate pain, exhaustion, failure, and criticism. Motivation is fragile and rarely survives sustained adversity.' },
      { at: 25, label: 'Strong Weakness', desc: 'Generally struggles to persevere when confronted with significant obstacles. Easily discouraged by repeated failures, uncomfortable conditions, or demanding responsibilities. May abandon worthwhile objectives prematurely and often depends on encouragement or external support to continue difficult tasks.' },
      { at: 35, label: 'Noticeable Fragility', desc: 'Possesses some capacity for perseverance but struggles to maintain it under prolonged pressure. Can overcome ordinary difficulties but becomes discouraged when confronted with repeated setbacks, exhaustion, or uncertainty. Determination fluctuates considerably depending on emotional state and external circumstances.' },
      { at: 45, label: 'Mild Fragility', desc: 'Generally capable of enduring ordinary hardships and completing demanding responsibilities, but can become discouraged under particularly difficult circumstances. May occasionally lose motivation, struggle with prolonged discomfort, or require reassurance to continue. Usually perseveres when objectives remain sufficiently important.' },
      { at: 50, label: 'Moderate Grit', desc: 'Displays a balanced capacity for perseverance, endurance, and determination. Can withstand meaningful hardship, recover from setbacks, and maintain commitment to important objectives without becoming excessively stubborn. Understands when persistence is worthwhile and when abandoning or reconsidering an objective is the more sensible decision.' },
      { at: 65, label: 'Strong Grit', desc: 'Demonstrates considerable perseverance and resilience when confronted with adversity. Rarely abandons important objectives because of temporary discomfort, exhaustion, or discouragement. Can maintain discipline under pressure, tolerate significant hardship, and recover from failures. Remains sufficiently adaptable to reconsider ineffective approaches.' },
      { at: 75, label: 'Exceptional Grit', desc: 'Possesses extraordinary determination and an unusually high tolerance for hardship. Continues pursuing difficult objectives despite substantial pain, exhaustion, repeated failures, and psychological pressure. Rarely becomes discouraged and can sustain extraordinary effort when circumstances demand it. Personal discomfort has relatively little influence over commitment, although rational judgment generally remains intact.' },
      { at: 82, label: 'Emerging Fanaticism', desc: 'Increasingly becomes consumed by personal objectives, convictions, or ambitions. Persistence begins to develop into stubborn obsession, making it difficult to recognize when continued effort is counterproductive. May neglect personal needs, dismiss reasonable criticism, and sacrifice important priorities to maintain commitment. Determination increasingly outweighs flexibility and moderation.' },
      { at: 88, label: 'Pronounced Fanaticism', desc: 'Displays an overwhelming commitment to objectives or beliefs, often at considerable personal cost. Frequently disregards exhaustion, suffering, relationships, and reasonable alternatives rather than abandon an established course of action. Can become extremely resistant to criticism or changing circumstances. Persistence begins to resemble compulsion rather than deliberate determination.' },
      { at: 97, label: 'Extreme Fanaticism', desc: 'Commitment becomes an overriding force that dominates nearly every aspect of behavior. Willingly endures extraordinary suffering, deprivation, and personal sacrifice to pursue objectives. May disregard health, relationships, responsibilities, and practical limitations. Abandoning an objective becomes almost psychologically impossible, even when continuing offers little benefit.' },
      { at: 105, label: 'Unyielding Obsession', desc: 'Possesses an almost absolute refusal to surrender, reconsider, or abandon established objectives. Can continue enduring severe physical and psychological hardship long after reasonable limits have been exceeded. Personal well-being becomes largely irrelevant compared with fulfilling an objective. Rational reassessment is frequently rejected in favor of relentless persistence.' },
      { at: 118, label: 'Frenzied Fanaticism', desc: 'Determination becomes an all-consuming obsession that overrides ordinary limitations, competing priorities, and self-preservation. The individual may pursue an objective regardless of the suffering required, the impossibility of success, or the destruction caused along the way. Exhaustion, failure, and overwhelming opposition provide little reason to stop. Almost all behavior becomes organized around an uncompromising fixation.' },
      { at: 138, label: 'Absolute Fanaticism', desc: 'Grit reaches an extreme state of near-total domination over the individual\'s existence. No meaningful capacity to abandon, reconsider, or moderate an objective remains. The individual is willing to sacrifice virtually everything, including health, identity, relationships, and survival, in pursuit of their fixation. Neither overwhelming adversity nor catastrophic consequences can meaningfully weaken their commitment. Persistence has completely surpassed rational determination and become an absolute obsession.' },
    ],
  },
  { // Timidity VS Foolhardiness
    key: 'valor',
    label: 'Valor',
    group: 'combat',
    colors: ['#afc7d4', '#ff641c'],
    anchors: [
      { at: 0, label: 'Complete Timidity', desc: 'Almost entirely incapable of acting confidently when confronted with uncertainty, intimidation, or adversity. Avoids situations requiring initiative or personal responsibility and is easily overwhelmed by the possibility of failure. Even relatively minor challenges can provoke hesitation, anxiety, and withdrawal. Rarely takes decisive action without reassurance or external protection.' },
      { at: 15, label: 'Extreme Timidity', desc: 'Strongly reluctant to take initiative or expose themselves to uncertain circumstances. Frequently hesitates when decisions must be made and allows apprehension to interfere with otherwise straightforward actions. Avoids challenges, unfamiliar situations, and opportunities requiring confidence. Often relies on others to make difficult decisions or take responsibility.' },
      { at: 25, label: 'Strong Timidity', desc: 'Generally hesitant and uncomfortable when required to act independently or make consequential decisions. Frequently doubts personal abilities and anticipates negative outcomes. Prefers familiar circumstances, predictable routines, and the guidance of others. Can take initiative when necessary but often requires considerable reassurance.' },
      { at: 35, label: 'Noticeable Hesitation', desc: 'Tends to approach unfamiliar or uncertain situations with apprehension. May hesitate before taking initiative, expressing opinions, or making consequential decisions. Usually prefers careful preparation and reassurance before acting. Can demonstrate confidence when sufficiently motivated but often struggles to act decisively under pressure.' },
      { at: 45, label: 'Mild Timidity', desc: 'Generally capable of acting independently but remains somewhat cautious and self-conscious in uncertain circumstances. May occasionally hesitate, second-guess decisions, or defer to more confident individuals. Usually demonstrates reasonable initiative when necessary, although unfamiliar challenges can temporarily undermine confidence.' },
      { at: 50, label: 'Moderate Valor', desc: 'Displays a balanced capacity for confidence, initiative, and prudent decision-making. Can act decisively when circumstances demand it while recognizing personal limitations and uncertainty. Neither excessively hesitant nor impulsively adventurous. Understands the importance of taking calculated risks without confusing confidence with recklessness.' },
      { at: 65, label: 'Considerable Valor', desc: 'Demonstrates strong confidence and willingness to take initiative in uncertain or challenging circumstances. Rarely becomes paralyzed by doubt and can make consequential decisions without excessive reassurance. Comfortable accepting responsibility, confronting unfamiliar situations, and acting despite incomplete information. Generally retains sufficient judgment to evaluate potential consequences.' },
      { at: 75, label: 'Exceptional Valor', desc: 'Displays remarkable confidence and decisiveness even when circumstances are intimidating or highly uncertain. Willingly assumes responsibility, embraces difficult challenges, and makes bold decisions under pressure. Rarely allows hesitation or fear of failure to prevent meaningful action. Generally maintains enough practical judgment to distinguish calculated risks from unnecessary dangers.' },
      { at: 82, label: 'Emerging Foolhardiness', desc: 'Increasingly inclined to act boldly without adequately considering uncertainty, limitations, or potential consequences. Confidence begins to develop into overconfidence, making dangerous or poorly planned decisions appear reasonable. May underestimate challenges, dismiss warnings, and prioritize immediate action over careful preparation. Decisiveness increasingly comes at the expense of sound judgment.' },
      { at: 88, label: 'Pronounced Foolhardiness', desc: 'Frequently makes impulsive and excessively bold decisions without sufficient consideration of their consequences. May undertake difficult challenges without preparation, underestimate capable opponents, or disregard important limitations. Confidence becomes difficult to distinguish from arrogance. Often interprets caution, hesitation, and advice as unnecessary obstacles to action.' },
      { at: 97, label: 'Extreme Foolhardiness', desc: 'Displays an overwhelming tendency to act without meaningful consideration of risks, uncertainty, or practical limitations. Frequently commits to ambitious or dangerous undertakings despite insufficient preparation or extremely unfavorable circumstances. May confuse confidence with invulnerability and regard retreat or reconsideration as unacceptable. The desire to act decisively routinely overrides rational evaluation.' },
      { at: 105, label: 'Reckless Audacity', desc: 'Possesses an almost complete disregard for the uncertainty and consequences associated with bold decisions. Willingly undertakes seemingly impossible challenges with little preparation or consideration of potential failure. May confidently assume responsibilities far beyond personal capabilities and expose others to unnecessary danger through impulsive leadership. Rational hesitation has largely disappeared.' },
      { at: 118, label: 'Frenzied Foolhardiness', desc: 'Boldness becomes an all-consuming impulse that dominates decision-making. The individual may actively seek increasingly difficult, dangerous, or improbable challenges simply to demonstrate confidence or prove personal capability. Warnings, unfavorable odds, and obvious limitations provide little reason to reconsider. Careful planning and realistic self-assessment are almost entirely abandoned in favor of immediate action.' },
      { at: 138, label: 'Absolute Foolhardiness', desc: 'Valor reaches an extreme state of near-total domination by reckless audacity. No meaningful capacity for caution, hesitation, or realistic self-assessment remains. The individual approaches virtually every challenge with unquestioning confidence, regardless of personal capabilities, circumstances, or the likelihood of catastrophic failure. Even overwhelming evidence of certain defeat or irreversible consequences cannot meaningfully discourage action. Confidence has completely surpassed sound judgment and become absolute foolhardiness.' },
    ],
  },
  { // Compliance VS Insubordination
    key: 'defiance',
    label: 'Defiance',
    group: 'combat',
    colors: ['#804141', '#0067c7'],
    anchors: [
      { at: 0, label: 'Absolute Compliance', desc: 'Almost entirely incapable of questioning, resisting, or disobeying authority. Follows instructions unquestioningly, regardless of their fairness, reasonableness, or personal consequences. Rarely expresses disagreement, challenges established rules, or asserts independent judgment when confronted with superior authority. Subordinates personal convictions and interests almost completely to obedience.' },
      { at: 15, label: 'Extreme Compliance', desc: 'Strongly inclined to obey authority and conform to established expectations. Rarely challenges instructions, even when they appear unreasonable or personally disadvantageous. Avoids disagreements with superiors and generally accepts decisions without questioning their legitimacy. May suppress personal convictions to maintain approval and avoid disciplinary consequences.' },
      { at: 25, label: 'Strong Compliance', desc: 'Generally obedient and reluctant to challenge established authority. Prefers following instructions, respecting hierarchy, and adhering to established procedures rather than questioning decisions. May privately disagree with orders but usually complies rather than risk confrontation or punishment. Rarely acts independently against explicit instructions.' },
      { at: 35, label: 'Noticeable Deference', desc: 'Usually respects authority and established rules but occasionally questions instructions or expresses disagreement. Prefers cooperation over confrontation and may hesitate to challenge questionable decisions. Can exercise independent judgment when circumstances demand it but generally avoids openly opposing superiors.' },
      { at: 45, label: 'Mild Compliance', desc: 'Generally cooperative and respectful of authority while retaining some independence of thought. Usually follows legitimate instructions but can question questionable decisions or refuse unreasonable demands. Prefers resolving disagreements diplomatically rather than openly challenging hierarchy. Obedience is generally voluntary rather than unconditional.' },
      { at: 50, label: 'Moderate Defiance', desc: 'Displays a balanced relationship with authority, rules, and personal independence. Can follow legitimate instructions while maintaining the willingness to question, challenge, or refuse inappropriate demands. Understands the value of discipline and cooperation without treating authority as inherently unquestionable. Neither excessively submissive nor unnecessarily rebellious.' },
      { at: 65, label: 'Assertive Defiance', desc: 'Comfortable questioning authority and expressing disagreement when personal convictions or circumstances justify it. Willingly challenges questionable instructions and resists unfair treatment. Respects legitimate hierarchy but does not automatically accept another person\'s right to dictate behavior. Generally remains capable of cooperation and disciplined conduct.' },
      { at: 75, label: 'Strong Defiance', desc: 'Highly independent and resistant to external control. Rarely accepts instructions without evaluating their legitimacy and frequently challenges authority when decisions conflict with personal convictions. Uncomfortable with rigid hierarchy, coercion, and unquestioning obedience. May openly refuse orders or disregard rules considered unreasonable, while generally retaining deliberate control over such decisions.' },
      { at: 82, label: 'Emerging Insubordination', desc: 'Increasingly resistant to authority, supervision, and established expectations. Begins questioning or rejecting instructions even when they are reasonable or necessary. May deliberately disregard procedures, challenge superiors, and prioritize personal autonomy over collective objectives. Cooperation becomes increasingly difficult when external control is imposed.' },
      { at: 88, label: 'Pronounced Insubordination', desc: 'Frequently refuses to follow instructions and openly challenges the legitimacy of authority. Displays strong hostility toward supervision, discipline, and imposed restrictions. May deliberately undermine leadership, disregard established procedures, or encourage others to reject instructions. Personal independence increasingly takes precedence over coordination, responsibility, and organizational stability.' },
      { at: 97, label: 'Extreme Insubordination', desc: 'Displays an overwhelming unwillingness to accept external authority or comply with established rules. Routinely rejects instructions regardless of their legitimacy, necessity, or consequences. May actively obstruct leadership, disregard disciplinary measures, and treat virtually every attempt at supervision as an unacceptable intrusion. Cooperation becomes exceptionally difficult even when personal interests are aligned with collective objectives.' },
      { at: 105, label: 'Uncontrollable Rebelliousness', desc: 'Resistance to authority becomes an almost automatic response. The individual may reject instructions simply because they originate from someone with authority, regardless of whether the instructions are reasonable or beneficial. Deliberately opposes established hierarchy, disregards disciplinary consequences, and struggles to participate in any structured organization. Personal autonomy becomes more important than almost every practical consideration.' },
      { at: 118, label: 'Frenzied Rebellion', desc: 'Defiance becomes an all-consuming opposition to external control. Nearly every rule, instruction, hierarchy, or attempt at supervision is perceived as something that must be resisted. The individual may actively disrupt organized structures, undermine leadership, and provoke confrontations over even relatively insignificant restrictions. Cooperation, compromise, and voluntary obedience become almost entirely incompatible with their behavior.' },
      { at: 138, label: 'Absolute Insubordination', desc: 'Resistance to authority reaches an extreme state of near-total behavioral domination. No meaningful willingness to submit, cooperate with hierarchy, or recognize another person\'s authority remains. Every attempt to impose rules or instructions is met with uncompromising opposition, regardless of legitimacy, necessity, or consequences. Even when obedience would clearly serve personal interests or prevent catastrophic outcomes, the individual refuses to yield. Independence has completely surpassed reasonable autonomy and become absolute insubordination.' },
    ],
  },
  { // Apathy VS Ruthlessness
    key: 'competitiveness',
    label: 'Competitiveness',
    group: 'combat',
    colors: ['#131111', '#a00000'],
    anchors: [
      { at: 0, label: 'Complete Apathy', desc: 'Almost entirely devoid of competitive drive, ambition, or desire to outperform others. Shows virtually no interest in winning, achieving superiority, or proving personal capabilities. Accepts defeat, inferiority, and unfavorable comparisons without meaningful concern. Rarely makes an effort to improve performance or pursue recognition, even when significant opportunities are available.' },
      { at: 15, label: 'Extreme Apathy', desc: 'Displays almost no motivation to compete or distinguish themselves from others. Rarely feels challenged by another person\'s achievements and shows little interest in rankings, recognition, or victory. Frequently accepts losing without attempting to improve or recover. Personal achievement is generally less important than comfort, cooperation, or simply participating.' },
      { at: 25, label: 'Strong Apathy', desc: 'Generally indifferent toward competition and outperforming others. Prefers cooperation, personal satisfaction, or accomplishing basic objectives over winning. May participate in competitive activities but rarely invests substantial effort in securing victory. Demonstrates little jealousy or resentment toward more successful individuals.' },
      { at: 35, label: 'Noticeable Indifference', desc: 'Usually lacks strong competitive motivation but can become interested when an objective is personally meaningful. Enjoys occasional challenges and may appreciate recognition, although winning is rarely a major priority. Generally accepts competition without becoming particularly invested in the outcome.' },
      { at: 45, label: 'Mild Competitiveness', desc: 'Displays a moderate interest in achievement, recognition, and outperforming others. Enjoys succeeding and may become motivated by rivalry, but rarely allows competition to dominate personal priorities. Can accept defeat gracefully and generally values cooperation alongside individual accomplishment.' },
      { at: 50, label: 'Moderate Competitiveness', desc: 'Displays a balanced desire to succeed, improve, and distinguish themselves from others. Enjoys competition without becoming excessively preoccupied with victory or superiority. Can pursue personal excellence while respecting opponents, accepting defeat, and recognizing the value of fair play. Winning matters, but not at any cost.' },
      { at: 65, label: 'Strong Competitiveness', desc: 'Highly motivated to outperform opponents and achieve superior results. Takes challenges seriously, actively seeks opportunities to prove personal capabilities, and becomes particularly driven when facing worthy rivals. Dislikes losing and consistently strives to improve. Generally respects competition and retains enough integrity to avoid sacrificing everything for victory.' },
      { at: 75, label: 'Intense Competitiveness', desc: 'Possesses a powerful desire to win and establish superiority over rivals. Frequently measures success through performance, rankings, and comparison with others. Takes defeat personally and responds with renewed determination to outperform competitors. May become intimidating, provocative, or excessively demanding but generally retains some respect for fairness and legitimate competition.' },
      { at: 82, label: 'Emerging Ruthlessness', desc: 'Increasingly prioritizes victory over sportsmanship, fairness, and mutual respect. Becomes willing to exploit opponents\' weaknesses, disregard their feelings, and use morally questionable advantages to secure success. Losing becomes increasingly unacceptable, and competitors are increasingly viewed as obstacles rather than worthy adversaries. The desire to win begins overriding ordinary ethical considerations.' },
      { at: 88, label: 'Pronounced Ruthlessness', desc: 'Displays an overwhelming determination to defeat competitors, often regardless of the personal or interpersonal consequences. May manipulate, intimidate, sabotage, or exploit others when doing so provides a competitive advantage. Shows little sympathy for defeated opponents and frequently treats fairness as an unnecessary limitation. Success becomes more important than maintaining relationships, reputations, or ethical standards.' },
      { at: 97, label: 'Extreme Ruthlessness', desc: 'Victory becomes an overriding priority that justifies almost any means necessary. Willingly sacrifices relationships, principles, reputations, and other people\'s well-being to secure superiority. May deliberately humiliate, exploit, or destroy competitors rather than simply outperform them. Fairness, sportsmanship, and compassion have very little influence over competitive decisions.' },
      { at: 105, label: 'Merciless Competition', desc: 'Displays an almost absolute refusal to tolerate rivals or accept anything short of victory. Treats competition as a struggle for dominance in which opponents must be defeated, neutralized, or permanently deprived of their ability to challenge. Shows virtually no mercy toward those who stand in the way of success. Personal and ethical limitations are routinely discarded in pursuit of superiority.' },
      { at: 118, label: 'Frenzied Ruthlessness', desc: 'Competition becomes an all-consuming obsession with winning, domination, and eliminating opposition. The individual may pursue victory long after any meaningful benefit has disappeared, inflicting disproportionate harm on competitors simply to ensure unquestionable superiority. Cooperation, sportsmanship, and mutual respect become almost entirely irrelevant. Even personal destruction may appear acceptable if it guarantees that rivals do not prevail.' },
      { at: 138, label: 'Absolute Ruthlessness', desc: 'Competitiveness reaches an extreme state of near-total domination over the individual\'s values and behavior. No meaningful consideration is given to fairness, compassion, loyalty, morality, or the well-being of others. Every competitor is perceived as an obstacle that must be overcome, regardless of the cost or consequences. Victory and absolute superiority become the only meaningful objectives, and virtually nothing is considered too valuable to sacrifice in their pursuit.' },
    ],
  },

  // SOCIAL ----------------------------------------------
  { // Indifference VS Hyperempathy
    key: 'empathy',
    label: 'Empathy',
    group: 'social',
    colors: ['#808080', '#2eff62'],
    anchors: [
      { at: 0, label: 'Complete Indifference', desc: 'Almost entirely incapable of emotionally understanding, recognizing, or responding to the feelings of others. Shows virtually no concern for other people\'s suffering, happiness, or personal circumstances. May witness extreme distress without experiencing meaningful emotional involvement or feeling compelled to respond. Other people\'s emotional experiences have almost no influence on behavior.' },
      { at: 15, label: 'Extreme Indifference', desc: 'Displays very little sensitivity toward the emotions and experiences of others. Rarely feels emotionally affected by another person\'s suffering and struggles to appreciate the significance of their distress. May dismiss emotional concerns as irrelevant, exaggerated, or unimportant. Interactions are largely guided by personal interests rather than emotional consideration.' },
      { at: 25, label: 'Strong Indifference', desc: 'Generally struggles to emotionally connect with others and rarely considers their feelings spontaneously. Can recognize obvious emotional states intellectually but has difficulty experiencing genuine emotional resonance. May appear detached, insensitive, or dismissive toward emotional vulnerability. Concern for others is usually limited to practical responsibilities or personal relationships.' },
      { at: 35, label: 'Noticeable Detachment', desc: 'Usually maintains some emotional distance from other people\'s experiences. Can recognize distress and occasionally respond sympathetically but rarely becomes deeply affected by it. May struggle to understand subtle emotional signals or appreciate perspectives that differ significantly from personal experiences. Emotional involvement tends to remain limited and controlled.' },
      { at: 45, label: 'Mild Detachment', desc: 'Generally capable of understanding and acknowledging other people\'s feelings but does not always experience strong emotional resonance. Can show compassion and consideration without becoming personally affected by every emotional situation. Usually maintains a reasonable distinction between personal emotions and those of others.' },
      { at: 50, label: 'Moderate Empathy', desc: 'Displays a balanced ability to understand, recognize, and emotionally respond to other people\'s experiences. Can appreciate different perspectives, recognize suffering, and demonstrate genuine compassion without becoming overwhelmed. Maintains healthy emotional boundaries while remaining considerate and responsive to the needs of others.' },
      { at: 65, label: 'Strong Empathy', desc: 'Highly sensitive to the emotions, struggles, and experiences of other people. Frequently recognizes subtle emotional signals and makes a conscious effort to understand different perspectives. Feels genuine concern for others\' well-being and is often motivated to provide comfort or assistance. Generally maintains enough emotional separation to avoid becoming overwhelmed by other people\'s feelings.' },
      { at: 75, label: 'Exceptional Empathy', desc: 'Possesses an unusually strong capacity to emotionally understand and resonate with others. Can deeply experience another person\'s happiness, grief, fear, or suffering, even without sharing the same circumstances. Frequently prioritizes emotional consideration and may become personally affected by the distress of strangers. Usually retains enough emotional regulation to distinguish personal experiences from those of others.' },
      { at: 82, label: 'Emerging Hyperempathy', desc: 'Increasingly experiences other people\'s emotions with unusual intensity. Emotional boundaries begin to weaken, making it difficult to remain unaffected by surrounding distress or interpersonal tension. May absorb the emotional atmosphere of an environment and become distressed by suffering that does not directly involve them. Concern for others increasingly competes with personal emotional stability.' },
      { at: 88, label: 'Pronounced Hyperempathy', desc: 'Frequently experiences intense emotional reactions to the feelings and suffering of others. Another person\'s distress may produce significant personal anguish, even when the situation is relatively distant or unrelated to personal circumstances. Struggles to maintain emotional boundaries and may become overwhelmed by multiple people\'s needs simultaneously. Can experience difficulty prioritizing personal well-being over the desire to alleviate suffering.' },
      { at: 97, label: 'Extreme Hyperempathy', desc: 'Displays an overwhelming sensitivity to other people\'s emotional experiences. May experience another person\'s grief, fear, humiliation, or suffering almost as intensely as if experiencing it personally. Emotional distress can become difficult to separate from personal feelings, making ordinary interactions psychologically exhausting. Frequently sacrifices personal comfort, stability, and interests to prevent or relieve the suffering of others.' },
      { at: 105, label: 'Overwhelming Hyperempathy', desc: 'Other people\'s emotions exert an almost uncontrollable influence over personal emotional states. Witnessing suffering can provoke profound distress, while even minor signs of unhappiness may trigger an urgent desire to intervene. Personal emotional boundaries become severely impaired, and the individual may struggle to distinguish their own feelings from those they perceive in others. Self-sacrifice becomes increasingly difficult to resist.' },
      { at: 118, label: 'Frenzied Hyperempathy', desc: 'Empathic sensitivity becomes an all-consuming emotional experience that dominates attention and behavior. The individual may become overwhelmed by the collective suffering, emotional conflicts, and distress of people around them. Even when assistance is impossible or unwanted, they may feel an intense personal responsibility to alleviate every perceived hardship. Emotional exhaustion, personal needs, and practical limitations become increasingly difficult to recognize.' },
      { at: 138, label: 'Absolute Hyperempathy', desc: 'Empathy reaches an extreme state of near-total domination over emotional experience and behavior. No meaningful emotional separation remains between personal feelings and the perceived experiences of others. The suffering of virtually anyone can provoke overwhelming personal anguish, while another person\'s happiness may become inseparable from one\'s own emotional state. Personal identity, boundaries, needs, and well-being are almost entirely subordinated to the emotional experiences of others. Compassion has surpassed ordinary emotional understanding and become an all-consuming form of emotional absorption.' },
    ],
  },
  { // Unappealingness VS Manipulativeness
    key: 'charisma',
    label: 'Charisma',
    group: 'social',
    colors: ['#374935', '#5e0829'],
    anchors: [
      { at: 0, label: 'Complete Unappealingness', desc: 'Almost entirely incapable of attracting, influencing, or positively engaging other people. Consistently struggles to establish rapport, communicate persuasively, or make favorable social impressions. Others may find their presence uncomfortable, irritating, or difficult to tolerate. Has virtually no ability to inspire trust, admiration, interest, or enthusiasm.' },
      { at: 15, label: 'Extreme Unappealingness', desc: 'Displays very little social charm or interpersonal appeal. Frequently struggles to make favorable impressions and may unintentionally alienate others through awkward communication, poor social awareness, or an unpleasant demeanor. Rarely attracts attention or inspires enthusiasm. Attempts to influence others are generally ineffective.' },
      { at: 25, label: 'Strong Unappealingness', desc: 'Generally struggles to establish meaningful social connections or make themselves appealing to others. May appear awkward, uninteresting, unapproachable, or socially uncomfortable. Has difficulty maintaining attention, gaining admiration, or persuading people. Usually relies on practical arguments or existing relationships rather than personal charm.' },
      { at: 35, label: 'Noticeable Awkwardness', desc: 'Possesses limited natural charm and sometimes struggles to communicate in an engaging or persuasive manner. Can establish ordinary social relationships but rarely becomes particularly influential or memorable. May have difficulty adapting communication styles to different personalities and social situations. Generally makes little effort to cultivate an appealing public image.' },
      { at: 45, label: 'Mild Social Appeal', desc: 'Generally capable of making reasonably favorable impressions and maintaining pleasant social interactions. Can communicate effectively and occasionally attract attention or admiration, although personal charm is not particularly remarkable. Usually relies on sincerity, familiarity, and straightforward communication rather than sophisticated persuasion.' },
      { at: 50, label: 'Moderate Charisma', desc: 'Displays a balanced capacity for social appeal, communication, and interpersonal influence. Can establish rapport, express ideas effectively, and make favorable impressions without relying on excessive charm or calculated manipulation. Generally inspires an appropriate degree of trust and cooperation while respecting other people\'s independence.' },
      { at: 65, label: 'Strong Charisma', desc: 'Possesses considerable social appeal and an effective ability to influence interpersonal interactions. Communicates confidently, adapts naturally to different personalities, and can attract attention or inspire admiration. Frequently gains cooperation through persuasion, confidence, and emotional understanding. Generally uses personal influence constructively and retains respect for others\' autonomy.' },
      { at: 75, label: 'Exceptional Charisma', desc: 'Displays remarkable charm, persuasive ability, and social intelligence. Can captivate audiences, inspire loyalty, and establish strong emotional connections with relative ease. Understands how to present ideas in compelling ways and can significantly influence the attitudes and behavior of others. Usually retains enough integrity to distinguish legitimate persuasion from exploitation.' },
      { at: 82, label: 'Emerging Manipulativeness', desc: 'Increasingly inclined to use personal charm and social intelligence to influence others for personal advantage. Begins strategically adapting behavior, emotional expressions, and communication to produce desired reactions. May exaggerate sincerity, exploit vulnerabilities, or conceal personal intentions when useful. Genuine connection increasingly becomes secondary to controlling interpersonal outcomes.' },
      { at: 88, label: 'Pronounced Manipulativeness', desc: 'Frequently employs calculated charm, emotional influence, and psychological persuasion to obtain desired outcomes. Can identify interpersonal vulnerabilities and deliberately exploit them through flattery, deception, guilt, or manufactured trust. Often presents carefully constructed versions of themselves depending on the audience. Other people\'s perceptions become instruments for achieving personal objectives.' },
      { at: 97, label: 'Extreme Manipulativeness', desc: 'Displays an overwhelming tendency to influence others through calculated psychological and emotional manipulation. May systematically exploit trust, affection, insecurity, admiration, and dependency to maintain control over interpersonal relationships. Rarely communicates without considering how the interaction can serve personal interests. Authenticity, honesty, and mutual respect are frequently sacrificed for influence.' },
      { at: 105, label: 'Master Manipulator', desc: 'Possesses an exceptionally sophisticated ability to shape other people\'s perceptions, emotions, and decisions. Can construct convincing public personas, manufacture emotional connections, and make calculated deception appear entirely natural. Frequently treats relationships as opportunities for influence and control. Other people\'s trust and emotional attachment become resources to exploit rather than responsibilities to respect.' },
      { at: 118, label: 'Frenzied Manipulativeness', desc: 'Manipulation becomes an all-consuming approach to interpersonal relationships. Nearly every interaction is treated as an opportunity to influence, control, or psychologically exploit others. The individual may construct elaborate deceptions, maintain contradictory personas, and continuously manipulate surrounding social dynamics. Genuine emotional connection and honest communication become almost entirely subordinate to the pursuit of influence.' },
      { at: 138, label: 'Absolute Manipulativeness', desc: 'Charisma reaches an extreme state of near-total domination through psychological influence and calculated deception. No meaningful commitment to authenticity, honesty, or mutual interpersonal respect remains. Virtually every relationship, emotional connection, and social interaction is treated as an instrument for obtaining control or personal advantage. The individual may become extraordinarily convincing while concealing virtually all genuine intentions. Social influence has completely surpassed ordinary charm and become absolute interpersonal manipulation.' },
    ],
  },
  { // Reclusiveness VS Intrusiveness
    key: 'sociability',
    label: 'Sociability',
    group: 'social',
    colors: ['#dbdbdb', '#00a8b1'],
    anchors: [
      { at: 0, label: 'Absolute Reclusiveness', desc: 'Almost entirely avoids social interaction and displays virtually no desire for companionship, communication, or participation in collective activities. Actively withdraws from other people and may experience ordinary social contact as deeply uncomfortable or undesirable. Prefers complete isolation and rarely initiates or maintains interpersonal relationships, even when opportunities for meaningful connection are available.' },
      { at: 15, label: 'Extreme Reclusiveness', desc: 'Strongly prefers isolation and consistently avoids unnecessary social interaction. Rarely initiates conversations, participates in group activities, or seeks companionship. May actively withdraw from social environments and become uncomfortable when others attempt to establish closer relationships. Personal space and solitude take precedence over social engagement.' },
      { at: 25, label: 'Strong Reclusiveness', desc: 'Generally reserved and socially withdrawn. Prefers spending time alone or maintaining a very small circle of trusted acquaintances. Rarely seeks out new relationships and may avoid gatherings, conversations, and collaborative activities. Can interact with others when necessary but usually prefers minimal social involvement.' },
      { at: 35, label: 'Noticeable Introversion', desc: 'Tends to prefer solitude and limited social interaction but remains capable of maintaining ordinary relationships. Usually avoids unnecessary gatherings and may hesitate to initiate conversations with unfamiliar people. Can enjoy companionship in comfortable environments but requires considerable personal space and time alone.' },
      { at: 45, label: 'Mild Introversion', desc: 'Generally comfortable with social interaction but does not actively seek constant companionship. Enjoys spending time with familiar people while appreciating solitude and personal independence. Can participate in group activities and initiate conversations when appropriate but rarely feels compelled to remain socially engaged.' },
      { at: 50, label: 'Moderate Sociability', desc: 'Displays a balanced desire for companionship, interaction, and personal solitude. Enjoys engaging with others while respecting individual boundaries and the importance of private time. Can initiate conversations, participate in groups, and maintain relationships without becoming excessively dependent on social contact or imposing themselves on others.' },
      { at: 65, label: 'Strong Sociability', desc: 'Actively enjoys social interaction and frequently seeks opportunities to communicate, socialize, and establish new relationships. Generally comfortable approaching unfamiliar people and participating in group activities. Often contributes enthusiastically to conversations and enjoys being surrounded by others while usually remaining attentive to social boundaries.' },
      { at: 75, label: 'Exceptional Sociability', desc: 'Possesses an intense enthusiasm for social interaction and interpersonal engagement. Frequently initiates conversations, seeks companionship, and participates in numerous social activities. Enjoys meeting strangers, maintaining extensive social networks, and bringing people together. May occasionally become overly talkative or struggle to recognize when others prefer solitude, but generally retains awareness of appropriate boundaries.' },
      { at: 82, label: 'Emerging Intrusiveness', desc: 'Increasingly inclined to impose social interaction on others, even when it is unwanted or inconvenient. May interrupt conversations, approach people without considering their circumstances, or struggle to recognize subtle signals of disinterest. The desire for attention and companionship begins overriding ordinary considerations of personal space and social appropriateness.' },
      { at: 88, label: 'Pronounced Intrusiveness', desc: 'Frequently disregards other people\'s preferences for privacy, solitude, and uninterrupted personal time. May persist in conversations despite clear signs of disinterest, involve themselves in private matters, or demand attention when others are occupied. Treats social boundaries as obstacles to interaction rather than limitations deserving respect. Can become exhausting and overwhelming to those around them.' },
      { at: 97, label: 'Extreme Intrusiveness', desc: 'Displays an overwhelming need to remain socially involved in virtually every situation. Routinely invades personal space, interrupts private interactions, and inserts themselves into conversations or activities without invitation. May struggle to tolerate being excluded, ignored, or left alone. Other people\'s boundaries and preferences receive very little consideration when they conflict with the desire for social engagement.' },
      { at: 105, label: 'Uncontrollable Intrusiveness', desc: 'Social engagement becomes an almost irresistible compulsion. The individual may constantly seek attention, initiate unwanted interactions, and repeatedly interfere with other people\'s activities despite explicit requests to stop. Struggles to recognize or respect privacy, independence, and personal boundaries. Being excluded from social situations may provoke disproportionate distress or persistent attempts to reinsert themselves.' },
      { at: 118, label: 'Frenzied Intrusiveness', desc: 'The need for social contact and involvement becomes an all-consuming behavioral drive. The individual may relentlessly pursue interaction, insert themselves into virtually every available conversation, and refuse to accept other people\'s desire for distance. Silence, solitude, and social exclusion become exceptionally difficult to tolerate. Other people\'s autonomy is increasingly subordinated to the individual\'s compulsion to remain involved.' },
      { at: 138, label: 'Absolute Intrusiveness', desc: 'Sociability reaches an extreme state of near-total domination by the compulsion to interact with and involve oneself in others\' lives. No meaningful capacity to respect social boundaries, privacy, or another person\'s desire for isolation remains. Every opportunity for interaction is pursued regardless of context, invitation, or consequences. The individual may continuously force their presence into other people\'s activities and relationships, treating any attempt at social exclusion as unacceptable. Social engagement has completely surpassed ordinary sociability and become absolute intrusiveness.' },
    ],
  },
  { // Discouragement VS Overpraise
    key: 'encouragement',
    label: 'Encouragement',
    group: 'social',
    colors: ['#3f9c8d', '#9c941f'],
    anchors: [
      { at: 0, label: 'Absolute Discouragement', desc: 'Almost entirely incapable of providing emotional support, reassurance, or positive reinforcement to others. Consistently undermines confidence, dismisses achievements, and emphasizes failures or inadequacies. May actively convince others that their efforts are pointless or that they are incapable of succeeding. Offers virtually no recognition, motivation, or hope, even when others genuinely need support.' },
      { at: 15, label: 'Extreme Discouragement', desc: 'Frequently responds to other people\'s ambitions and difficulties with negativity, criticism, and pessimism. Rarely acknowledges progress or provides meaningful reassurance. Tends to emphasize obstacles, weaknesses, and the likelihood of failure. May unintentionally or deliberately undermine motivation through consistently discouraging remarks.' },
      { at: 25, label: 'Strong Discouragement', desc: 'Generally provides little positive reinforcement and tends to focus more on shortcomings than accomplishments. Often expresses doubt about other people\'s abilities and may struggle to recognize their potential. Can offer practical assistance but rarely inspires confidence or enthusiasm. Supportive words are relatively uncommon and may be overshadowed by criticism.' },
      { at: 35, label: 'Noticeable Negativity', desc: 'Tends to be reserved or critical when responding to other people\'s efforts and ambitions. May acknowledge achievements but often emphasizes what remains inadequate or what could go wrong. Provides occasional reassurance but struggles to consistently motivate others. Encouragement is usually cautious, restrained, and sometimes undermined by pessimism.' },
      { at: 45, label: 'Mild Encouragement', desc: 'Generally capable of offering reassurance and acknowledging other people\'s accomplishments, although positive reinforcement is not particularly frequent or enthusiastic. Usually prefers realistic assessments over excessive praise. Can motivate others when necessary but may occasionally appear emotionally reserved or insufficiently supportive.' },
      { at: 50, label: 'Moderate Encouragement', desc: 'Displays a balanced approach to supporting and motivating others. Recognizes genuine accomplishments, provides reassurance during difficulties, and offers constructive criticism when appropriate. Understands the importance of acknowledging both strengths and weaknesses. Encourages improvement without creating unrealistic expectations or excessive dependence on external validation.' },
      { at: 65, label: 'Strong Encouragement', desc: 'Frequently supports other people\'s ambitions, recognizes their progress, and reinforces their confidence. Offers reassurance during difficult circumstances and actively motivates others to overcome obstacles. Generally knows how to combine praise with constructive feedback. Remains sincere and avoids exaggerating accomplishments merely to make others feel better.' },
      { at: 75, label: 'Exceptional Encouragement', desc: 'Possesses a remarkable ability to inspire confidence, enthusiasm, and determination in others. Frequently recognizes even modest achievements and provides meaningful reassurance during periods of uncertainty or failure. Makes others feel appreciated, capable, and motivated to improve. Generally maintains enough judgment to ensure that praise remains sincere, proportionate, and constructive.' },
      { at: 82, label: 'Emerging Overpraise', desc: 'Increasingly inclined to praise others excessively, sometimes beyond what their accomplishments or abilities reasonably justify. Begins prioritizing positive emotional reactions over honest evaluation. May exaggerate achievements, overlook significant shortcomings, or offer reassurance without sufficient basis. The desire to make others feel appreciated increasingly interferes with constructive honesty.' },
      { at: 88, label: 'Pronounced Overpraise', desc: 'Frequently provides exaggerated compliments and disproportionate recognition, even for ordinary or inadequate performances. Avoids necessary criticism because of a desire to preserve confidence and maintain positive emotions. May reinforce unrealistic self-perceptions and encourage overconfidence through excessive validation. Praise becomes increasingly detached from actual effort, ability, or accomplishment.' },
      { at: 97, label: 'Extreme Overpraise', desc: 'Displays an overwhelming tendency to glorify, flatter, and validate others regardless of their actual performance or behavior. Frequently treats minor achievements as extraordinary accomplishments and avoids acknowledging serious mistakes or deficiencies. May encourage entitlement, complacency, and unrealistic expectations by providing constant positive reinforcement. Honesty and constructive development become secondary to maintaining an atmosphere of approval.' },
      { at: 105, label: 'Unrestrained Flattery', desc: 'Praise becomes almost unconditional and disconnected from objective merit. The individual may excessively glorify others, reinforce harmful decisions, and provide constant reassurance even when honesty would be more beneficial. Rarely offers meaningful criticism or acknowledges legitimate shortcomings. Positive validation becomes more important than helping others develop accurate self-perceptions or improve.' },
      { at: 118, label: 'Frenzied Overpraise', desc: 'Encouragement becomes an all-consuming tendency to celebrate, validate, and idealize others. Virtually every action or accomplishment receives exaggerated admiration, regardless of its quality or consequences. The individual may actively defend others against reasonable criticism and reinforce increasingly unrealistic beliefs about their abilities. Maintaining positive emotions takes precedence over honesty, accountability, and personal development.' },
      { at: 138, label: 'Absolute Overpraise', desc: 'Encouragement reaches an extreme state of near-total domination by unconditional admiration and positive validation. No meaningful distinction remains between genuine achievement, ordinary behavior, serious mistakes, and harmful decisions. Virtually everything others do is praised, justified, or presented as exceptional. Honest criticism, realistic assessment, and accountability are almost entirely abandoned. The desire to make others feel admired has completely surpassed constructive encouragement and become absolute overpraise.' },
    ],
  },
  { // Rudeness VS Overformality
    key: 'courtesy',
    label: 'Courtesy',
    group: 'social',
    colors: ['#3d1e00', '#bbff00'],
    anchors: [
      { at: 0, label: 'Absolute Rudeness', desc: 'Almost entirely incapable of displaying politeness, consideration, or basic respect toward others. Consistently behaves in an insulting, dismissive, inconsiderate, or openly contemptuous manner. Frequently disregards social etiquette, personal dignity, and ordinary expectations of respectful interaction. Makes little effort to avoid offending others and may deliberately humiliate or demean them without hesitation.' },
      { at: 15, label: 'Extreme Rudeness', desc: 'Frequently behaves disrespectfully and shows very little consideration for social conventions or other people\'s feelings. Commonly interrupts, insults, dismisses, or inconveniences others without apologizing. Rarely observes basic courtesies and may treat politeness as unnecessary or pointless. Interactions often leave others feeling disrespected or unwelcome.' },
      { at: 25, label: 'Strong Rudeness', desc: 'Generally displays an inconsiderate or discourteous attitude. Often neglects basic manners, speaks bluntly without regard for social sensitivity, and struggles to acknowledge other people\'s needs. May appear dismissive, impatient, or unnecessarily confrontational. Can demonstrate politeness when personally motivated but rarely makes it a consistent priority.' },
      { at: 35, label: 'Noticeable Impoliteness', desc: 'Tends to be somewhat blunt, informal, or socially inconsiderate. Occasionally neglects customary manners, interrupts others, or responds without sufficient tact. Can behave respectfully in appropriate circumstances but may unintentionally offend people through careless communication or a lack of social awareness.' },
      { at: 45, label: 'Mild Informality', desc: 'Generally respectful and considerate but prefers a relaxed, straightforward approach to social interaction. May disregard certain formalities, use casual language, or communicate somewhat bluntly without intending disrespect. Understands basic etiquette and usually observes it when circumstances genuinely require it.' },
      { at: 50, label: 'Moderate Courtesy', desc: 'Displays a balanced understanding of politeness, respect, and social etiquette. Treats others with consideration while adapting communication and behavior to the situation. Can be appropriately formal or comfortably informal without becoming disrespectful or excessively ceremonious. Values courtesy as a means of maintaining mutual respect rather than rigidly following social conventions.' },
      { at: 65, label: 'Strong Courtesy', desc: 'Consistently demonstrates politeness, consideration, and respect toward others. Usually observes social etiquette, communicates tactfully, and makes an effort to avoid unnecessary offense. Shows appreciation, acknowledges other people\'s contributions, and responds thoughtfully to social expectations. Generally remains natural and approachable rather than excessively formal.' },
      { at: 75, label: 'Exceptional Courtesy', desc: 'Displays remarkable politeness, tact, and consideration in virtually every social interaction. Carefully adapts manners, language, and behavior to demonstrate respect for different people and circumstances. Rarely interrupts, embarrasses, or inconveniences others unnecessarily. Frequently goes out of their way to make people feel respected and comfortable while generally retaining spontaneity and authenticity.' },
      { at: 82, label: 'Emerging Overformality', desc: 'Increasingly prioritizes etiquette, protocol, and proper conduct over natural interpersonal interaction. Becomes unusually attentive to titles, honorifics, social conventions, and ceremonial expectations. May struggle to communicate casually or comfortably when circumstances call for informality. Politeness begins to feel obligatory and rigid rather than spontaneous and considerate.' },
      { at: 88, label: 'Pronounced Overformality', desc: 'Frequently adheres to elaborate manners and rigid social conventions even in casual or intimate situations. Uses excessively formal language, carefully structured expressions, and ceremonious gestures where ordinary communication would be more appropriate. May create unnecessary social distance and make others uncomfortable through constant displays of etiquette. Natural spontaneity becomes increasingly difficult.' },
      { at: 97, label: 'Extreme Overformality', desc: 'Displays an overwhelming preoccupation with proper etiquette, protocol, and ceremonial behavior. Almost every interaction is governed by strict expectations concerning language, posture, titles, and social hierarchy. May treat minor breaches of etiquette as significant offenses and struggle to tolerate casual or unconventional behavior. Personal warmth and natural communication become secondary to maintaining perfect decorum.' },
      { at: 105, label: 'Rigid Formalism', desc: 'Courtesy becomes an almost uncompromising system of rules governing every aspect of interpersonal behavior. The individual may insist on elaborate formalities, precise forms of address, and strict observance of social hierarchy regardless of context. Casual expressions of familiarity may be perceived as inappropriate or disrespectful. Spontaneous interaction and relaxed relationships become exceptionally difficult to maintain.' },
      { at: 118, label: 'Frenzied Formalism', desc: 'Social etiquette becomes an all-consuming preoccupation that dominates communication and interpersonal relationships. Every encounter is treated as a formal occasion requiring meticulous observance of protocol. The individual may continuously correct perceived breaches of etiquette, enforce elaborate conventions, and reject perfectly reasonable informal behavior. Emotional warmth, efficiency, and genuine connection are increasingly sacrificed to ceremonial correctness.' },
      { at: 138, label: 'Absolute Overformality', desc: 'Courtesy reaches an extreme state of near-total domination by rigid etiquette and ceremonial expectations. No meaningful flexibility remains in how the individual communicates or interacts with others. Every social encounter must conform to elaborate standards of politeness, hierarchy, and decorum regardless of context or practicality. Even the most intimate relationships become governed by formal distance and prescribed behavior. Respect has completely surpassed natural courtesy and become absolute overformality.' },
    ],
  },
  { // Tactlessness VS Appeasement
    key: 'diplomacy',
    label: 'Diplomacy',
    group: 'social',
    colors: ['#251f61', '#cbffec'],
    anchors: [
      { at: 0, label: 'Absolute Tactlessness', desc: 'Almost entirely incapable of communicating disagreements, criticism, or sensitive information with consideration for other people\'s feelings and circumstances. Speaks without restraint, frequently creates unnecessary hostility, and shows virtually no awareness of the interpersonal consequences of their words. Makes little effort to negotiate, compromise, or prevent conflicts, even when doing so would clearly be beneficial.' },
      { at: 15, label: 'Extreme Tactlessness', desc: 'Frequently expresses opinions and disagreements in an unnecessarily blunt, insensitive, or confrontational manner. Rarely considers how statements might be interpreted and often escalates otherwise manageable disagreements. Struggles to negotiate effectively, recognize competing interests, or find mutually acceptable solutions. Prioritizes saying what they think over maintaining productive relationships.' },
      { at: 25, label: 'Strong Tactlessness', desc: 'Generally struggles to handle disagreements and sensitive conversations diplomatically. Often communicates too directly, overlooks interpersonal sensitivities, and unintentionally creates resentment. May dismiss opposing perspectives or insist on personal positions without sufficiently considering alternative viewpoints. Can compromise when necessary but rarely approaches conflict with much finesse.' },
      { at: 35, label: 'Noticeable Bluntness', desc: 'Tends to communicate disagreements rather directly and sometimes struggles to navigate delicate interpersonal situations. Can recognize the importance of compromise but may prioritize honesty or personal convictions over tact. Occasionally damages relationships through poorly chosen words or insufficient consideration of other people\'s perspectives.' },
      { at: 45, label: 'Mild Tactlessness', desc: 'Generally capable of handling disagreements constructively but occasionally struggles with sensitive communication or negotiation. Can express opposing opinions respectfully and recognize when compromise is appropriate. However, may sometimes be too direct, insufficiently accommodating, or reluctant to adjust communication to preserve harmony.' },
      { at: 50, label: 'Moderate Diplomacy', desc: 'Displays a balanced ability to navigate disagreements, negotiate compromises, and communicate sensitive matters tactfully. Can defend personal interests while recognizing the legitimacy of opposing perspectives. Understands when cooperation is beneficial and when firm disagreement is necessary. Values peaceful resolutions without sacrificing important principles merely to avoid conflict.' },
      { at: 65, label: 'Strong Diplomacy', desc: 'Comfortable navigating disagreements and finding mutually acceptable solutions. Carefully considers the perspectives, interests, and sensitivities of others when communicating. Frequently uses tact, negotiation, and compromise to prevent unnecessary hostility. Can maintain productive relationships while firmly defending important interests and principles.' },
      { at: 75, label: 'Exceptional Diplomacy', desc: 'Possesses remarkable interpersonal judgment and negotiation skills. Can navigate highly sensitive disagreements, reconcile conflicting interests, and maintain cooperation between opposing parties. Communicates with considerable tact and understands how to achieve favorable outcomes without unnecessarily antagonizing others. Generally maintains enough assertiveness to recognize when compromise would become disadvantageous or unjustified.' },
      { at: 82, label: 'Emerging Appeasement', desc: 'Increasingly prioritizes maintaining harmony and avoiding confrontation over defending personal interests or principles. Becomes unusually willing to accommodate unreasonable demands, overlook inappropriate behavior, or make unnecessary concessions. May suppress disagreements and sacrifice legitimate concerns to prevent interpersonal tension. Diplomacy begins shifting from constructive negotiation toward excessive accommodation.' },
      { at: 88, label: 'Pronounced Appeasement', desc: 'Frequently avoids disagreement and accommodates others even when doing so is clearly disadvantageous. May tolerate unfair treatment, repeatedly surrender negotiating positions, and conceal genuine objections to preserve peaceful relationships. Struggles to establish firm boundaries and may reward unreasonable behavior through excessive concessions. Maintaining harmony becomes more important than fairness or mutual accountability.' },
      { at: 97, label: 'Extreme Appeasement', desc: 'Displays an overwhelming unwillingness to engage in meaningful disagreement or risk interpersonal conflict. Routinely abandons personal interests, convictions, and legitimate demands to satisfy others. May accept seriously unfavorable arrangements, tolerate repeated mistreatment, and make increasingly disproportionate concessions. Treats virtually every disagreement as a threat to be neutralized through submission or accommodation.' },
      { at: 105, label: 'Unconditional Appeasement', desc: 'Almost completely sacrifices personal interests and principles to maintain peaceful relationships or satisfy opposing parties. May repeatedly concede even when facing coercion, exploitation, or clearly unreasonable demands. Avoids setting boundaries and struggles to refuse requests regardless of their consequences. Negotiation effectively becomes a process of surrendering rather than finding mutually acceptable solutions.' },
      { at: 118, label: 'Frenzied Appeasement', desc: 'The avoidance of interpersonal conflict becomes an all-consuming behavioral priority. The individual may continuously accommodate contradictory demands, abandon important commitments, and sacrifice the interests of themselves or their allies to prevent confrontation. Even serious injustice or destructive behavior may be tolerated if challenging it could disturb the peace. Genuine negotiation, accountability, and principled disagreement become almost entirely impossible.' },
      { at: 138, label: 'Absolute Appeasement', desc: 'Diplomacy reaches an extreme state of near-total domination by the compulsive need to avoid disagreement and satisfy others. No meaningful capacity to defend personal interests, maintain boundaries, or resist unreasonable demands remains. Virtually any concession is considered preferable to confrontation, regardless of exploitation, injustice, or catastrophic consequences. Even fundamental principles and the well-being of others may be sacrificed to preserve superficial harmony. Diplomacy has completely surpassed constructive compromise and become absolute submission.' },
    ],
  },
  { // Inarticulateness VS Coercion
    key: 'persuasiveness',
    label: 'Persuasiveness',
    group: 'social',
    colors: ['#922b2b', '#ff6f4b'],
    anchors: [
      { at: 0, label: 'Complete Inarticulateness', desc: 'Almost entirely incapable of expressing ideas in a convincing, coherent, or compelling manner. Struggles to communicate intentions, explain reasoning, or make arguments understandable to others. Has virtually no ability to influence opinions, gain agreement, or inspire action through communication. Even straightforward attempts at persuasion are ineffective and frequently misunderstood.' },
      { at: 15, label: 'Extreme Inarticulateness', desc: 'Displays severe difficulty communicating ideas convincingly or organizing arguments effectively. Frequently struggles to find appropriate words, explain personal positions, or respond to opposing viewpoints. Messages may appear confusing, unconvincing, or poorly structured. Rarely succeeds in changing someone\'s mind through verbal or written communication.' },
      { at: 25, label: 'Strong Inarticulateness', desc: 'Generally struggles to present arguments in a convincing or engaging manner. Has difficulty explaining complex ideas, defending opinions, or communicating reasons for others to agree. May possess worthwhile ideas but frequently fails to express them effectively. Usually relies on straightforward statements rather than sophisticated reasoning or persuasive techniques.' },
      { at: 35, label: 'Noticeable Ineffectiveness', desc: 'Can communicate basic ideas and opinions but struggles to make arguments particularly convincing. May have difficulty organizing explanations, anticipating objections, or adapting arguments to different audiences. Sometimes persuades others through familiarity or shared interests but rarely through exceptional communication skills.' },
      { at: 45, label: 'Mild Persuasiveness', desc: 'Generally capable of presenting understandable arguments and occasionally influencing other people\'s opinions. Can explain personal reasoning and make reasonable cases for preferred outcomes but may struggle with particularly resistant audiences. Usually relies on sincerity, straightforward explanations, and relevant evidence rather than sophisticated persuasive techniques.' },
      { at: 50, label: 'Moderate Persuasiveness', desc: 'Displays a balanced ability to communicate arguments, influence opinions, and gain cooperation through reasoning. Can explain positions clearly, recognize opposing perspectives, and adapt communication to the audience. Understands the difference between convincing someone through legitimate arguments and forcing them to accept an outcome. Respects other people\'s freedom to disagree.' },
      { at: 65, label: 'Strong Persuasiveness', desc: 'Possesses considerable ability to present compelling arguments and influence other people\'s decisions. Communicates confidently, anticipates objections, and identifies arguments that resonate with different audiences. Can inspire agreement and motivate action through a combination of logic, emotional appeal, and effective presentation. Generally relies on voluntary cooperation rather than pressure.' },
      { at: 75, label: 'Exceptional Persuasiveness', desc: 'Displays remarkable skill in convincing others and changing established opinions. Can construct compelling arguments, communicate complex ideas accessibly, and adapt presentation to different personalities and circumstances. Frequently inspires confidence and enthusiasm through carefully chosen words and effective reasoning. Usually retains enough respect for individual autonomy to avoid deliberately overriding others\' judgment.' },
      { at: 82, label: 'Emerging Coerciveness', desc: 'Increasingly inclined to obtain agreement through pressure rather than genuine persuasion. Begins using intimidation, emotional leverage, persistent demands, or implied consequences when arguments alone prove insufficient. May struggle to accept disagreement and interpret resistance as something that must be overcome. The desire to secure compliance increasingly outweighs respect for voluntary decision-making.' },
      { at: 88, label: 'Pronounced Coerciveness', desc: 'Frequently pressures others into accepting decisions or positions against their genuine preferences. May exploit fear, guilt, dependency, authority, or social pressure to obtain compliance. Disagreement is often treated as defiance rather than a legitimate difference of opinion. Communication increasingly becomes a means of imposing outcomes instead of exchanging ideas.' },
      { at: 97, label: 'Extreme Coerciveness', desc: 'Displays an overwhelming tendency to force agreement and obedience through psychological, social, or institutional pressure. Routinely disregards other people\'s preferences and may threaten consequences, manipulate dependencies, or exploit vulnerable circumstances to secure compliance. Voluntary agreement becomes largely irrelevant as long as the desired outcome is achieved. The distinction between persuasion and intimidation is almost entirely abandoned.' },
      { at: 105, label: 'Overwhelming Coercion', desc: 'Treats other people\'s decisions and opinions as things to control rather than respect. May systematically use threats, intimidation, emotional blackmail, and severe pressure to obtain unquestioning compliance. Rarely accepts refusal as a legitimate response and may escalate pressure until resistance becomes impractical or unbearable. Communication is almost entirely oriented toward domination and obedience.' },
      { at: 118, label: 'Frenzied Coercion', desc: 'The need to impose agreement becomes an all-consuming behavioral drive. Virtually every disagreement is approached as a struggle in which the other party must eventually submit. The individual may continuously escalate psychological, social, or institutional pressure regardless of the damage caused to relationships or personal autonomy. Reasoned discussion, mutual understanding, and voluntary compromise become almost entirely irrelevant.' },
      { at: 138, label: 'Absolute Coercion', desc: 'Persuasiveness reaches an extreme state of near-total domination through compelled compliance. No meaningful respect for disagreement, independent judgment, or voluntary consent remains. Every interaction becomes an opportunity to impose the individual\'s preferred outcome, regardless of the methods or consequences involved. Resistance is considered unacceptable, and other people\'s autonomy is treated as an obstacle rather than a fundamental consideration. Persuasion has completely surpassed convincing communication and become absolute coercion.' },
    ],
  },
  { // Intimidation VS Overfamiliarity
    key: 'approachability',
    label: 'Approachability',
    group: 'social',
    colors: ['#2B2D42', '#FFD166'],
    anchors: [
      { at: 0, label: 'Absolute Intimidation', desc: 'Almost entirely incapable of making others feel comfortable approaching or interacting with them. Their presence inspires overwhelming fear, apprehension, or submission. Others may actively avoid initiating conversations, expressing disagreement, or requesting assistance because they anticipate hostility, humiliation, or retaliation. Creates an almost insurmountable social barrier between themselves and everyone around them.' },
      { at: 15, label: 'Extreme Intimidation', desc: 'Consistently appears threatening, unwelcoming, or difficult to approach. Others frequently hesitate to initiate conversations or express themselves freely in their presence. May communicate through an imposing demeanor, severe expressions, hostile responses, or an apparent intolerance for interruptions. Rarely makes an effort to reassure others or establish a welcoming atmosphere.' },
      { at: 25, label: 'Strong Intimidation', desc: 'Generally gives off an unapproachable or imposing impression. Others may feel nervous initiating interactions, asking questions, or expressing disagreement. Often appears stern, distant, demanding, or socially uninviting. Can be approached by familiar or particularly confident individuals but rarely encourages spontaneous interaction.' },
      { at: 35, label: 'Noticeable Unapproachability', desc: 'Tends to appear reserved, serious, or somewhat difficult to approach. May unintentionally discourage conversations through limited expressions of friendliness, emotional distance, or an imposing demeanor. Can interact comfortably once approached but rarely communicates an obvious willingness to engage with unfamiliar people.' },
      { at: 45, label: 'Mild Reserve', desc: 'Generally approachable but occasionally gives an impression of distance, seriousness, or limited availability. Can engage in pleasant conversations and respond positively to social approaches, although others may sometimes hesitate before initiating interaction. Usually maintains reasonable interpersonal boundaries without deliberately discouraging contact.' },
      { at: 50, label: 'Moderate Approachability', desc: 'Displays a balanced combination of openness, friendliness, and personal boundaries. Makes others reasonably comfortable initiating conversations, asking questions, or requesting assistance without encouraging excessive familiarity. Can adapt to different social circumstances and maintain a welcoming presence while preserving appropriate interpersonal distance.' },
      { at: 65, label: 'Strong Approachability', desc: 'Generally makes others feel comfortable initiating interactions and expressing themselves openly. Displays friendliness, attentiveness, and a willingness to listen. Rarely appears unnecessarily intimidating or dismissive. Can establish rapport relatively easily while maintaining sufficient awareness of personal boundaries and social context.' },
      { at: 75, label: 'Exceptional Approachability', desc: 'Possesses a remarkably welcoming and reassuring presence. Makes unfamiliar people feel comfortable initiating conversations, asking questions, and sharing concerns. Communicates openness through warmth, patience, and genuine attentiveness. Rarely creates unnecessary social barriers and generally knows how to make others feel accepted without becoming excessively familiar.' },
      { at: 82, label: 'Emerging Overfamiliarity', desc: 'Increasingly treats unfamiliar people as though an established personal relationship already exists. May become excessively casual, initiate overly personal conversations, or presume a degree of intimacy that has not been established. Begins overlooking differences in social comfort and personal boundaries. Friendliness increasingly becomes intrusive rather than reassuring.' },
      { at: 88, label: 'Pronounced Overfamiliarity', desc: 'Frequently assumes excessive familiarity with others regardless of the nature or duration of the relationship. May use intimate language, make overly personal remarks, initiate unwanted physical or emotional closeness, or behave as though personal boundaries are unnecessary. Struggles to recognize when others prefer more formal or distant interactions. Can make people uncomfortable through excessive familiarity despite having friendly intentions.' },
      { at: 97, label: 'Extreme Overfamiliarity', desc: 'Displays an overwhelming tendency to disregard appropriate interpersonal distance and social boundaries. Routinely treats acquaintances and strangers like intimate friends, assumes personal access without invitation, and involves themselves in matters that do not concern them. May interpret ordinary politeness as permission for deeper familiarity. Other people\'s discomfort rarely produces sufficient restraint.' },
      { at: 105, label: 'Unrestrained Familiarity', desc: 'Approaches virtually everyone with an excessive sense of personal closeness and entitlement to interaction. May disregard explicit requests for distance, demand emotional availability, and behave possessively toward people with whom they have little genuine relationship. Formality, privacy, and interpersonal independence are treated as unnecessary barriers. Maintaining appropriate social distance becomes exceptionally difficult.' },
      { at: 118, label: 'Frenzied Overfamiliarity', desc: 'The desire for personal closeness becomes an all-consuming social tendency. The individual may continuously impose themselves on others, seek intimate relationships prematurely, and behave as though everyone is already a close friend. Attempts to establish distance or maintain privacy are frequently ignored or interpreted as personal rejection. Ordinary social boundaries become almost entirely incompatible with their approach to relationships.' },
      { at: 138, label: 'Absolute Overfamiliarity', desc: 'Approachability reaches an extreme state of near-total domination by excessive familiarity and disregard for interpersonal boundaries. No meaningful distinction remains between strangers, acquaintances, friends, and intimate companions. The individual assumes unrestricted social access to virtually everyone and cannot meaningfully recognize or respect another person\'s desire for distance. Even explicit rejection fails to establish appropriate separation. Friendliness has completely surpassed welcoming behavior and become absolute overfamiliarity.' },
    ],
  },
  { // Obstruction VS Codependency
    key: 'cooperation',
    label: 'Cooperation',
    group: 'social',
    colors: ['#eed3ff', '#7e528f'],
    anchors: [
      { at: 0, label: 'Absolute Obstruction', desc: 'Almost entirely incapable of working constructively with others. Actively prevents collaboration, undermines collective efforts, and deliberately interferes with shared objectives. Refuses to coordinate, contribute, or accommodate even when cooperation would clearly benefit everyone involved. Treats other people\'s participation as an obstacle and may actively sabotage collective progress without meaningful justification.' },
      { at: 15, label: 'Extreme Obstruction', desc: 'Strongly resists collaborative efforts and frequently interferes with other people\'s ability to accomplish shared objectives. Rarely offers assistance, rejects coordination, and may deliberately complicate otherwise straightforward group activities. Treats cooperation as an undesirable restriction on personal freedom and frequently prioritizes individual interests at the expense of collective success.' },
      { at: 25, label: 'Strong Obstruction', desc: 'Generally reluctant to cooperate and frequently creates difficulties during collaborative activities. May withhold assistance, refuse reasonable compromises, or resist coordinating responsibilities. Often prefers working independently and struggles to recognize the importance of shared objectives. Can participate when absolutely necessary but rarely contributes enthusiastically.' },
      { at: 35, label: 'Noticeable Noncooperation', desc: 'Tends to be reluctant when collaboration requires compromising personal preferences or adjusting established habits. May participate inconsistently, resist suggestions, or struggle to coordinate effectively with others. Usually avoids deliberately undermining collective efforts but does not consistently contribute to their success.' },
      { at: 45, label: 'Mild Independence', desc: 'Generally capable of cooperating with others but prefers maintaining considerable personal autonomy. Can coordinate responsibilities, exchange assistance, and contribute to shared objectives without becoming particularly dependent on group involvement. May occasionally resist unnecessary collaboration but usually recognizes when teamwork is beneficial.' },
      { at: 50, label: 'Moderate Cooperation', desc: 'Displays a balanced ability to work independently and collaboratively. Willingly coordinates efforts, shares responsibilities, and accommodates reasonable differences to accomplish common objectives. Can offer assistance without expecting constant reciprocation and accepts support without becoming dependent. Understands the importance of both individual initiative and collective contribution.' },
      { at: 65, label: 'Strong Cooperation', desc: 'Frequently demonstrates a willingness to coordinate, assist, and contribute toward shared objectives. Communicates effectively with collaborators, accepts different perspectives, and readily adjusts personal approaches when necessary. Values teamwork and understands that collective achievements often require mutual support and compromise. Generally maintains sufficient independence to fulfill responsibilities without relying excessively on others.' },
      { at: 75, label: 'Exceptional Cooperation', desc: 'Possesses an outstanding ability to collaborate effectively with others. Actively promotes teamwork, distributes responsibilities fairly, and consistently contributes to collective success. Anticipates other people\'s needs, offers assistance proactively, and readily adapts to different working styles. Can strengthen group cohesion and coordinate complex collaborative efforts while retaining personal judgment and independence.' },
      { at: 82, label: 'Emerging Codependency', desc: 'Increasingly relies on other people\'s participation, reassurance, or approval to function effectively. Begins struggling to make independent decisions and may become uncomfortable when required to work alone. Frequently prioritizes maintaining collaborative relationships over personal autonomy or individual responsibilities. Cooperation gradually develops into excessive reliance on others.' },
      { at: 88, label: 'Pronounced Codependency', desc: 'Frequently depends on others for emotional reassurance, practical assistance, and decision-making. May struggle to establish independent objectives or complete responsibilities without constant collaboration. Becomes excessively accommodating to preserve relationships and may neglect personal needs to remain useful or indispensable to others. Individual identity and autonomy increasingly become tied to group participation.' },
      { at: 97, label: 'Extreme Codependency', desc: 'Displays an overwhelming dependence on other people\'s presence, support, and involvement. Struggles to function independently and may become distressed when separated from trusted collaborators. Frequently sacrifices personal interests, boundaries, and responsibilities to maintain relationships or avoid disappointing others. May encourage mutual dependency by making others equally reliant on their participation.' },
      { at: 105, label: 'Unhealthy Interdependence', desc: 'Cooperation becomes an almost unconditional dependence on others. The individual may be unable to make significant decisions, pursue objectives, or maintain emotional stability without constant involvement from trusted people. Personal boundaries become severely weakened, and separation or disagreement may provoke disproportionate distress. Independent functioning is increasingly perceived as unnecessary, undesirable, or threatening.' },
      { at: 118, label: 'Frenzied Codependency', desc: 'The need for constant mutual involvement becomes an all-consuming behavioral pattern. The individual may relentlessly seek reassurance, assistance, approval, and shared participation while struggling to tolerate even temporary independence. May organize virtually every aspect of life around maintaining dependent relationships and become excessively distressed by separation or reduced involvement. Individual autonomy becomes almost entirely subordinated to the need for continuous mutual reliance.' },
      { at: 138, label: 'Absolute Codependency', desc: 'Cooperation reaches an extreme state of near-total domination by mutual dependence and the inability to function independently. No meaningful distinction remains between healthy collaboration and the compulsive need for constant involvement. Personal identity, decision-making, responsibilities, and emotional stability become almost entirely dependent on other people\'s participation. Separation, autonomy, and independent action become virtually intolerable. Cooperation has completely surpassed teamwork and become absolute codependency.' },
    ],
  },
  { // Aversion VS Temptation
    key: 'seductiveness',
    label: 'Seductiveness',
    group: 'social',
    colors: ['#db3b13', '#ff006a'],
    anchors: [
      { at: 0, label: 'Absolute Aversion', desc: 'Almost entirely incapable of generating romantic, sensual, or alluring appeal. Actively avoids flirtation, romantic attention, and expressions of attraction. Displays virtually no interest in creating intimate tension or attracting potential partners. May find seductive behavior uncomfortable, undesirable, or fundamentally incompatible with personal preferences.' },
      { at: 15, label: 'Extreme Aversion', desc: 'Strongly avoids romantic and flirtatious interactions. Rarely expresses attraction, initiates romantic advances, or attempts to appear alluring. May feel uncomfortable receiving romantic attention and generally prefers emotionally neutral or strictly platonic relationships. Makes little effort to cultivate an attractive or seductive presence.' },
      { at: 25, label: 'Strong Aversion', desc: 'Generally disinterested in flirtation and seductive behavior. Rarely attempts to attract romantic attention and may deliberately discourage expressions of interest. Can appreciate affection and companionship but tends to avoid romantic tension, suggestive communication, or deliberate displays of allure.' },
      { at: 35, label: 'Noticeable Reserve', desc: 'Usually restrained when expressing romantic or sensual interest. May occasionally flirt or display attraction but generally avoids overtly seductive behavior. Can become receptive to romantic attention in comfortable circumstances but rarely initiates it. Tends to prioritize emotional familiarity and personal comfort over creating attraction.' },
      { at: 45, label: 'Mild Seductiveness', desc: 'Displays occasional romantic charm and a moderate willingness to engage in flirtation. Can express attraction, respond to advances, and create moments of romantic tension when interested. Generally prefers natural expressions of affection over deliberate attempts to captivate or tempt others.' },
      { at: 50, label: 'Moderate Seductiveness', desc: 'Displays a balanced ability and willingness to express romantic appeal. Can flirt, communicate attraction, and create mutual romantic interest without making seduction an overriding priority. Understands the difference between playful attraction and deliberate emotional manipulation. Respects mutual interest, personal boundaries, and the importance of genuine connection.' },
      { at: 65, label: 'Strong Seductiveness', desc: 'Comfortable expressing romantic and sensual appeal through charm, flirtation, confidence, and suggestive communication. Can generate attraction and establish romantic tension relatively naturally. Enjoys being desired and may deliberately cultivate an appealing presence. Generally remains attentive to mutual interest and appropriate boundaries.' },
      { at: 75, label: 'Exceptional Seductiveness', desc: 'Possesses remarkable romantic allure and an ability to captivate potential partners. Uses charm, confidence, body language, and interpersonal awareness to create compelling attraction. Frequently inspires admiration, fascination, and romantic interest. Understands how to build anticipation and romantic tension while generally respecting consent and emotional boundaries.' },
      { at: 82, label: 'Emerging Temptation', desc: 'Increasingly inclined to provoke attraction, desire, and romantic fascination in others. Begins taking particular pleasure in being desired and may deliberately create situations involving flirtation, anticipation, or romantic tension. Can become more interested in the excitement of temptation than in establishing genuine emotional connections. The desire to attract attention increasingly influences interpersonal behavior.' },
      { at: 88, label: 'Pronounced Temptation', desc: 'Frequently uses seductive behavior to provoke desire and maintain other people\'s romantic or sensual interest. May deliberately encourage attraction, create uncertainty about romantic intentions, or enjoy having multiple admirers. Increasingly prioritizes the excitement of being wanted over emotional sincerity or relationship stability. May struggle to distinguish genuine romantic interest from the gratification of being desired.' },
      { at: 97, label: 'Extreme Temptation', desc: 'Displays an overwhelming preoccupation with inspiring desire and exercising seductive influence. Frequently pursues romantic attention for its own gratification, regardless of whether a meaningful relationship is desired. May encourage emotional attachment, exploit romantic uncertainty, or deliberately cultivate jealousy and rivalry. Other people\'s feelings increasingly become secondary to the satisfaction of being irresistible.' },
      { at: 105, label: 'Unrestrained Temptation', desc: 'Seduction becomes an almost compulsive pursuit of attraction, desire, and romantic influence. The individual may continuously seek admiration, provoke temptation, and encourage romantic or sensual interest even when doing so is inappropriate or harmful to existing relationships. Personal gratification increasingly outweighs emotional responsibility, honesty, and consideration for others.' },
      { at: 118, label: 'Frenzied Temptation', desc: 'The desire to captivate and tempt others becomes an all-consuming behavioral drive. Nearly every social interaction may become an opportunity to provoke attraction, stimulate desire, or reinforce personal desirability. The individual may relentlessly pursue admiration and romantic attention while neglecting genuine intimacy, emotional stability, and existing commitments. Being desired becomes more important than understanding or reciprocating another person\'s feelings.' },
      { at: 138, label: 'Absolute Temptation', desc: 'Seductiveness reaches an extreme state of near-total domination by the pursuit of desire and romantic influence. No meaningful restraint remains in the compulsion to attract, captivate, and tempt others. Virtually every interaction becomes an opportunity to provoke fascination or secure admiration, regardless of context, emotional consequences, or personal commitments. Genuine intimacy, sincerity, and mutual consideration are almost entirely subordinated to the gratification of being desired. Seduction has completely surpassed ordinary romantic allure and become absolute temptation.' },
    ],
  },
  { // Humorlessness VS Buffoonery
    key: 'humor',
    label: 'Humor',
    group: 'social',
    colors: ['#ffad6a', '#f7ca00'],
    anchors: [
      { at: 0, label: 'Absolute Humorlessness', desc: 'Almost entirely incapable of appreciating, understanding, or expressing humor. Rarely laughs, jokes, or responds positively to amusing situations. Treats virtually every interaction with complete seriousness and may find humor unnecessary, distracting, or inappropriate. Displays virtually no ability to recognize comedic opportunities or bring amusement to others.' },
      { at: 15, label: 'Extreme Humorlessness', desc: 'Strongly dislikes joking, playful behavior, and comedic interaction. Rarely laughs and frequently responds to humor with indifference, discomfort, or disapproval. Tends to interpret conversations literally and may struggle to recognize sarcasm, irony, or playful exaggeration. Places considerable importance on seriousness, discipline, and practical communication.' },
      { at: 25, label: 'Strong Humorlessness', desc: 'Generally serious and rarely inclined to make jokes or participate in playful interactions. Can appreciate straightforward comedy occasionally but has little interest in actively creating amusement. Often prioritizes practicality and sincerity over entertainment. May unintentionally appear stern, rigid, or difficult to amuse.' },
      { at: 35, label: 'Noticeable Seriousness', desc: 'Usually maintains a serious disposition but can occasionally appreciate or participate in humor. May laugh at familiar jokes or amusing situations without frequently initiating comedic interactions. Tends to prefer appropriate, restrained humor and may become uncomfortable when joking interferes with important discussions or responsibilities.' },
      { at: 45, label: 'Mild Seriousness', desc: 'Generally capable of appreciating humor and engaging in occasional playful exchanges. Can recognize amusing situations and make jokes when circumstances are appropriate. However, rarely makes humor a major part of their personality and generally knows when seriousness is more suitable.' },
      { at: 50, label: 'Moderate Humor', desc: 'Displays a balanced appreciation and expression of humor. Can make jokes, recognize amusing situations, and participate in playful interactions without constantly seeking entertainment. Understands when humor can improve an atmosphere and when it would be inappropriate. Maintains the ability to be both serious and lighthearted depending on circumstances.' },
      { at: 65, label: 'Strong Humor', desc: 'Frequently enjoys joking, laughing, and making others smile. Naturally recognizes opportunities for humor and often uses wit, playful remarks, and comedic observations to improve social interactions. Can lighten tense situations and make ordinary experiences more entertaining. Generally retains enough awareness to avoid disrupting serious circumstances.' },
      { at: 75, label: 'Exceptional Humor', desc: 'Possesses remarkable comedic ability and an enthusiastic appreciation for amusement. Frequently entertains others through wit, storytelling, improvisation, exaggeration, and playful observations. Can make even ordinary situations enjoyable and naturally lifts the mood of surrounding people. Usually demonstrates sufficient judgment to balance comedy with seriousness when necessary.' },
      { at: 82, label: 'Emerging Buffoonery', desc: 'Increasingly prioritizes entertainment and comedic expression over situational appropriateness. Begins making unnecessary jokes, exaggerating behavior, and turning ordinary interactions into opportunities for amusement. May interrupt serious discussions with humor or behave foolishly to attract laughter and attention. The desire to entertain increasingly interferes with judgment and social awareness.' },
      { at: 88, label: 'Pronounced Buffoonery', desc: 'Frequently behaves in an exaggerated, ridiculous, or deliberately foolish manner to entertain others. Struggles to remain serious even when circumstances require it and may constantly make jokes at inappropriate moments. Often resorts to slapstick, absurdity, childish antics, and excessive clowning. The pursuit of laughter increasingly takes precedence over dignity, efficiency, and situational awareness.' },
      { at: 97, label: 'Extreme Buffoonery', desc: 'Displays an overwhelming compulsion to turn virtually every situation into a comedic performance. Rarely treats serious matters with appropriate gravity and may deliberately embarrass themselves or others for entertainment. Frequently disrupts conversations, responsibilities, and important events through excessive joking or ridiculous behavior. Appearing amusing becomes more important than being taken seriously or behaving appropriately.' },
      { at: 105, label: 'Unrestrained Foolery', desc: 'Humor becomes an almost uncontrollable behavioral impulse. The individual may constantly joke, perform exaggerated antics, make inappropriate remarks, and behave absurdly regardless of circumstances. Struggles to recognize when others are uncomfortable or when a situation demands restraint. Serious communication and responsible behavior become exceptionally difficult to maintain.' },
      { at: 118, label: 'Frenzied Buffoonery', desc: 'The pursuit of amusement becomes an all-consuming behavioral pattern. Virtually every interaction is transformed into an opportunity for jokes, ridiculous performances, exaggerated reactions, or disruptive antics. The individual may laugh uncontrollably, deliberately undermine serious situations, and continue clowning despite repeated disapproval. Responsibility, dignity, and situational awareness become almost entirely subordinated to the desire to entertain.' },
      { at: 138, label: 'Absolute Buffoonery', desc: 'Humor reaches an extreme state of near-total domination over behavior and judgment. No meaningful capacity to distinguish appropriate comedy from serious circumstances remains. Virtually every situation becomes an opportunity for absurdity, foolishness, and entertainment, regardless of consequences or the needs of others. The individual may be incapable of maintaining a serious demeanor even during profoundly important or distressing events. Humor has completely surpassed ordinary playfulness and become absolute buffoonery.' },
    ],
  },
  { // Callousness VS Overaffection
    key: 'tenderness',
    label: 'Tenderness',
    group: 'social',
    colors: ['#534451', '#df83a5'],
    anchors:[
      { at: 0, label: 'Absolute Callousness', desc: 'Almost entirely incapable of displaying warmth, gentleness, affection, or emotional tenderness toward others. Shows virtually no concern for emotional vulnerability and may respond to suffering, affection, or expressions of attachment with indifference or contempt. Avoids comforting gestures and treats emotional closeness as unnecessary or undesirable. Displays almost no inclination to nurture, reassure, or make others feel cherished.' },
      { at: 15, label: 'Extreme Callousness', desc: 'Strongly suppresses expressions of affection and emotional warmth. Rarely offers comfort, reassurance, or gentle treatment, even toward people with whom they share close relationships. May regard tenderness as weakness, unnecessary sentimentality, or an inconvenience. Often appears emotionally cold, harsh, and uncomfortable with vulnerability.' },
      { at: 25, label: 'Strong Callousness', desc: 'Generally reserved and emotionally unexpressive. Rarely initiates affectionate gestures or provides spontaneous comfort to others. May struggle to respond gently to emotional vulnerability and often prioritizes practicality over warmth. Can maintain relationships and fulfill responsibilities but seldom communicates affection in an openly tender manner.' },
      { at: 35, label: 'Noticeable Emotional Reserve', desc: 'Tends to express affection cautiously and maintains considerable emotional distance. Can demonstrate concern through practical assistance or quiet loyalty but rarely uses affectionate words or gestures. May feel uncomfortable with prolonged emotional intimacy and sometimes struggle to provide the gentleness others expect.' },
      { at: 45, label: 'Mild Reserve', desc: 'Generally capable of expressing affection and treating others gently but prefers moderation and personal space. Can offer comfort, reassurance, and affectionate gestures when appropriate without making them a constant feature of interactions. Usually balances emotional warmth with independence and restraint.' },
      { at: 50, label: 'Moderate Tenderness', desc: 'Displays a balanced capacity for affection, warmth, gentleness, and emotional closeness. Can comfort others, express appreciation, and demonstrate physical or emotional affection when appropriate. Understands the importance of intimacy while respecting personal boundaries and individual preferences. Neither excessively detached nor excessively affectionate.' },
      { at: 65, label: 'Strong Tenderness', desc: 'Frequently demonstrates warmth, affection, and consideration toward people they care about. Enjoys comforting others, expressing appreciation, and creating emotionally reassuring environments. Often uses gentle communication and affectionate gestures to strengthen relationships. Generally recognizes when affection is welcome and respects the emotional needs of others.' },
      { at: 75, label: 'Exceptional Tenderness', desc: 'Possesses an unusually strong capacity for warmth, gentleness, and affectionate expression. Frequently seeks opportunities to comfort, reassure, nurture, and make loved ones feel valued. Is openly affectionate and emotionally attentive, often expressing care through thoughtful gestures, physical affection, and sincere reassurance. Generally retains enough restraint to respect other people\'s preferences and boundaries.' },
      { at: 82, label: 'Emerging Overaffection', desc: 'Increasingly inclined to express affection more frequently or intensely than circumstances warrant. May seek additional physical closeness, reassurance, and emotional intimacy even when others prefer a more restrained approach. Begins struggling to recognize differences in affectionate preferences and personal space. The desire to demonstrate care increasingly risks becoming overwhelming.' },
      { at: 88, label: 'Pronounced Overaffection', desc: 'Frequently overwhelms others with excessive displays of affection, attention, and emotional closeness. May constantly seek hugs, reassurance, intimate conversations, or expressions of mutual attachment. Struggles to recognize when affection becomes inconvenient or unwanted. Can become emotionally demanding and excessively attached, making it difficult for others to maintain comfortable interpersonal distance.' },
      { at: 97, label: 'Extreme Overaffection', desc: 'Displays an overwhelming need to give and receive affection. May become excessively clingy, physically affectionate, emotionally demonstrative, and dependent on constant expressions of closeness. Personal boundaries and individual preferences receive insufficient consideration when they conflict with the desire for intimacy. Can struggle to tolerate emotional distance, temporary separation, or restrained expressions of affection.' },
      { at: 105, label: 'Unrestrained Affection', desc: 'Tenderness becomes an almost uncontrollable behavioral impulse. The individual may constantly seek physical contact, emotional reassurance, and intimate interaction regardless of the situation. Struggles to recognize when others need solitude, privacy, or emotional independence. Affection becomes increasingly demanding and may unintentionally create discomfort or emotional pressure.' },
      { at: 118, label: 'Frenzied Overaffection', desc: 'The desire to express and receive tenderness becomes an all-consuming emotional drive. The individual may relentlessly seek closeness, reassurance, physical affection, and emotional intimacy while struggling to tolerate even ordinary interpersonal distance. May become excessively possessive, clingy, or distressed when affection is not reciprocated with equal intensity. Other people\'s independence and personal boundaries become increasingly difficult to respect.' },
      { at: 138, label: 'Absolute Overaffection', desc: 'Tenderness reaches an extreme state of near-total domination by the compulsion for affection and emotional closeness. No meaningful capacity to moderate affectionate impulses or respect another person\'s need for distance remains. Virtually every interaction becomes an opportunity to seek or impose intimacy, regardless of circumstances, consent, or consequences. Emotional independence, personal space, and restrained expressions of attachment become almost entirely intolerable. Tenderness has completely surpassed ordinary affection and become absolute overaffection.' },
    ],
  },

  // MIND ----------------------------------------------
  // ----------------------------------------------
  { // Naivety VS Deviousness
    key: 'cunning',
    label: 'Cunning',
    group: 'mind',
    colors: ['#A8D8B9', '#142cb3'],
    anchors: [
      { at: 0, label: 'Absolute Naivety', desc: 'Almost entirely incapable of recognizing deception, hidden intentions, manipulation, or ulterior motives. Trusts others unquestioningly and struggles to anticipate dishonesty or exploitation, even when warning signs are obvious. Rarely considers that people might act deceptively or pursue concealed agendas. Approaches virtually every interaction with complete innocence and an inability to recognize calculated behavior.' },
      { at: 15, label: 'Extreme Naivety', desc: 'Displays exceptionally little suspicion or awareness of other people\'s hidden intentions. Frequently takes statements at face value, trusts unreliable individuals, and struggles to recognize manipulation. Has difficulty anticipating consequences or identifying situations in which caution would be appropriate. Often becomes vulnerable to deception because of excessive trust and limited strategic awareness.' },
      { at: 25, label: 'Strong Naivety', desc: 'Generally trusting, straightforward, and inexperienced in recognizing deceptive behavior. Rarely suspects ulterior motives and may overlook warning signs when dealing with dishonest individuals. Tends to assume that others are acting sincerely and struggles with indirect communication or strategic interpersonal situations. Can exercise ordinary judgment but lacks considerable insight into deception and hidden agendas.' },
      { at: 35, label: 'Noticeable Innocence', desc: 'Usually approaches people and situations with relatively straightforward expectations. Can recognize obvious dishonesty but may struggle to identify subtle manipulation, concealed intentions, or complicated schemes. Tends to prefer direct communication over strategic maneuvering. Occasionally misjudges situations because of excessive trust or insufficient suspicion.' },
      { at: 45, label: 'Mild Straightforwardness', desc: 'Generally possesses reasonable judgment and can recognize common forms of deception, although rarely approaches situations with extensive suspicion. Usually prefers honest communication and uncomplicated solutions. Can identify questionable intentions when sufficient evidence exists but may occasionally overlook subtle ulterior motives.' },
      { at: 50, label: 'Moderate Cunning', desc: 'Displays a balanced combination of trust, caution, strategic awareness, and interpersonal insight. Can recognize deception and anticipate hidden motives without automatically assuming everyone is dishonest. Understands when strategic thinking, discretion, or indirect approaches are useful while generally preferring straightforward and ethical conduct. Neither excessively gullible nor unnecessarily suspicious.' },
      { at: 65, label: 'Strong Cunning', desc: 'Possesses considerable awareness of hidden intentions, deceptive behavior, and strategic opportunities. Frequently anticipates other people\'s reactions and recognizes situations in which information or timing can influence outcomes. Can employ clever tactics, conceal unnecessary information, and adapt plans to changing circumstances. Generally uses strategic intelligence without deliberately exploiting others.' },
      { at: 75, label: 'Exceptional Cunning', desc: 'Displays remarkable strategic awareness, resourcefulness, and ability to recognize concealed motives. Can anticipate complicated interpersonal situations, identify weaknesses in arguments, and develop clever solutions to difficult problems. Frequently thinks several steps ahead and knows when to reveal or withhold information. Usually retains enough integrity to distinguish clever strategy from deliberate exploitation.' },
      { at: 82, label: 'Emerging Deviousness', desc: 'Increasingly inclined to use deception, misdirection, and concealed intentions to achieve personal objectives. Begins treating honesty as optional when strategic advantages are available. May deliberately withhold important information, disguise motives, or exploit others\' assumptions. Strategic intelligence increasingly becomes directed toward personal advantage rather than mutually beneficial outcomes.' },
      { at: 88, label: 'Pronounced Deviousness', desc: 'Frequently employs dishonesty, calculated misdirection, and elaborate schemes to influence situations in their favor. Often conceals genuine intentions and presents misleading versions of events to avoid suspicion. May exploit trust, manipulate expectations, and take advantage of other people\'s lack of awareness. Treats straightforward honesty as an unnecessary limitation when deception offers a more convenient outcome.' },
      { at: 97, label: 'Extreme Deviousness', desc: 'Displays an overwhelming tendency to approach situations through deception, concealment, and calculated manipulation. Routinely constructs misleading narratives, exploits vulnerabilities, and uses dishonest strategies to obtain desired outcomes. Rarely reveals genuine intentions and frequently treats other people as pieces in an elaborate strategic game. Honesty, transparency, and mutual trust become secondary to maintaining an advantage.' },
      { at: 105, label: 'Masterful Deviousness', desc: 'Possesses an exceptionally sophisticated inclination toward calculated deception and strategic exploitation. May maintain elaborate false appearances, manipulate competing interests, and conceal multiple layers of intention. Frequently anticipates suspicion and adapts deceptive behavior to preserve credibility. Genuine transparency becomes increasingly rare, as nearly every interaction is evaluated for opportunities to gain an advantage.' },
      { at: 118, label: 'Frenzied Deviousness', desc: 'Deception becomes an all-consuming approach to understanding and interacting with the world. The individual may instinctively distrust straightforward solutions and continually seek hidden advantages, concealed motives, and opportunities for manipulation. Even ordinary interactions become complicated by unnecessary secrecy and calculated dishonesty. Genuine trust, openness, and spontaneous cooperation become almost entirely incompatible with their behavior.' },
      { at: 138, label: 'Absolute Deviousness', desc: 'Cunning reaches an extreme state of near-total domination by deception and concealed strategic intent. No meaningful commitment to honesty, transparency, or straightforward interaction remains. Virtually every situation is approached as an opportunity to mislead, outmaneuver, or exploit others, regardless of necessity or consequences. Other people\'s trust becomes merely another resource to manipulate, and even the simplest interactions may involve hidden agendas. Strategic intelligence has completely surpassed cleverness and become absolute deviousness.' },
    ],
  },
  { // Ignorance VS Voyeurism
      key: 'curiosity',
      label: 'Curiosity',
      group: 'mind',
      colors: ['#9e8b56', '#24004d'],
      anchors: [
        { at: 0, label: 'Complete Ignorance', desc: 'Displays virtually no curiosity or desire to acquire knowledge. Shows little interest in understanding the surrounding world, exploring unfamiliar subjects, or questioning existing information. Remains entirely indifferent to things beyond immediate needs and experiences.' },
        { at: 15, label: 'Extreme Ignorance', desc: 'Rarely demonstrates interest in learning or discovering anything new. Avoids unfamiliar information and makes little effort to understand things beyond what is already known. Usually accepts a limited understanding of the world without questioning it.' },
        { at: 25, label: 'Strong Ignorance', desc: 'Generally uninterested in exploring unfamiliar subjects or acquiring additional knowledge. Prefers familiar experiences and established routines over discovery. May occasionally ask questions but rarely pursues answers beyond what is immediately necessary.' },
        { at: 35, label: 'Noticeable Disinterest', desc: 'Displays limited curiosity toward unfamiliar ideas, experiences, and information. Can become interested in certain subjects but rarely investigates them deeply. Usually requires a practical reason or external incentive to explore something new.' },
        { at: 45, label: 'Mild Disinterest', desc: 'Generally curious about things relevant to personal interests and everyday experiences but rarely goes out of the way to investigate unfamiliar subjects. Can appreciate new information without feeling a strong need to pursue it.' },
        { at: 50, label: 'Moderate Curiosity', desc: 'Displays a balanced level of curiosity. Interested in discovering new things, asking questions, and understanding unfamiliar subjects while remaining comfortable with uncertainty and not knowing everything. Knows when further investigation is worthwhile.' },
        { at: 65, label: 'Active Curiosity', desc: 'Frequently seeks new information, explores unfamiliar subjects, and asks questions to deepen understanding. Enjoys discovering hidden details and investigating interesting phenomena. Often goes beyond surface-level explanations but generally respects boundaries and privacy.' },
        { at: 75, label: 'Strong Curiosity', desc: 'Possesses an intense desire to understand the surrounding world and uncover unfamiliar information. Frequently investigates subjects in considerable depth and finds it difficult to leave unanswered questions alone. May occasionally become intrusive or overly persistent when pursuing interesting discoveries.' },
        { at: 82, label: 'Emerging Voyeurism', desc: 'Curiosity increasingly shifts toward observing and uncovering information that is private, concealed, or not intended to be discovered. Develops a fascination with other people\'s personal affairs, secrets, and hidden behaviors. May begin disregarding privacy boundaries in pursuit of satisfying curiosity.' },
        { at: 88, label: 'Pronounced Voyeurism', desc: 'Displays an excessive fascination with observing others without their knowledge or consent. Frequently seeks access to private information, intimate situations, and concealed activities. The desire to witness or discover things becomes increasingly difficult to restrain, even when doing so violates personal boundaries.' },
        { at: 97, label: 'Extreme Voyeurism', desc: 'Curiosity becomes heavily fixated on private and intimate aspects of other people\'s lives. Repeatedly seeks opportunities to observe, investigate, or uncover information that others deliberately keep concealed. Personal privacy and the discomfort of others receive little consideration compared to the satisfaction of discovering something hidden.' },
        { at: 105, label: 'Unrestrained Voyeurism', desc: 'The compulsion to observe and uncover private information becomes exceptionally difficult to control. Ordinary curiosity is increasingly replaced by persistent intrusive attention toward other people\'s concealed activities and personal affairs. Ethical boundaries and the potential consequences of invading privacy are frequently disregarded.' },
        { at: 118, label: 'Obsessive Voyeurism', desc: 'Curiosity becomes an all-consuming fixation on witnessing, discovering, and monitoring things that are hidden from ordinary observation. The individual may devote substantial attention and effort to satisfying this fixation, struggling to redirect their attention toward unrelated interests. Respect for privacy and personal boundaries becomes severely diminished.' },
        { at: 138, label: 'Absolute Voyeurism', desc: 'The desire to observe and uncover concealed aspects of reality reaches an extreme state of near-total psychological domination. No meaningful restraint remains regarding the pursuit of private information or unauthorized observation. The individual becomes overwhelmingly preoccupied with seeing what is hidden, regardless of consent, ethical boundaries, personal consequences, or the harm caused to others.' },
      ],
    },
    { // Haste VS Doormatism
        key: 'patience',
        label: 'Patience',
        group: 'mind',
        colors: ['#F2E30D', '#d1ffff'],
        anchors: [
          { at: 0, label: 'Complete Haste', desc: 'Displays virtually no patience or tolerance for waiting. Constantly seeks immediate results and becomes intensely frustrated by even minor delays. Rarely considers long-term consequences, struggles to postpone gratification, and may abandon worthwhile endeavors simply because they require time.' },
          { at: 15, label: 'Extreme Haste', desc: 'Has an overwhelming need for immediate progress and gratification. Becomes irritated by waiting, slow processes, and prolonged explanations. Frequently rushes decisions and actions, often sacrificing quality and careful consideration for speed.' },
          { at: 25, label: 'Strong Impatience', desc: 'Generally struggles to tolerate delays, uncertainty, and slow progress. Prefers quick solutions and immediate responses, becoming restless when things do not proceed at the desired pace. May rush others or prematurely abandon tasks that require sustained effort.' },
          { at: 35, label: 'Noticeable Impatience', desc: 'Frequently becomes restless when forced to wait or work toward distant objectives. Prefers efficient solutions and may occasionally pressure others to move faster. Can exercise patience when necessary but finds prolonged delays frustrating.' },
          { at: 45, label: 'Mild Impatience', desc: 'Generally capable of waiting and maintaining composure but prefers things to progress at a reasonable pace. May occasionally become frustrated by unnecessary delays, inefficiency, or repeated setbacks. Understands that some objectives require time and effort.' },
          { at: 50, label: 'Moderate Patience', desc: 'Displays a balanced capacity for patience and urgency. Can wait when circumstances require it while recognizing when immediate action is necessary. Maintains reasonable composure during delays without becoming excessively passive or needlessly rushing decisions.' },
          { at: 65, label: 'Strong Patience', desc: 'Comfortably tolerates delays, difficulties, and prolonged efforts without becoming easily frustrated. Willingly invests time in achieving worthwhile objectives and can remain composed when others make mistakes. Generally avoids pressuring people unnecessarily while still knowing when to demand progress.' },
          { at: 75, label: 'Exceptional Patience', desc: 'Possesses considerable tolerance for waiting, setbacks, and difficult circumstances. Rarely loses composure when things move slowly and can endure prolonged uncertainty without significant distress. May occasionally tolerate unnecessary delays or unreasonable behavior longer than appropriate.' },
          { at: 82, label: 'Emerging Doormatism', desc: 'Increasingly struggles to establish limits on how much inconvenience, waiting, and mistreatment can be tolerated. Frequently prioritizes other people\'s schedules, demands, and comfort over personal needs. May hesitate to express dissatisfaction or insist on reasonable treatment.' },
          { at: 88, label: 'Pronounced Doormatism', desc: 'Frequently tolerates unreasonable demands, repeated disrespect, and unfair treatment without meaningful resistance. Has considerable difficulty saying no, asserting personal needs, or challenging people who take advantage of their patience. May sacrifice personal time and well-being to avoid disappointing others.' },
          { at: 97, label: 'Extreme Doormatism', desc: 'Displays an overwhelming tendency to accommodate others regardless of personal inconvenience or unfairness. Rarely establishes or enforces boundaries, even when subjected to persistent exploitation or disrespect. May routinely suppress personal frustration and accept unreasonable treatment to preserve relationships or avoid confrontation.' },
          { at: 105, label: 'Unconditional Submission', desc: 'Personal needs, preferences, and boundaries are consistently subordinated to the expectations of others. Almost incapable of refusing requests or demanding reciprocal consideration, even under severely unreasonable circumstances. Endures substantial inconvenience and mistreatment rather than risk conflict, rejection, or disapproval.' },
          { at: 118, label: 'Absolute Doormatism', desc: 'The tendency to accommodate and submit becomes an all-consuming behavioral pattern. Virtually every demand from others is treated as something that must be tolerated, regardless of fairness, personal consequences, or emotional distress. Meaningful self-assertion becomes exceptionally difficult, and personal boundaries are almost entirely neglected.' },
          { at: 138, label: 'Total Self-Subordination', desc: 'Displays an extreme and nearly unconditional willingness to sacrifice personal interests, dignity, autonomy, and well-being for others. No meaningful resistance to unreasonable expectations or persistent mistreatment remains. The individual accepts virtually any burden imposed upon them, treating personal suffering and exploitation as preferable to refusing, objecting, or asserting independence.' },
        ],
    },
    { // Inflexibility VS Conformism
        key: 'adaptability',
        label: 'Adaptability',
        group: 'mind',
        colors: ['#7C80DE', '#BB1629'],
        anchors: [
          { at: 0, label: 'Absolute Inflexibility', desc: 'Virtually incapable of adapting to changing circumstances, unfamiliar environments, or alternative ways of thinking. Rigidly adheres to established habits, beliefs, and methods regardless of their effectiveness. Rejects change almost instinctively and may prefer failure over abandoning familiar principles or routines.' },
          { at: 15, label: 'Extreme Inflexibility', desc: 'Strongly resists changes to established routines, expectations, and beliefs. Experiences considerable difficulty adjusting to unfamiliar situations and frequently rejects alternative approaches. Prefers predictable circumstances and may become distressed or frustrated when forced outside familiar patterns.' },
          { at: 25, label: 'Strong Inflexibility', desc: 'Generally reluctant to change established habits, opinions, and methods. Prefers familiar approaches even when alternatives may be more effective. Can adapt when absolutely necessary but often requires considerable time, justification, or external pressure to do so.' },
          { at: 35, label: 'Noticeable Rigidity', desc: 'Usually prefers consistency and familiar ways of doing things. Can struggle with unexpected changes and may initially resist unfamiliar ideas or approaches. Eventually adapts when circumstances demand it but tends to preserve existing preferences whenever possible.' },
          { at: 45, label: 'Mild Inflexibility', desc: 'Generally comfortable with established routines and personal convictions but remains reasonably open to change. May hesitate when confronted with unfamiliar circumstances or unconventional approaches but can adjust without excessive difficulty. Prefers stability without being entirely dependent on it.' },
          { at: 50, label: 'Moderate Adaptability', desc: 'Displays a balanced capacity to maintain personal principles while adjusting to changing circumstances. Can embrace new approaches without automatically abandoning established preferences. Knows when flexibility is beneficial and when consistency is more appropriate.' },
          { at: 65, label: 'Strong Adaptability', desc: 'Readily adjusts to unfamiliar situations, changing expectations, and alternative approaches. Can reconsider established beliefs and modify behavior when circumstances warrant it. Remains relatively comfortable with uncertainty and understands that different environments may require different responses.' },
          { at: 75, label: 'Exceptional Adaptability', desc: 'Possesses considerable flexibility in behavior, thinking, and decision-making. Quickly adjusts to unfamiliar environments and readily accommodates different perspectives, expectations, and social circumstances. Rarely becomes attached to a single method and can reinvent personal approaches when necessary.' },
          { at: 82, label: 'Emerging Conformism', desc: 'Increasingly prioritizes fitting into surrounding environments over maintaining independent preferences and opinions. Frequently adjusts personal behavior, attitudes, and decisions to match social expectations. May begin suppressing individual differences to avoid standing out or attracting disapproval.' },
          { at: 88, label: 'Pronounced Conformism', desc: 'Strongly influenced by prevailing social norms, group expectations, and external opinions. Frequently adopts the attitudes and behaviors of surrounding people, even when they conflict with personal convictions. Experiences considerable discomfort when perceived as different and may sacrifice individuality to maintain acceptance.' },
          { at: 97, label: 'Extreme Conformism', desc: 'Personal identity and independent judgment become heavily subordinated to external expectations. Routinely changes opinions, preferences, and behavior to match whichever group or environment is currently influential. Rarely challenges collective beliefs and may abandon deeply held convictions to avoid exclusion or disagreement.' },
          { at: 105, label: 'Unconditional Conformism', desc: 'Almost entirely dependent on external standards to determine appropriate beliefs, behavior, and decisions. Consistently adopts the expectations of surrounding authorities or social groups with little independent evaluation. Personal convictions become secondary to maintaining approval, belonging, and social compatibility.' },
          { at: 118, label: 'Total Conformism', desc: 'Individuality becomes severely diminished by an overwhelming need to imitate and accommodate external expectations. The individual almost completely abandons independent preferences, opinions, and behavioral standards in favor of whatever environment they inhabit. Contradicting the surrounding group or expressing an unconventional position becomes exceptionally difficult.' },
          { at: 138, label: 'Absolute Conformism', desc: 'The need to conform reaches an extreme state of near-total psychological domination. No meaningful independence of thought, preference, or behavioral expression remains when external expectations are present. The individual unconditionally mirrors surrounding norms, authorities, and collective attitudes, regardless of contradictions, personal convictions, or the consequences of abandoning individual identity.' },
        ],
      },
      { // Dogmatism VS Gullibility
          key: 'openness',
          label: 'Openness',
          group: 'mind',
          colors: ['#cc8500', '#3b2fa3'],
          anchors: [
            { at: 0, label: 'Absolute Dogmatism', desc: 'Displays virtually no openness to alternative perspectives, unfamiliar ideas, or contradictory information. Treats existing beliefs as unquestionably correct and rejects anything that challenges them. Incapable of meaningfully reconsidering established convictions, even when confronted with overwhelming evidence.' },
            { at: 15, label: 'Extreme Dogmatism', desc: 'Strongly resistant to unfamiliar ideas and opposing viewpoints. Frequently dismisses information that contradicts established beliefs and interprets disagreement as ignorance, hostility, or an attack on personal convictions. Rarely considers that existing assumptions might be mistaken.' },
            { at: 25, label: 'Strong Dogmatism', desc: 'Generally attached to established beliefs and reluctant to entertain alternative interpretations. Tends to favor information that confirms existing convictions while questioning or dismissing contradictory perspectives. Can acknowledge different opinions but rarely allows them to meaningfully influence personal judgment.' },
            { at: 35, label: 'Noticeable Rigidity', desc: 'Usually approaches unfamiliar ideas with skepticism and prefers established explanations. May initially resist perspectives that challenge personal assumptions but remains capable of reconsidering them when presented with convincing arguments. Often requires substantial justification before accepting unfamiliar viewpoints.' },
            { at: 45, label: 'Mild Dogmatism', desc: 'Generally maintains relatively firm beliefs but remains reasonably receptive to alternative perspectives. Prefers familiar explanations and may occasionally dismiss unconventional ideas prematurely. Can revise opinions when sufficient evidence or compelling reasoning is provided.' },
            { at: 50, label: 'Moderate Openness', desc: 'Displays a balanced willingness to consider unfamiliar ideas, alternative perspectives, and contradictory information. Neither accepts claims automatically nor rejects them simply because they challenge existing beliefs. Combines intellectual flexibility with reasonable skepticism and independent judgment.' },
            { at: 65, label: 'Strong Openness', desc: 'Actively explores unfamiliar concepts, unconventional perspectives, and competing explanations. Willingly questions established assumptions and considers ideas that challenge personal convictions. Generally distinguishes between entertaining an idea and accepting it as true.' },
            { at: 75, label: 'Exceptional Openness', desc: 'Possesses considerable intellectual receptiveness and willingness to reconsider established beliefs. Frequently explores unconventional theories, unfamiliar philosophies, and alternative interpretations without immediately dismissing them. May occasionally give insufficient scrutiny to particularly intriguing or persuasive claims.' },
            { at: 82, label: 'Emerging Gullibility', desc: 'Increasingly inclined to accept unfamiliar claims and explanations without sufficient critical examination. Enthusiasm for new ideas begins to outweigh skepticism, making exaggerated statements and questionable information more persuasive. May confuse being open-minded with giving every claim equal credibility.' },
            { at: 88, label: 'Pronounced Gullibility', desc: 'Frequently accepts information, promises, and explanations with limited verification. Becomes easily persuaded by confident presentations, emotional appeals, and seemingly convincing arguments. Often struggles to distinguish credible information from speculation, manipulation, or deliberate deception.' },
            { at: 97, label: 'Extreme Gullibility', desc: 'Displays very little resistance to misleading claims and questionable sources of information. Readily adopts unfamiliar beliefs based on superficial credibility, personal appeal, or the confidence of whoever presents them. Frequently overlooks contradictions and warning signs, placing excessive trust in information without establishing its reliability.' },
            { at: 105, label: 'Uncritical Acceptance', desc: 'Critical evaluation becomes severely diminished when encountering new information or persuasive claims. Almost automatically accepts assertions presented with sufficient confidence or apparent authority. Rarely verifies important information, questions questionable premises, or considers the possibility of intentional deception.' },
            { at: 118, label: 'Absolute Gullibility', desc: 'The willingness to believe becomes an overwhelming behavioral tendency. Almost any unfamiliar explanation, extraordinary claim, or persuasive narrative can be accepted with little resistance. Contradictory evidence and obvious inconsistencies are frequently ignored, while trust is extended to sources regardless of their demonstrated reliability.' },
            { at: 138, label: 'Total Credulity', desc: 'Displays an extreme and nearly unconditional acceptance of external claims and representations. No meaningful skepticism or independent verification remains when confronted with persuasive information. The individual becomes exceptionally vulnerable to manipulation, deception, and fabricated explanations, accepting virtually anything presented as credible regardless of its plausibility, contradictions, or consequences.' },
          ],
        },
        { // Folly VS Pedantry
            key: 'wisdom',
            label: 'Wisdom',
            group: 'mind',
            colors: ['#e0e0e0', '#384046'],
            anchors: [
              { at: 0, label: 'Absolute Folly', desc: 'Displays virtually no capacity for sound judgment, practical reasoning, or thoughtful decision-making. Consistently acts without considering consequences, fails to recognize obvious mistakes, and repeatedly makes irrational choices despite clear evidence of their harmfulness. Demonstrates little ability to learn from experience or distinguish sensible decisions from reckless ones.' },
              { at: 15, label: 'Extreme Folly', desc: 'Frequently makes deeply imprudent decisions and demonstrates very poor judgment. Struggles to anticipate consequences, recognize risks, or understand the broader implications of personal actions. Often prioritizes immediate impulses over long-term well-being and may repeat the same mistakes despite previous failures.' },
              { at: 25, label: 'Strong Foolishness', desc: 'Generally demonstrates poor practical judgment and limited foresight. Frequently overlooks important considerations, misinterprets situations, and makes decisions without sufficient reflection. Can occasionally reach sensible conclusions but struggles to consistently apply experience and reason.' },
              { at: 35, label: 'Noticeable Foolishness', desc: 'Often acts impulsively or reaches conclusions without adequately considering available information. Can recognize straightforward consequences but struggles with complex decisions, competing priorities, and long-term implications. Occasionally displays sound judgment but is prone to avoidable mistakes.' },
              { at: 45, label: 'Mild Foolishness', desc: 'Generally capable of reasonable judgment but may occasionally overlook important details or make imprudent decisions. Sometimes allows emotion, assumptions, or immediate desires to interfere with careful reasoning. Can recognize mistakes and learn from experience, although not always consistently.' },
              { at: 50, label: 'Moderate Wisdom', desc: 'Displays a balanced capacity for practical judgment, reflection, and rational decision-making. Considers relevant information, recognizes uncertainty, and generally understands the consequences of personal actions. Can distinguish between important details and unnecessary complications without becoming careless or excessively meticulous.' },
              { at: 65, label: 'Sound Wisdom', desc: 'Frequently demonstrates good judgment, practical intelligence, and thoughtful consideration. Evaluates situations from multiple perspectives, anticipates likely consequences, and draws useful lessons from experience. Understands when careful analysis is necessary and when a straightforward decision is sufficient.' },
              { at: 75, label: 'Exceptional Wisdom', desc: 'Possesses considerable discernment, foresight, and understanding of complex situations. Consistently makes well-considered decisions while recognizing the limitations of personal knowledge. Can distinguish between what is technically correct and what is genuinely important, although may occasionally become overly concerned with precision and correctness.' },
              { at: 82, label: 'Emerging Pedantry', desc: 'Increasingly preoccupied with technical correctness, precise definitions, and exhaustive details. Begins prioritizing accuracy in minor matters over broader understanding and practical relevance. May interrupt discussions to correct insignificant errors or become unnecessarily concerned with procedural and intellectual precision.' },
              { at: 88, label: 'Pronounced Pedantry', desc: 'Frequently prioritizes technical accuracy and meticulous detail over practical judgment or meaningful discussion. Insists on precise terminology, exhaustive explanations, and strict adherence to established rules, even when these contribute little to the actual objective. May become argumentative about minor inaccuracies and struggle to distinguish essential considerations from trivial ones.' },
              { at: 97, label: 'Extreme Pedantry', desc: 'Displays an excessive fixation on correctness, consistency, and minute details. Often becomes preoccupied with technical distinctions and procedural requirements while neglecting broader objectives and practical circumstances. Finds it difficult to tolerate imprecision, informal reasoning, or simplified explanations, even when they are entirely adequate.' },
              { at: 105, label: 'Unrelenting Pedantry', desc: 'The pursuit of technical correctness increasingly dominates judgment and decision-making. Almost every subject becomes an opportunity to scrutinize terminology, identify inconsistencies, and enforce precise standards. Practical outcomes and contextual relevance become secondary to maintaining absolute intellectual and procedural accuracy.' },
              { at: 118, label: 'Obsessive Pedantry', desc: 'Becomes overwhelmingly preoccupied with minute distinctions, exact formulations, and exhaustive correctness. Can devote disproportionate amounts of time and attention to insignificant inaccuracies while losing sight of the original purpose of an activity or discussion. Flexibility, prioritization, and practical compromise become exceptionally difficult.' },
              { at: 138, label: 'Absolute Pedantry', desc: 'The demand for precision and correctness reaches an extreme state of near-total psychological domination. No meaningful tolerance for ambiguity, approximation, simplification, or contextual flexibility remains. Every detail must conform to rigid standards of technical or procedural correctness, regardless of its importance, practicality, or consequences. The pursuit of perfect accuracy becomes more important than understanding, effectiveness, or achieving the intended objective.' },
            ],
          },
          { // Helplessness VS Expediency
              key: 'resourcefulness',
              label: 'Resourcefulness',
              group: 'mind',
              colors: ['#554e4e', '#2f8a59'],
              anchors: [
                { at: 0, label: 'Complete Helplessness', desc: 'Displays virtually no ability to solve problems, overcome obstacles, or make effective use of available resources. Becomes entirely dependent on external assistance, even when straightforward solutions are available. Struggles to improvise, adapt, or take initiative when confronted with difficulties.' },
                { at: 15, label: 'Extreme Helplessness', desc: 'Frequently feels incapable of handling challenges independently. Struggles to identify possible solutions and quickly becomes overwhelmed when familiar methods fail. Relies heavily on others for guidance, support, and practical problem-solving, even in relatively manageable situations.' },
                { at: 25, label: 'Strong Helplessness', desc: 'Generally struggles to find solutions when circumstances become difficult or unfamiliar. Has difficulty improvising, adapting existing resources, or identifying alternative approaches. Often waits for external assistance rather than independently experimenting with possible solutions.' },
                { at: 35, label: 'Noticeable Dependence', desc: 'Can handle familiar problems but frequently struggles when confronted with unexpected complications. Tends to rely on established methods and external guidance rather than improvisation. May eventually find workable solutions but often requires considerable time, assistance, or encouragement.' },
                { at: 45, label: 'Mild Dependence', desc: 'Generally capable of addressing everyday challenges but may occasionally struggle with unfamiliar or complicated situations. Can improvise when necessary but prefers having adequate resources, clear instructions, and reliable assistance. Sometimes overlooks unconventional solutions that could simplify a problem.' },
                { at: 50, label: 'Moderate Resourcefulness', desc: 'Displays a balanced ability to solve problems, improvise, and utilize available resources. Can work independently while recognizing when external assistance is beneficial. Generally finds practical solutions without unnecessarily complicating situations or relying exclusively on established methods.' },
                { at: 65, label: 'Strong Resourcefulness', desc: 'Frequently finds effective solutions despite limited resources, unexpected obstacles, or unfavorable circumstances. Demonstrates initiative, adaptability, and practical ingenuity when solving problems. Can recognize opportunities in difficult situations and make efficient use of whatever is available.' },
                { at: 75, label: 'Exceptional Resourcefulness', desc: 'Possesses considerable ingenuity and an impressive ability to overcome practical difficulties. Quickly identifies alternative approaches, improvises effective solutions, and makes optimal use of available opportunities. Rarely remains helpless for long and can operate effectively under considerable constraints.' },
                { at: 82, label: 'Emerging Expediency', desc: 'Increasingly prioritizes whatever solution produces the fastest or most immediately advantageous outcome. Becomes highly opportunistic in using available circumstances, resources, and relationships to achieve objectives. May begin compromising established procedures, fairness, or personal principles in favor of practical convenience.' },
                { at: 88, label: 'Pronounced Expediency', desc: 'Frequently prioritizes immediate effectiveness and personal advantage over consistency, procedure, or ethical considerations. Readily exploits favorable circumstances and adopts unconventional methods whenever they provide an advantage. May disregard rules, commitments, or other people\'s interests when they obstruct the desired outcome.' },
                { at: 97, label: 'Extreme Expediency', desc: 'Displays an overwhelming preference for whatever approach produces the most immediate and advantageous results. Willingly abandons established principles, procedures, and obligations whenever doing so appears beneficial. Treats circumstances, relationships, and available resources primarily as instruments for achieving personal objectives.' },
                { at: 105, label: 'Unrestrained Expediency', desc: 'Practical advantage becomes the dominant consideration behind nearly every decision. Almost any method is considered acceptable if it achieves the desired result efficiently. Ethical consistency, fairness, and long-term consequences receive little consideration when they conflict with immediate effectiveness.' },
                { at: 118, label: 'Obsessive Expediency', desc: 'Becomes almost entirely fixated on maximizing immediate practical advantage and eliminating obstacles to personal objectives. Constantly searches for shortcuts, exploitable opportunities, and alternative methods of obtaining desired outcomes. Traditional principles and established procedures are treated as disposable whenever they become inconvenient.' },
                { at: 138, label: 'Absolute Expediency', desc: 'The pursuit of immediate effectiveness and practical advantage reaches an extreme state of near-total behavioral domination. No meaningful commitment to consistency, established principles, procedural integrity, or reciprocal obligations remains when these interfere with achieving an objective. Every available resource, opportunity, and circumstance is evaluated exclusively according to its usefulness, regardless of ethical considerations, collateral consequences, or the cost imposed on others.' },
              ],
            }, // Rashness vs Paralysis 
        { // Rashness VS Paralysis
            key: 'prudence',
            label: 'Prudence',
            group: 'mind',
            colors: ['#BC4749', '#6A994E'],
            anchors: [
              { at: 0, label: 'Absolute Rashness', desc: 'Displays virtually no capacity for caution, foresight, or risk assessment. Acts almost entirely on impulse without considering potential consequences, dangers, or long-term implications. Frequently commits to decisions and actions without hesitation, preparation, or meaningful evaluation, even when the risks are obvious and potentially catastrophic.' },
              { at: 15, label: 'Extreme Rashness', desc: 'Consistently acts with little regard for possible consequences or personal safety. Makes important decisions impulsively and frequently underestimates risks. Rarely considers alternative outcomes or prepares for foreseeable complications, preferring immediate action over careful deliberation.' },
              { at: 25, label: 'Strong Rashness', desc: 'Generally demonstrates poor caution and insufficient consideration before acting. Frequently underestimates potential dangers, overlooks important details, and commits to decisions prematurely. May recognize risks but tends to dismiss them in favor of immediate opportunities or desired outcomes.' },
              { at: 35, label: 'Noticeable Recklessness', desc: 'Often prioritizes action and opportunity over careful evaluation. Can become impatient with prolonged deliberation and may accept unnecessary risks without adequately examining alternatives. Usually recognizes obvious dangers but does not always give them sufficient consideration.' },
              { at: 45, label: 'Mild Rashness', desc: 'Generally capable of exercising caution but occasionally acts prematurely or accepts avoidable risks. May underestimate certain consequences when motivated by excitement, urgency, or confidence. Usually maintains reasonable judgment but can sometimes favor decisive action over thorough preparation.' },
              { at: 50, label: 'Moderate Prudence', desc: 'Displays a balanced capacity for caution and decisive action. Considers relevant risks and potential consequences without becoming excessively hesitant. Understands when careful preparation is necessary and when uncertainty must simply be accepted to move forward.' },
              { at: 65, label: 'Strong Prudence', desc: 'Frequently evaluates potential consequences, anticipates complications, and takes reasonable precautions before acting. Prefers informed decisions over unnecessary risks while remaining capable of acting decisively when circumstances demand it. Generally knows how to distinguish genuine dangers from manageable uncertainties.' },
              { at: 75, label: 'Exceptional Prudence', desc: 'Possesses considerable foresight, caution, and awareness of potential consequences. Rarely commits to important decisions without examining relevant risks and preparing for foreseeable difficulties. May occasionally become overly cautious or spend excessive time evaluating relatively minor uncertainties.' },
              { at: 82, label: 'Emerging Paralysis', desc: 'Increasingly struggles to act because of excessive concern about potential mistakes, risks, and unfavorable outcomes. Repeatedly evaluates possibilities and seeks additional reassurance even when sufficient information is already available. Begins sacrificing opportunities and timely decisions in pursuit of greater certainty.' },
              { at: 88, label: 'Pronounced Paralysis', desc: 'Frequently becomes immobilized by indecision and fear of making the wrong choice. Overanalyzes potential consequences, repeatedly revisits decisions, and struggles to commit to a course of action. Even relatively manageable risks can produce considerable hesitation, causing important opportunities to be missed.' },
              { at: 97, label: 'Extreme Paralysis', desc: 'Displays an overwhelming inability to make decisions or take meaningful action when uncertainty is present. Constantly anticipates possible failures and becomes preoccupied with eliminating every conceivable risk before proceeding. Often remains inactive despite recognizing that continued hesitation is itself producing negative consequences.' },
              { at: 105, label: 'Decision Paralysis', desc: 'The fear of unfavorable outcomes almost completely overwhelms the ability to act. Every available option appears to contain unacceptable risks, leading to endless deliberation, repeated reconsideration, and persistent avoidance of commitment. Even when the appropriate course of action is relatively clear, the individual struggles to initiate it.' },
              { at: 118, label: 'Absolute Paralysis', desc: 'Caution becomes an all-consuming obstacle to decision-making and purposeful action. The individual becomes exceptionally preoccupied with hypothetical dangers, uncertainties, and irreversible mistakes. Almost every meaningful decision is postponed or abandoned, as the possibility of failure becomes more threatening than the consequences of permanent inaction.' },
              { at: 138, label: 'Total Inaction', desc: 'The need to avoid risk and uncertainty reaches an extreme state of near-total behavioral domination. No meaningful capacity for decisive action remains whenever a possibility of negative consequences exists. The individual becomes trapped in perpetual anticipation, evaluation, and avoidance, sacrificing opportunities, necessities, and even personal well-being rather than accepting the inherent uncertainty of action.' },
            ],
          }, 
      { // Derivativeness VS Impracticality
          key: 'creativity',
          label: 'Creativity',
          group: 'mind',
          colors: ['#87c7ff', '#e470a2'],
          anchors: [
            { at: 0, label: 'Absolute Derivativeness', desc: 'Displays virtually no capacity for original thought, imaginative exploration, or independent creative expression. Almost entirely depends on existing ideas, established conventions, and previously developed solutions. Rarely produces anything meaningfully original and struggles to envision possibilities beyond familiar examples and established patterns.' },
            { at: 15, label: 'Extreme Derivativeness', desc: 'Strongly relies on imitation, repetition, and established creative formulas. Rarely develops original ideas independently and generally prefers reproducing familiar concepts rather than experimenting with unfamiliar approaches. Creative output tends to closely resemble existing works, methods, or established conventions.' },
            { at: 25, label: 'Strong Derivativeness', desc: 'Generally favors conventional ideas and familiar creative approaches. Can combine existing concepts but struggles to develop genuinely distinctive interpretations or original solutions. Often depends on external inspiration and established examples when attempting creative work.' },
            { at: 35, label: 'Noticeable Conventionality', desc: 'Usually approaches creative tasks through established methods and recognizable patterns. Can occasionally produce original ideas but tends to remain within familiar conceptual boundaries. Prefers proven approaches over experimentation and may hesitate to explore unconventional possibilities.' },
            { at: 45, label: 'Mild Conventionality', desc: 'Generally capable of independent creative thinking but often relies on familiar concepts and established techniques. Can introduce original elements without consistently pursuing unconventional ideas. Usually balances personal expression with recognizable structures and practical expectations.' },
            { at: 50, label: 'Moderate Creativity', desc: 'Displays a balanced capacity for originality, imagination, and practical application. Can develop new ideas while recognizing the value of existing concepts and established methods. Understands how to combine innovation with coherence, usefulness, and realistic constraints.' },
            { at: 65, label: 'Strong Creativity', desc: 'Frequently generates original ideas, explores unconventional possibilities, and finds imaginative solutions to problems. Enjoys experimenting with different concepts and approaches while generally maintaining an understanding of practical requirements. Can transform familiar elements into distinctive and meaningful creations.' },
            { at: 75, label: 'Exceptional Creativity', desc: 'Possesses considerable imaginative ability and frequently develops unusual, original, and sophisticated ideas. Approaches problems from unconventional perspectives and readily combines seemingly unrelated concepts. Occasionally becomes so enthusiastic about creative possibilities that practical limitations receive insufficient attention.' },
            { at: 82, label: 'Emerging Impracticality', desc: 'Increasingly prioritizes originality and imaginative possibilities over feasibility and practical application. Develops increasingly unconventional ideas without adequately considering available resources, technical limitations, or realistic requirements. May become more interested in the novelty of an idea than in whether it can actually work.' },
            { at: 88, label: 'Pronounced Impracticality', desc: 'Frequently produces ambitious, unconventional, and imaginative concepts that lack realistic foundations. Struggles to translate creative visions into workable solutions because feasibility, implementation, and practical constraints receive insufficient consideration. May dismiss reasonable limitations as obstacles to creativity rather than factors requiring consideration.' },
            { at: 97, label: 'Extreme Impracticality', desc: 'Creative imagination becomes heavily detached from practical reality. Routinely pursues ideas that are excessively complicated, unrealistic, or impossible to implement under existing circumstances. Often neglects basic requirements, available resources, and foreseeable limitations in favor of increasingly elaborate creative visions.' },
            { at: 105, label: 'Unrestrained Imagination', desc: 'The pursuit of originality almost completely overrides practical judgment and realistic assessment. Continuously develops ambitious concepts without meaningfully evaluating whether they can be executed, maintained, or made useful. Becomes increasingly disconnected from functional requirements and may abandon achievable objectives in favor of unrealistic creative ambitions.' },
            { at: 118, label: 'Obsessive Impracticality', desc: 'Becomes overwhelmingly preoccupied with imaginative possibilities, unconventional concepts, and increasingly elaborate ideas. Practical execution becomes almost entirely secondary to the experience of imagining and developing something unprecedented. The individual may devote substantial time and resources to visions that cannot realistically be achieved, while neglecting feasible alternatives.' },
            { at: 138, label: 'Absolute Impracticality', desc: 'Creativity reaches an extreme state of near-total detachment from feasibility and practical reality. No meaningful consideration is given to implementation, functionality, available resources, or real-world limitations. Every idea is evaluated almost exclusively according to its originality and imaginative appeal, regardless of whether it can exist, function, or produce any meaningful result.' },
          ],
      },
    { // Mundanity VS Alienation
        key: 'eccentricity',
        label: 'Eccentricity',
        group: 'mind',
        colors: ['#bbbbbb', '#0e200a'],
        anchors: [
          { at: 0, label: 'Absolute Mundanity', desc: 'Displays virtually no unusual preferences, behaviors, perspectives, or forms of self-expression. Adheres almost entirely to conventional lifestyles, familiar social expectations, and widely accepted standards of behavior. Avoids standing out and demonstrates little inclination toward unconventional interests or individualistic expression.' },
          { at: 15, label: 'Extreme Mundanity', desc: 'Strongly favors conventional behavior, familiar interests, and socially established ways of living. Rarely expresses unusual opinions or engages in unconventional activities. Generally prefers blending into the surrounding environment and considers deviation from social norms unnecessary or undesirable.' },
          { at: 25, label: 'Strong Conventionality', desc: 'Generally conforms to familiar social standards, cultural expectations, and mainstream preferences. Displays relatively few unusual characteristics and rarely seeks to distinguish personal identity through unconventional behavior. May occasionally demonstrate individual preferences but usually remains within recognizable boundaries.' },
          { at: 35, label: 'Noticeable Conventionality', desc: 'Usually behaves in socially familiar and predictable ways but possesses some distinctive preferences or interests. Rarely pursues eccentric forms of expression and generally prefers being understood and accepted by others. Can occasionally display unconventional characteristics without making them a defining feature.' },
          { at: 45, label: 'Mild Conventionality', desc: 'Generally maintains a recognizable and socially familiar lifestyle while occasionally expressing unusual interests, opinions, or personal preferences. Comfortable with ordinary social expectations but does not feel compelled to follow them in every circumstance. Displays some individuality without strongly distinguishing themselves from others.' },
          { at: 50, label: 'Moderate Eccentricity', desc: 'Displays a balanced combination of conventional and unconventional characteristics. Can participate comfortably in ordinary social environments while maintaining distinctive interests, preferences, and ways of thinking. Neither actively seeks conformity nor feels compelled to reject conventionality.' },
          { at: 65, label: 'Noticeable Eccentricity', desc: 'Frequently expresses individuality through unusual interests, unconventional opinions, distinctive behavior, or unexpected approaches to everyday situations. Generally comfortable being different from others and does not rely heavily on social approval. Remains capable of understanding and participating in ordinary social environments.' },
          { at: 75, label: 'Strong Eccentricity', desc: 'Possesses highly distinctive preferences, habits, and perspectives that frequently distinguish them from surrounding people. Enjoys unconventional activities and often rejects ordinary expectations in favor of personal expression. May occasionally struggle to relate to people with more conventional interests or lifestyles.' },
          { at: 82, label: 'Emerging Alienation', desc: 'Increasingly experiences a sense of separation from ordinary social environments, shared expectations, and conventional ways of thinking. Unusual interests and perspectives become more pronounced, making common experiences and social interactions feel less relatable. May begin withdrawing from environments where personal differences are poorly understood or accepted.' },
          { at: 88, label: 'Pronounced Alienation', desc: 'Frequently feels fundamentally disconnected from mainstream society and its cultural expectations. Possesses increasingly unconventional interests, perspectives, and behavioral patterns that can make ordinary social interactions difficult. May struggle to find people with whom they share meaningful interests or a compatible worldview.' },
          { at: 97, label: 'Extreme Alienation', desc: 'Displays profound separation from conventional social environments, values, and shared cultural experiences. Personal identity becomes increasingly defined by characteristics that distinguish them from the surrounding population. Frequently feels misunderstood, socially incompatible, or unable to meaningfully relate to ordinary lifestyles and perspectives.' },
          { at: 105, label: 'Profound Alienation', desc: 'Experiences an overwhelming sense of estrangement from mainstream society and its established ways of living. Ordinary social conventions, interests, and expectations appear increasingly foreign or irrelevant. Meaningful identification with conventional social groups becomes exceptionally difficult, and interactions with ordinary environments may produce persistent feelings of disconnection.' },
          { at: 118, label: 'Absolute Alienation', desc: 'Becomes almost entirely disconnected from conventional social identities, cultural expectations, and shared experiences. Personal perspectives and behavior diverge so significantly from mainstream norms that meaningful social identification becomes extremely difficult. The individual may feel as though they inhabit a fundamentally different cultural or psychological world from those around them.' },
          { at: 138, label: 'Total Estrangement', desc: 'Eccentricity reaches an extreme state of near-total separation from ordinary social and cultural reality. Conventional identities, expectations, and shared experiences hold virtually no personal relevance. The individual exists almost entirely outside recognizable social frameworks, with an exceptionally limited capacity to identify with, relate to, or feel connected to the surrounding world.' },
        ],
      },
    { // Unfunniness VS Malice
        key: 'mischievousness',
        label: 'Mischievousness',
        group: 'mind',
        colors: ['#7a05ff', '#af1637'],
        anchors: [
          { at: 0, label: 'Complete Unfunniness', desc: 'Displays virtually no inclination toward playful behavior, teasing, pranks, or humorous mischief. Rarely attempts to amuse others through unconventional or disruptive behavior and generally avoids situations involving playful troublemaking. Interactions remain consistently serious, predictable, and devoid of mischievous intentions.' },
          { at: 15, label: 'Extreme Seriousness', desc: 'Strongly prefers orderly, serious, and straightforward interactions. Rarely engages in teasing, practical jokes, or playful provocations. May struggle to recognize opportunities for harmless mischief and generally considers deliberately disrupting others unnecessary or inappropriate.' },
          { at: 25, label: 'Strong Restraint', desc: 'Generally avoids playful troublemaking and rarely attempts to provoke reactions for amusement. Can appreciate humor and occasional jokes but prefers predictable interactions over mischievous behavior. Usually refrains from teasing others or deliberately creating amusing inconveniences.' },
          { at: 35, label: 'Noticeable Reserve', desc: 'Occasionally participates in teasing, jokes, or harmless pranks but rarely initiates mischievous behavior. Generally prefers good-natured interactions and may hesitate to engage in playful provocation for fear of annoying or upsetting others.' },
          { at: 45, label: 'Mild Mischievousness', desc: 'Enjoys occasional jokes, playful teasing, and lighthearted provocations without making mischief a defining characteristic. Generally understands the difference between amusing someone and genuinely upsetting them. Usually avoids jokes that could cause disproportionate embarrassment or harm.' },
          { at: 50, label: 'Moderate Mischievousness', desc: 'Displays a balanced tendency toward playful troublemaking and good-natured humor. Enjoys entertaining others through teasing, surprises, and occasional harmless pranks while generally respecting personal boundaries. Can distinguish between amusing mischief and deliberately hurtful behavior.' },
          { at: 65, label: 'Playful Mischievousness', desc: 'Frequently enjoys provoking amusing reactions, organizing harmless pranks, and playfully challenging social expectations. Finds entertainment in unexpected situations and good-natured disruption. Generally understands when to stop and avoids intentionally causing serious distress.' },
          { at: 75, label: 'Strong Mischievousness', desc: 'Possesses an intense inclination toward teasing, practical jokes, playful manipulation, and unconventional forms of entertainment. Frequently seeks opportunities to surprise, embarrass, or provoke others for amusement. May occasionally push jokes too far or disregard how uncomfortable someone might become.' },
          { at: 82, label: 'Emerging Malice', desc: 'Mischief increasingly shifts from shared amusement toward deriving satisfaction from other people\'s frustration, embarrassment, or discomfort. Begins deliberately exploiting vulnerabilities and provoking emotional reactions. May recognize that certain actions are hurtful but considers the resulting reactions entertaining.' },
          { at: 88, label: 'Pronounced Malice', desc: 'Frequently engages in deliberate provocation, humiliation, and psychological torment for personal amusement. Derives considerable satisfaction from seeing others become distressed, frustrated, or emotionally vulnerable. Often disguises hurtful intentions as jokes and may dismiss objections as evidence that others lack a sense of humor.' },
          { at: 97, label: 'Extreme Malice', desc: 'Displays a pronounced enjoyment of causing emotional suffering, humiliation, and distress. Deliberately targets personal insecurities and vulnerabilities to produce reactions that are entertaining or satisfying. Little concern is given to whether the victim finds the interaction amusing, and cruelty increasingly becomes an intentional source of gratification.' },
          { at: 105, label: 'Unrestrained Cruelty', desc: 'The desire to provoke and distress others becomes a dominant behavioral tendency. Frequently engineers situations intended to cause humiliation, fear, frustration, or emotional pain. The distinction between playful mischief and deliberate cruelty becomes largely irrelevant, as other people\'s suffering is increasingly treated as entertainment.' },
          { at: 118, label: 'Obsessive Malice', desc: 'Becomes overwhelmingly preoccupied with manipulating, provoking, and emotionally tormenting others. Actively seeks opportunities to exploit vulnerabilities and generate distress, even when doing so provides no meaningful advantage. The suffering and helplessness of others become central sources of personal amusement, with little remaining consideration for their dignity or well-being.' },
          { at: 138, label: 'Absolute Malice', desc: 'Mischievousness reaches an extreme state of near-total domination by deliberate cruelty and malicious intent. No meaningful distinction remains between entertainment and the infliction of suffering. The individual derives overwhelming satisfaction from causing distress, humiliation, and emotional devastation, regardless of justification, consequences, or the severity of harm inflicted upon others.' },
        ],
      },  
    { // Materialism vs Superstition
        key: 'mysticism',
        label: 'Mysticism',
        group: 'mind',
        colors: ['#588157', '#3A0CA3'],
        anchors: [
          { at: 0, label: 'Absolute Materialism', desc: 'Rejects virtually every explanation involving supernatural, spiritual, mystical, or metaphysical phenomena. Considers physical matter and observable natural processes to be the only meaningful foundations of reality. Dismisses spiritual experiences, religious claims, and paranormal interpretations as fundamentally incompatible with a rational understanding of existence.' },
          { at: 15, label: 'Extreme Materialism', desc: 'Strongly favors strictly physical and empirically grounded explanations of reality. Rejects supernatural beliefs and remains highly skeptical of spiritual experiences, unexplained phenomena, and metaphysical claims. Rarely considers possibilities that cannot be investigated through established scientific or observational methods.' },
          { at: 25, label: 'Strong Materialism', desc: 'Generally interprets reality through physical, scientific, and naturalistic explanations. Views supernatural and mystical claims with considerable skepticism and prefers evidence-based interpretations. May acknowledge the cultural or psychological significance of spiritual beliefs without personally accepting their underlying claims.' },
          { at: 35, label: 'Noticeable Skepticism', desc: 'Usually favors rational and material explanations but remains somewhat open to philosophical or spiritual questions. Tends to question supernatural claims and requires convincing evidence before accepting extraordinary explanations. Can appreciate mystical traditions as cultural or symbolic phenomena without necessarily believing in them.' },
          { at: 45, label: 'Mild Materialism', desc: 'Generally relies on observable evidence and rational explanations while maintaining some openness toward spiritual or metaphysical possibilities. Neither strongly embraces nor categorically rejects mystical interpretations. Prefers reasonable skepticism but recognizes that some questions about existence remain unresolved.' },
          { at: 50, label: 'Moderate Mysticism', desc: 'Displays a balanced relationship with material and spiritual interpretations of reality. Can appreciate scientific explanations while remaining receptive to philosophical, symbolic, or mystical perspectives. Neither automatically accepts supernatural claims nor dismisses them solely because they fall outside conventional understanding.' },
          { at: 65, label: 'Strong Mystical Inclination', desc: 'Shows considerable interest in spiritual traditions, metaphysical questions, symbolism, and unexplained experiences. Is receptive to possibilities that extend beyond strictly material explanations and may find personal meaning in mystical concepts. Generally retains some capacity to distinguish personal beliefs from established evidence.' },
          { at: 75, label: 'Deep Mysticism', desc: 'Possesses a strong fascination with spiritual, supernatural, and metaphysical interpretations of existence. Frequently explores mystical traditions, esoteric philosophies, and unexplained phenomena. May attribute symbolic or spiritual significance to unusual experiences while generally maintaining some awareness of alternative explanations.' },
          { at: 82, label: 'Emerging Superstition', desc: 'Increasingly inclined to interpret coincidences, unusual events, and uncertain circumstances as signs of supernatural influence or hidden forces. Begins placing greater confidence in omens, rituals, and unsupported explanations. May allow mystical beliefs to influence everyday decisions without sufficiently examining their reliability.' },
          { at: 88, label: 'Pronounced Superstition', desc: 'Frequently interprets ordinary events through supernatural causation, omens, curses, hidden energies, or mystical signs. Relies increasingly on rituals and symbolic practices to influence outcomes or avoid perceived misfortune. Often treats coincidences and personal intuitions as meaningful evidence of unseen forces.' },
          { at: 97, label: 'Extreme Superstition', desc: 'Displays an overwhelming tendency to attribute events and experiences to supernatural influences without sufficient evidence. Strongly believes in omens, curses, magical interventions, and invisible forces governing everyday circumstances. May organize significant aspects of personal life around rituals and beliefs that cannot be reliably verified.' },
          { at: 105, label: 'Unrestrained Superstition', desc: 'Supernatural explanations become the dominant framework through which reality is interpreted. Almost any unusual event, coincidence, setback, or personal experience may be attributed to mystical intervention or hidden forces. Rational investigation and contradictory evidence are frequently dismissed when they conflict with established superstitious beliefs.' },
          { at: 118, label: 'Obsessive Superstition', desc: 'Becomes overwhelmingly preoccupied with supernatural signs, mystical influences, and perceived hidden connections between unrelated events. May develop elaborate systems of rituals and interpretations to explain or control nearly every aspect of existence. Ordinary uncertainty becomes difficult to tolerate without invoking supernatural explanations or protective practices.' },
          { at: 138, label: 'Absolute Superstition', desc: 'Mystical and supernatural interpretations reach an extreme state of near-total psychological domination. Virtually every aspect of reality is understood through invisible forces, omens, spiritual influences, or magical causation. No meaningful distinction remains between subjective interpretation and objective evidence, and contradictory explanations are almost entirely rejected in favor of an all-encompassing supernatural worldview.' },
        ],
      },
    { // Rigidity VS Unscrupulousness
        key: 'opportunism',
        label: 'Opportunism',
        group: 'mind',
        colors: ['#0e3766', '#E36414'],
        anchors: [
          { at: 0, label: 'Absolute Rigidity', desc: 'Displays virtually no willingness to adjust principles, methods, or decisions in response to changing circumstances. Adheres uncompromisingly to established rules, commitments, and personal convictions, even when doing so is clearly disadvantageous. Refuses to exploit favorable opportunities or make exceptions, regardless of potential benefits or practical necessity.' },
          { at: 15, label: 'Extreme Rigidity', desc: 'Strongly prioritizes consistency, established principles, and predetermined commitments over situational advantages. Rarely changes plans or takes advantage of unexpected opportunities, even when circumstances make doing so reasonable. Views compromise and strategic flexibility with considerable suspicion.' },
          { at: 25, label: 'Strong Rigidity', desc: 'Generally prefers predictable arrangements, established methods, and consistent principles. Hesitates to modify decisions or pursue unexpected opportunities, even when doing so could be beneficial. Places considerable importance on reliability and may sacrifice advantageous outcomes to avoid compromising existing commitments.' },
          { at: 35, label: 'Noticeable Inflexibility', desc: 'Usually follows established plans and principles but can occasionally adapt when circumstances justify it. May overlook favorable opportunities because of reluctance to change direction or reconsider previous decisions. Prefers straightforward and consistent conduct over situational maneuvering.' },
          { at: 45, label: 'Mild Rigidity', desc: 'Generally maintains personal principles and commitments while remaining reasonably receptive to advantageous circumstances. Can recognize and pursue opportunities without abandoning established values. May occasionally hesitate to adjust plans or take unconventional advantages, particularly when doing so creates uncertainty.' },
          { at: 50, label: 'Moderate Opportunism', desc: 'Displays a balanced ability to recognize and pursue favorable opportunities while maintaining personal principles and reasonable consistency. Can adapt strategies to changing circumstances without automatically compromising commitments or ethical standards. Understands the difference between sensible flexibility and taking advantage of others.' },
          { at: 65, label: 'Strong Opportunism', desc: 'Frequently recognizes advantageous circumstances and adjusts plans to capitalize on them. Demonstrates considerable strategic flexibility and rarely remains attached to ineffective approaches merely out of habit. Willing to negotiate, compromise, and reconsider commitments when circumstances change, while generally respecting ethical boundaries.' },
          { at: 75, label: 'Exceptional Opportunism', desc: 'Possesses an intense ability to identify, anticipate, and exploit favorable circumstances. Readily changes strategies, takes calculated advantages, and adapts behavior to maximize potential benefits. Can be highly pragmatic and strategically calculating, occasionally prioritizing personal advantage over consistency or reciprocal expectations.' },
          { at: 82, label: 'Emerging Unscrupulousness', desc: 'Increasingly prioritizes advantageous outcomes over established principles, commitments, and ethical considerations. Begins treating rules and obligations as negotiable whenever they obstruct personal objectives. May justify questionable decisions through convenience, necessity, or the belief that others would act similarly.' },
          { at: 88, label: 'Pronounced Unscrupulousness', desc: 'Frequently pursues personal advantage with little concern for fairness, honesty, or reciprocal obligations. Willingly manipulates circumstances, bends rules, and disregards commitments whenever doing so produces a desirable outcome. May exploit other people\'s trust or vulnerabilities when they present convenient opportunities.' },
          { at: 97, label: 'Extreme Unscrupulousness', desc: 'Displays a pronounced willingness to sacrifice ethical standards, loyalty, and integrity for personal gain. Treats deception, exploitation, betrayal, and manipulation as acceptable strategies when they offer an advantage. Rarely feels obligated to honor commitments that have become inconvenient or disadvantageous.' },
          { at: 105, label: 'Unrestrained Unscrupulousness', desc: 'Personal advantage becomes the dominant consideration behind nearly every decision. Almost any principle, obligation, or relationship can be discarded when it interferes with achieving desired outcomes. Deliberately exploits opportunities regardless of the deception, unfairness, or damage imposed on others.' },
          { at: 118, label: 'Obsessive Unscrupulousness', desc: 'Becomes overwhelmingly preoccupied with identifying and exploiting every available opportunity for personal advantage. Constantly evaluates relationships, circumstances, and commitments according to their usefulness. Ethical restrictions and reciprocal obligations become almost entirely irrelevant, and even unnecessary exploitation may be pursued simply because the opportunity exists.' },
          { at: 138, label: 'Absolute Unscrupulousness', desc: 'Opportunism reaches an extreme state of near-total domination by self-interest and the exploitation of favorable circumstances. No meaningful commitment to honesty, loyalty, fairness, or ethical consistency remains when personal advantage is available. Every situation and relationship is treated as a potential instrument for obtaining benefits, regardless of deception, betrayal, or catastrophic consequences for others.' },
        ],
      },

  // PERSONAL ----------------------------------------------
  { // Hate VS Obsession
    key: 'love',
    label: 'Love',
    group: 'personal',
    colors: ['#000000', '#da005b'],
    anchors: [
      { at: 0, label: 'Absolute Hatred', desc: 'Experiences an overwhelming absence of affection, replaced by profound hatred, contempt, and hostility. Actively despises the individual or object in question and may feel satisfaction at their suffering or misfortune. No meaningful affection, compassion, or desire for emotional connection remains.' },
      { at: 15, label: 'Extreme Hatred', desc: 'Feels intense resentment, disgust, and hostility toward the object of their hatred. Strongly rejects affection, intimacy, and emotional vulnerability. May actively wish for separation, failure, or suffering, with little willingness to forgive or reconcile.' },
      { at: 25, label: 'Strong Hatred', desc: 'Experiences persistent negative feelings and deep resentment. Finds it difficult to tolerate, appreciate, or emotionally connect with the individual. Past grievances strongly influence their perception, and even positive actions are often interpreted negatively.' },
      { at: 35, label: 'Noticeable Aversion', desc: 'Generally dislikes emotional closeness with the individual and tends to focus on their flaws or undesirable qualities. May experience irritation, distrust, jealousy, or resentment, but retains some capacity for neutral or occasionally positive feelings.' },
      { at: 45, label: 'Mild Disaffection', desc: 'Displays limited affection and relatively little emotional investment. Can maintain cordial or friendly interactions but rarely experiences profound attachment. May care about the individual to some extent, although affection is easily overshadowed by disappointment or indifference.' },
      { at: 50, label: 'Moderate Love', desc: 'Displays a balanced and healthy capacity for affection. Can form meaningful emotional connections while maintaining personal independence and reasonable boundaries. Experiences genuine care, appreciation, and attachment without allowing emotions to completely dominate judgment.' },
      { at: 65, label: 'Strong Affection', desc: 'Feels considerable emotional attachment and genuine devotion. Actively seeks companionship, values the individual\'s happiness, and demonstrates affection through consistent attention and care. Separation may cause significant sadness, but personal identity and independence remain intact.' },
      { at: 75, label: 'Intense Love', desc: 'Experiences powerful affection, devotion, and emotional attachment. The individual occupies an important place in their thoughts and priorities. May become highly protective, emotionally dependent, or jealous, but generally retains the ability to respect boundaries and recognize the other person\'s individuality.' },
      { at: 82, label: 'Emerging Obsession', desc: 'Affection increasingly develops into fixation. Frequently thinks about the individual, constantly seeks emotional reassurance, and becomes unusually sensitive to their attention or absence. Jealousy and possessiveness may emerge, while personal priorities increasingly revolve around maintaining the attachment.' },
      { at: 88, label: 'Pronounced Obsession', desc: 'Emotional attachment becomes excessively consuming and difficult to regulate. Thoughts about the individual dominate daily life, and separation or perceived rejection can provoke severe distress. May disregard personal responsibilities, become excessively possessive, or struggle to respect emotional boundaries.' },
      { at: 97, label: 'Extreme Obsession', desc: 'The individual becomes the overwhelming center of emotional existence. Constant thoughts, intense longing, jealousy, and an almost irresistible need for reciprocation dominate behavior. Personal identity and independent interests may deteriorate, while rejection becomes exceptionally difficult to accept.' },
      { at: 105, label: 'Uncontrollable Devotion', desc: 'Attachment becomes extraordinarily difficult to resist or regulate. Nearly every decision, emotion, and priority revolves around the desired individual. Rational judgment may become severely distorted by emotional dependence, and the individual may sacrifice their own well-being in pursuit of affection or reciprocation.' },
      { at: 118, label: 'Frenzied Obsession', desc: 'The fixation becomes an all-consuming emotional state that overwhelms ordinary judgment and personal boundaries. The individual may interpret nearly every interaction as meaningful, become incapable of emotionally disengaging, and experience overwhelming distress when their attachment is threatened. Their entire existence appears to revolve around the object of their affection.' },
      { at: 138, label: 'Absolute Obsession', desc: 'Obsession reaches an extreme state of near-total psychological domination. The individual becomes completely consumed by their attachment, with virtually no emotional independence remaining. Their thoughts, identity, priorities, and perception of reality revolve around the desired individual. No rejection, distance, consequence, or competing interest seems capable of extinguishing the fixation.' },
    ],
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
  { // Excess VS Asceticism
    key: 'temperance',
    label: 'Temperance',
    group: 'behavior',
    colors: ['#2c2852', '#ff7070'],
    anchors: [
      { at: 0, label: 'Absolute Excess', desc: 'Displays virtually no capacity for moderation or restraint. Consistently pursues immediate gratification regardless of consequences, limitations, or personal responsibilities. Indulgence dominates nearly every aspect of life, with little consideration for health, discipline, obligations, or long-term well-being.' },
      { at: 15, label: 'Extreme Excess', desc: 'Frequently gives in to desires and impulses with very little resistance. Strongly favors pleasure, comfort, entertainment, and gratification over moderation. Often ignores reasonable limits and struggles to postpone satisfaction, even when excessive indulgence produces obvious negative consequences.' },
      { at: 25, label: 'Strong Excess', desc: 'Regularly indulges in pleasurable activities and has difficulty maintaining consistent moderation. Often prioritizes immediate enjoyment over discipline or long-term objectives. Recognizes the value of restraint but frequently abandons it when confronted with temptation or opportunity.' },
      { at: 35, label: 'Noticeable Indulgence', desc: 'Generally enjoys satisfying personal desires and occasionally struggles to exercise restraint. May overindulge in food, entertainment, comfort, possessions, or other pleasures, particularly during periods of stress or excitement. Can practice moderation but does not consistently prioritize it.' },
      { at: 45, label: 'Mild Indulgence', desc: 'Enjoys ordinary pleasures and occasionally exceeds reasonable limits, but generally maintains functional self-control. Can recognize when enough is enough, although temptation sometimes outweighs discipline. Values enjoyment without necessarily allowing it to dominate daily life.' },
      { at: 50, label: 'Moderate Temperance', desc: 'Maintains a balanced relationship with pleasure, discipline, and personal desires. Can indulge without becoming excessive and practice restraint without unnecessarily depriving themselves. Understands the importance of moderation and adapts their behavior according to circumstances and priorities.' },
      { at: 65, label: 'Strong Restraint', desc: 'Displays considerable discipline and willingly limits immediate gratification in pursuit of personal goals. Generally avoids unnecessary indulgence and prefers deliberate consumption over impulsive satisfaction. Can enjoy pleasures but tends to prioritize responsibility, efficiency, and self-control.' },
      { at: 75, label: 'Pronounced Asceticism', desc: 'Actively practices self-denial and maintains strict personal standards regarding pleasure and consumption. Frequently rejects unnecessary comforts, luxuries, and indulgences, even when they are readily available. Finds satisfaction in discipline, simplicity, and the ability to resist temptation.' },
      { at: 82, label: 'Emerging Denial', desc: 'Increasingly regards personal desires and ordinary pleasures as distractions that should be controlled or eliminated. May impose demanding restrictions on diet, entertainment, possessions, comfort, or leisure. Experiences growing discomfort with indulgence and may feel guilty when abandoning self-imposed discipline.' },
      { at: 88, label: 'Pronounced Asceticism', desc: 'Practices exceptionally strict self-restraint and deliberately avoids most forms of unnecessary gratification. Frequently sacrifices comfort, enjoyment, and personal convenience to maintain discipline. May become rigid about routines and restrictions, finding it difficult to permit themselves ordinary pleasures without feelings of guilt or failure.' },
      { at: 97, label: 'Extreme Asceticism', desc: 'Treats pleasure and indulgence with considerable suspicion and increasingly prioritizes self-denial over personal satisfaction. May impose severe restrictions on ordinary comforts and repeatedly sacrifice personal well-being to maintain an ideal of discipline. Flexibility becomes increasingly difficult, and even reasonable indulgence may be perceived as weakness.' },
      { at: 105, label: 'Unrelenting Asceticism', desc: 'Self-denial becomes an overwhelming personal commitment that takes precedence over comfort, enjoyment, and ordinary needs. The individual may reject reasonable opportunities for relaxation or satisfaction, believing that nearly every desire should be resisted. Personal discipline becomes increasingly rigid, with little tolerance for perceived weakness or deviation.' },
      { at: 118, label: 'Frenzied Asceticism', desc: 'The pursuit of restraint becomes an all-consuming fixation. Nearly every pleasurable impulse is treated as something requiring suppression, and ordinary human needs may be regarded as obstacles to personal purity or discipline. The individual may disregard exhaustion, discomfort, and emotional well-being in pursuit of increasingly extreme standards of self-control.' },
      { at: 138, label: 'Absolute Asceticism', desc: 'Self-denial reaches an extreme state of near-total domination over personal existence. No meaningful willingness to indulge in ordinary pleasures or comforts remains. Every desire is treated as something to overcome, and personal satisfaction is almost entirely abandoned in favor of absolute discipline, deprivation, and renunciation. Even fundamental needs may be sacrificed to preserve the individual\'s ascetic ideal.' },
    ],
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
  { // Flippancy VS Grudginess
    key: 'tolerance',
    label: 'Tolerance',
    group: 'moral',
    colors: ['#a8c500', '#26baff'],
    anchors: [
      { at: 0, label: 'Absolute Flippancy', desc: 'Displays virtually no capacity to take offenses, disagreements, or negative experiences seriously. Almost everything is dismissed, laughed off, or treated as inconsequential. Rarely holds grudges, remembers grievances, or considers past mistreatment worth addressing. Even severe betrayals may be met with indifference or amusement.' },
      { at: 15, label: 'Extreme Flippancy', desc: 'Almost never takes offense or remains upset for meaningful periods. Easily dismisses insults, disappointments, and interpersonal conflicts. Rarely revisits past disagreements and generally refuses to let negative experiences affect future interactions, even when doing so may overlook legitimate problems.' },
      { at: 25, label: 'Strong Flippancy', desc: 'Usually brushes off offenses and disagreements rather than dwelling on them. Quickly moves past arguments, forgives relatively easily, and rarely seeks acknowledgment or compensation for minor mistreatment. May occasionally underestimate the seriousness of other people\'s actions.' },
      { at: 35, label: 'Noticeable Leniency', desc: 'Generally patient and forgiving. Tends to overlook mistakes, tolerate irritating behavior, and avoid prolonging disagreements. Can remember significant offenses but usually prefers reconciliation over resentment. Occasionally struggles to recognize when repeated mistreatment should no longer be tolerated.' },
      { at: 45, label: 'Mild Leniency', desc: 'Usually gives others the benefit of the doubt and does not hold onto resentment unnecessarily. Can become upset by genuine mistreatment but generally recovers relatively quickly. Remembers important grievances without allowing them to dominate future interactions.' },
      { at: 50, label: 'Moderate Tolerance', desc: 'Displays a balanced capacity to forgive and remember offenses. Understands that people make mistakes while recognizing that repeated or deliberate mistreatment deserves consequences. Can move beyond disagreements without necessarily forgetting what happened.' },
      { at: 65, label: 'Noticeable Grudginess', desc: 'Has difficulty completely forgetting offenses and may remain bothered by unpleasant interactions long after they occur. More cautious toward individuals who have caused disappointment or harm. Can forgive, but usually requires acknowledgment, changed behavior, or sufficient time to rebuild trust.' },
      { at: 75, label: 'Strong Grudginess', desc: 'Frequently remembers past offenses and allows previous experiences to influence present relationships. Finds forgiveness difficult, particularly when mistreatment appears deliberate or repeated. May repeatedly revisit old arguments, remain suspicious of former offenders, and struggle to restore previously established trust.' },
      { at: 82, label: 'Emerging Resentment', desc: 'Increasingly accumulates unresolved grievances and struggles to emotionally move beyond perceived offenses. Even relatively minor incidents may remain memorable when they reinforce existing frustrations. Becomes increasingly sensitive to disrespect, hypocrisy, and perceived injustice, with forgiveness becoming progressively less likely.' },
      { at: 88, label: 'Pronounced Grudginess', desc: 'Holds onto resentment for extended periods and frequently recalls previous mistreatment. Past offenses become central to how individuals are perceived and judged. Apologies may be considered insufficient, and even genuine attempts at reconciliation can be met with suspicion, emotional distance, or renewed accusations.' },
      { at: 97, label: 'Extreme Grudginess', desc: 'Experiences persistent resentment that is exceptionally difficult to overcome. Rarely forgets significant offenses and may interpret subsequent interactions through the lens of previous grievances. Forgiveness becomes extremely difficult, and even unrelated disagreements can reactivate accumulated anger and disappointment.' },
      { at: 105, label: 'Unrelenting Resentment', desc: 'Past offenses exert an overwhelming influence on emotional responses and interpersonal relationships. The individual may remain resentful despite apologies, changed circumstances, or substantial efforts at reconciliation. Old grievances are repeatedly revisited, and the desire to obtain acknowledgment or justice can overshadow opportunities to move forward.' },
      { at: 118, label: 'Frenzied Grudginess', desc: 'Resentment becomes an all-consuming emotional fixation. The individual struggles to distinguish current interactions from accumulated past offenses, frequently interpreting ambiguous behavior as further evidence of wrongdoing. Forgiveness and reconciliation become nearly inconceivable, while thoughts of previous grievances dominate their emotional perspective.' },
      { at: 138, label: 'Absolute Grudginess', desc: 'Resentment reaches an extreme state of near-total psychological domination. No meaningful capacity to emotionally release grievances remains. Every offense, regardless of severity or circumstances, may become permanently incorporated into the individual\'s perception of others. Apologies, explanations, reconciliation, and the passage of time have virtually no effect on their accumulated resentment.' },
    ],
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
  { // Vindictiveness VS Laxness
    key: 'mercy',
    label: 'Mercy',
    group: 'moral',
    colors: ['#0f0f0f', '#e9ff88'],
    anchors: [
      { at: 0, label: 'Absolute Vindictiveness', desc: 'The desire for retribution reaches an extreme state of near-total psychological domination. No meaningful capacity for forgiveness or mercy remains toward perceived offenders. Punishment becomes an end in itself, regardless of remorse, proportionality, circumstances, or consequences. Even complete reconciliation may be considered unacceptable if the offender has not suffered sufficiently.' },
      { at: 15, label: 'Extreme Vindictiveness', desc: 'Displays an overwhelming desire to punish those who commit wrongdoing. Rarely forgives serious offenses and may consider even substantial consequences insufficient. Remorse, explanations, and attempts at reconciliation have little influence on established resentment. Personal satisfaction increasingly depends on seeing offenders face severe repercussions.' },
      { at: 25, label: 'Strong Vindictiveness', desc: 'Frequently desires retribution against individuals who have caused harm. Rarely forgets significant offenses and believes wrongdoers should experience consequences comparable to their actions. May struggle to distinguish between achieving justice and satisfying personal resentment.' },
      { at: 35, label: 'Noticeable Vindictiveness', desc: 'Generally believes wrongdoing should be met with meaningful punishment. Is reluctant to forgive without demonstrated remorse or corrective action. May remain resentful toward offenders and occasionally favor harsher consequences than circumstances strictly require.' },
      { at: 45, label: 'Mild Severity', desc: 'Places importance on accountability and expects individuals to take responsibility for their actions. Can be unforgiving toward deliberate or repeated misconduct but remains capable of compassion. Generally prefers proportionate consequences and does not actively seek unnecessary suffering.' },
      { at: 50, label: 'Moderate Mercy', desc: 'Maintains a balanced approach between forgiveness and accountability. Understands that wrongdoing deserves consequences without believing that every offense warrants severe punishment. Can forgive sincere offenders while recognizing the importance of justice, boundaries, and preventing repeated harm.' },
      { at: 65, label: 'Noticeable Leniency', desc: 'Usually responds to misconduct with patience and understanding. Prefers rehabilitation, forgiveness, and second chances over strict punishment. Can recognize when consequences are necessary but often applies them reluctantly or less severely than circumstances warrant.' },
      { at: 75, label: 'Strong Laxness', desc: 'Generally favors forgiveness over punishment and frequently gives offenders additional chances. Tends to minimize wrongdoing and prioritize reconciliation over justice. May struggle to impose meaningful consequences, particularly toward individuals they care about or sympathize with.' },
      { at: 82, label: 'Emerging Permissiveness', desc: 'Increasingly overlooks misconduct and becomes reluctant to enforce meaningful consequences. May repeatedly excuse harmful behavior, even when previous opportunities for improvement have been wasted. Forgiveness is often extended without requiring genuine remorse, restitution, or behavioral change.' },
      { at: 88, label: 'Pronounced Laxness', desc: 'Frequently allows wrongdoing to go unpunished and struggles to hold offenders accountable. Even deliberate cruelty, betrayal, or repeated misconduct may be met with forgiveness or indifference. May prioritize avoiding conflict and preserving relationships over protecting victims or establishing justice.' },
      { at: 97, label: 'Extreme Laxness', desc: 'Displays an exceptionally weak inclination to condemn or punish wrongdoing. Almost any offense can be excused, minimized, or overlooked, regardless of its severity. Rarely demands accountability and may repeatedly tolerate exploitation, manipulation, or serious injustice without meaningful resistance.' },
      { at: 105, label: 'Unconditional Forgiveness', desc: 'Forgiveness becomes an overriding principle that takes precedence over accountability and justice. The individual may forgive virtually every offense without requiring apologies, remorse, or behavioral improvement. Even repeated and deliberate harm is unlikely to produce a lasting desire for consequences.' },
      { at: 118, label: 'Frenzied Permissiveness', desc: 'The rejection of punishment becomes an all-consuming principle. Nearly every form of wrongdoing is rationalized, excused, or met with unconditional forgiveness. The individual may consider accountability itself unnecessary or morally undesirable, even when allowing misconduct to continue causes considerable suffering.' },
      { at: 138, label: 'Absolute Laxness', desc: 'Displays virtually no capacity or willingness to punish, condemn, or hold others accountable for wrongdoing. Consistently overlooks even the most severe misconduct, betrayal, and deliberate cruelty. Offers forgiveness without requiring remorse, restitution, or behavioral improvement. No meaningful inclination toward retribution or enforcement of consequences remains, regardless of the damage inflicted.' },
    ],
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
]