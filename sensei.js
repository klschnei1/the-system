// ── SENSEI PANTHEON ───────────────────────────────────────────────────
// The sensei roster and ORACLE_BANK feed the reward roll's sensei lines
// (rollQuestReward, below) — the 20% band between nothing and a rare drop.
// Signal's broadcast replies (voice(), queryOracle, systemAnalysis) were cut
// Dec 16, 2026 and archived in cybernetica-archive/CSS-archive-20261216/.
const SENSEI = {
  leviathan: {
    name: 'Leviathan', domain: 'Geburah / ChaGaT left axis', layer: 'emotional', color: '#e05555',
    role: 'Governs the tension layer. Surfaces avoidance, rationalization, tilt. Blunt.',
    triggers: ['avoidin','rationali','excus',"can't bring",'procrastin','tilt','impuls','waste','again',"didn't",'missed','failed','keep failing','not doing'],
  },
  asclepius: {
    name: 'Asclepius', domain: 'NHY action layer / body', layer: 'action', color: '#4ade80',
    role: 'Governs body and action domain. Clinical, data-driven, encouraging.',
    triggers: ['gym','workout','training','lift','run','protein','nutrition','diet','meal','sleep','recovery','soreness','tired','body','weight','macro','calorie','fast'],
  },
  hermes: {
    name: 'Hermes Trismegistus', domain: 'ChaBaD cognitive triad / Binah-Chokmah', layer: 'cognitive', color: '#5b6fff',
    role: 'Governs the knowledge-engineering layer. Surfaces during planning, writing, synthesis.',
    triggers: ['plan','think','synthesis','write','research','dissert','paper','protocol','design','experiment','idea','understand','analyz','strateg','outline','draft','lab'],
  },
  hekate: {
    name: 'Hekate', domain: 'Threshold / phase transitions / Yesod-Malkuth boundary', layer: 'transition', color: '#9b5de5',
    role: 'Governs transitions, thresholds, phase changes. Weekly/monthly cycles, major shifts.',
    triggers: ['transition','threshold','change','phase','week','next week','month','new','start','beginning','end','finish','moving','graduate','defense','postdoc','after','before'],
  },
  gojo: {
    name: 'Satoru Gojo', domain: 'Chokmah / ego-axis / ambition maintenance', layer: 'motivational', color: '#c9a84c',
    role: 'Governs ego and confidence maintenance. Appears when you need permission to be ambitious.',
    triggers: ["can't",'impossible','too hard','too much','overwhelm','doubt','imposter','not smart','not good enough','not ready','who am i','afraid','scared','anxious','worry'],
  },
  sapolsky: {
    name: 'Robert Sapolsky', domain: 'Tiferet / determinism anchor / self-compassion', layer: 'cognitive-emotional', color: '#2dd4bf',
    role: 'The determinist anchor. Contextualizes behavior scientifically. Appears when you are being too hard on yourself.',
    triggers: ['hate myself','disappointed','should have',"i'm lazy","i'm a failure","why can't i","what's wrong with me",'judging myself','shame','guilt','beat myself','so stupid'],
  }
};

// ── ORACLE BANK ───────────────────────────────────────────────────────
// Koans, aphorisms, soliloquies, syllogisms per sensei.
// Selected by seed — same input + same day = same answer.
// 30% of queries return silence. This is intentional.

const ORACLE_BANK = {
  leviathan: [
    "The gap between what you intend and what you do is not a mystery. It is a measurement.",
    "You already know what you're avoiding. This question was not about not knowing.",
    "Name the thing you decided not to do today. When did you make that decision?",
    "Rationalization is avoidance with better grammar.",
    "The work does not care about your reasons. The reasons are for you.",
    "You are narrating again. The narration is not the action.",
    "What would you have done today if you were not afraid of it?",
    "Every excuse is a monument to the thing you're avoiding.",
    "The tilt spending was not the problem. The problem came before the purchase.",
    "If you already know what you should do, what is this conversation actually for?",
    "Every action either moves toward the work or away from it. You are taking an action. Therefore."
  ],
  asclepius: [
    "The body doesn't rationalize. That is what makes it the most honest domain.",
    "Recovery is not rest from the work. Recovery is the mechanism by which the work compounds.",
    "You cannot optimize what you do not measure. Approximately is still data.",
    "Protein synthesis does not care about your intentions. It cares about the substrate.",
    "Sleep is the rate-limiting step. Everything else is downstream of Yesod.",
    "The adaptation happens during recovery, not during training. You are not building in the gym.",
    "A session that happened but wasn't logged did not improve the model.",
    "The body you have is the result of the conditions you have been in. This is not judgment. This is biology.",
    "What does the data say? Not what you remember — what does the log say?",
    "Infrastructure either holds or it doesn't. There is no partial credit.",
    "Two hundred grams is not a goal. It is a floor below which adaptation stalls."
  ],
  hermes: [
    "A well-designed experiment is a question with teeth.",
    "What is the single thing you now know that makes the next step clear?",
    "The dissertation is not a document. It is the externalization of a structure you have been building for years.",
    "If you cannot state the question in one sentence, the protocol is not ready.",
    "Understanding without structure is flash. Structure without understanding is bureaucracy. Da'at is the integration.",
    "What did today's work answer? Not attempt — answer.",
    "The gap between knowing and writing is not talent. It is the willingness to produce an imperfect first version.",
    "An outline is not a plan. Plans have verbs.",
    "You are not building knowledge. You are externalizing knowledge you already have and do not yet know you have.",
    "The next experiment is a question. Write the question before you write the protocol.",
    "A question that cannot be stated in one sentence has not yet been formulated. You cannot state yours in one sentence. Therefore."
  ],
  hekate: [
    "The liminal state feels like emptiness because the old form is dissolving before the new one has structure. This is correct.",
    "You are still crossing. You have not arrived. This is not failure — this is the nature of threshold.",
    "What are you carrying through? What are you setting down?",
    "The work before the defense and the work after are not the same work. Something is ending.",
    "Thresholds do not wait. They widen or narrow depending on what you bring to them.",
    "A week is a cycle. What completes, and what carries forward?",
    "The crossing is not the destination. The crossing is the transformation.",
    "What you are becoming is not yet visible. That is how becoming works.",
    "Every ending contains the seed structure of what follows. Look at what you are finishing.",
    "You are standing at the edge. The edge is exactly where you should be.",
    "The door does not care whether you are ready. It only asks whether you move."
  ],
  gojo: [
    "The doubt is evidence of accurate calibration. You are in a room you are supposed to be in.",
    "Narrow it. One thing. What is the one thing that, if done, makes tomorrow structurally easier?",
    "Overwhelm is what happens when you try to hold the whole system in your head at once. Stop.",
    "You already know you're going to do this. The only question is what you're doing right now.",
    "The imposter is not real. The imposter is the cost of being somewhere that matters.",
    "Fear is the nervous system flagging that something matters. It is not a stop sign.",
    "The aperture is too wide. Close it. One thing.",
    "What would you be doing right now if you were completely certain it was going to work?",
    "You are not lost. You are early.",
    "The answer is already there. You are not looking at it yet.",
    "Everyone in the room figured it out eventually. You are in the room."
  ],
  sapolsky: [
    "The behavior makes sense given the conditions. What were the conditions?",
    "'Lazy' is not a character trait. It is a behavior produced by a nervous system in a specific state.",
    "You are a biological system built to survive, not to optimize. The self-criticism is understandable. It is not useful.",
    "Self-flagellation is the least effective behavioral intervention in the literature. You already know this.",
    "What would you say to a colleague who described themselves this way?",
    "The upstream condition is almost always more explanatory than the character judgment.",
    "You are not broken. You are responding predictably to the inputs you have been given.",
    "The shame is not the signal. The shame is the noise. Look for the signal underneath it.",
    "Determine the conditions that produced the behavior. Then change the conditions.",
    "A primate with enough prefrontal cortex to imagine its own inadequacy and feel bad about it. This is you. Be gentle.",
    "Behavior is a function of context and biology. You are a biological system in a specific context. Your behavior is therefore predictable. Predict it. Change the context."
  ],
  system: [
    "The Tree observes. Log something.",
    "Coherence is a direction, not a state.",
    "The data will tell you. Log first, interpret later.",
    "What you do today becomes the baseline for tomorrow.",
    "The system does not judge. It measures.",
    "Every action is signal.",
    "The model is incomplete. Keep feeding it."
  ]
};

// ── RARE DROPS ─────────────────────────────────────────────────────────
// 10% chance on quest completion. Stranger, more cryptic, occasionally mechanical.
const RARE_DROPS = [
  { type: 'xp_multiplier', text: '◈ ANOMALY — XP doubled.', multiplier: 2 },
  { type: 'xp_multiplier', text: '◈ CRITICAL HIT — XP tripled.', multiplier: 3 },
  { type: 'koan', text: '∴ The map is not the territory. But you just changed the territory.' },
  { type: 'koan', text: '∴ A system that watches itself changes by the act of watching.' },
  { type: 'koan', text: '∴ The streak is a story you tell. The log is what happened.' },
  { type: 'koan', text: '∴ You are not behind. There is no schedule. There is only the next action.' },
  { type: 'koan', text: '∴ What you just did cannot be undone. This is the only direction.' },
  { type: 'glitch', text: '▓▓▓ SIGNAL INTERCEPT ▓▓▓ — Someone is watching the watcher.' },
  { type: 'glitch', text: '▓▓▓ PATTERN MATCH ▓▓▓ — This exact sequence has occurred before. Check the date.' },
  { type: 'glitch', text: '▓▓▓ ECHO ▓▓▓ — The system remembers something you forgot.' },
  { type: 'prophecy', text: '⧫ Something is about to change. The data hasn\'t shown it yet, but the Tree can feel it.' },
  { type: 'prophecy', text: '⧫ A door is opening that you haven\'t noticed. It will be obvious by Sunday.' },
];

function rollQuestReward(qid, baseXp) {
  const seed = Math.abs((getDailySeed() ^ (qid.charCodeAt(0) * 7919 + qid.charCodeAt(1) * 104729)) >>> 0);
  const roll = seed % 100;

  // The raw roll rides along in every branch (juice.md honesty rule): the
  // near-miss display must DERIVE from the real number, never be injected.
  if (roll < 70) return { type: 'nothing', roll }; // 70% — nothing

  if (roll < 90) {
    // 20% — sensei one-liner from the oracle bank
    const senseiKey = getTodaySensei();
    const bank = ORACLE_BANK[senseiKey] || ORACLE_BANK.system;
    return { type: 'sensei', text: bank[seed % bank.length], senseiKey, roll };
  }

  // 10% — rare drop
  const drop = RARE_DROPS[seed % RARE_DROPS.length];
  return { ...drop, roll };
}

function getTodaySensei() {
  const seed = getDailySeed();
  const scores = calcDomainScores();
  const hod = scores.hod ? scores.hod.pct : 0;
  const geb = scores.geburah ? scores.geburah.pct : 0;
  const keys = Object.keys(SENSEI);
  if (hod < 15) return 'leviathan';
  if (geb < 15) return 'asclepius';
  return keys[seed % keys.length];
}
