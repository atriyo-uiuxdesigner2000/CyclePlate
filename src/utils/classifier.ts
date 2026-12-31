import {
  ActivityLevel,
  CheckInInput,
  FocusProfile,
  FocusProfileId,
  GoalType,
  SymptomId,
} from '../types/wellness';

export const SYMPTOM_OPTIONS: { id: SymptomId; label: string; hint: string }[] = [
  {
    id: 'irregular_cycles',
    label: 'Irregular Cycles / Delayed Periods',
    hint: 'Longer gaps or unpredictable monthly rhythm',
  },
  {
    id: 'weight_cravings',
    label: 'Stubborn Weight / Sugar Cravings',
    hint: 'Afternoon sweet cravings or mid-section weight changes',
  },
  {
    id: 'acne_hair',
    label: 'Acne / Oily Skin / Hair Thinning',
    hint: 'Jawline breakouts, scalp oiliness, or shedding',
  },
  {
    id: 'bloating_fatigue',
    label: 'Bloating / Fatigue / Afternoon Slump',
    hint: 'Post-meal heaviness or 3 PM energy dip',
  },
  {
    id: 'stress_sleep',
    label: 'High Stress / Poor Sleep',
    hint: 'Racing thoughts at night or waking up tired',
  },
];

export const GOAL_OPTIONS: { id: GoalType; label: string; hint: string }[] = [
  {
    id: 'weight_management',
    label: 'Weight Management',
    hint: 'Steady fat loss without crash dieting',
  },
  {
    id: 'lean_pcos',
    label: 'Lean PCOS (No Weight Loss Needed)',
    hint: 'Cycle, energy & nourishment without cutting calories',
  },
  {
    id: 'energy_cycle',
    label: 'Energy & Cycle Support',
    hint: 'Steady daily stamina & predictable routines',
  },
  {
    id: 'skin_gut',
    label: 'Skin & Gut Support',
    hint: 'Calmer digestion & clearer skin habits',
  },
];

export const DIET_OPTIONS = [
  { id: 'indian_veg' as const, label: 'Indian Vegetarian', hint: 'Dal, roti, paneer, chilla, curd' },
  { id: 'indian_egg' as const, label: 'Indian Eggetarian', hint: 'Veg base + eggs for easy protein' },
  { id: 'indian_nonveg' as const, label: 'Indian Non-Vegetarian', hint: 'Home-style chicken, fish & eggs' },
  { id: 'global' as const, label: 'Global / Standard', hint: 'Bowls, oats, salads & sheet-pan meals' },
];

export const ACTIVITY_OPTIONS: { id: ActivityLevel; label: string; hint: string }[] = [
  { id: 'sedentary', label: 'Desk Job / Sedentary', hint: 'Mostly seated, under 4k steps/day' },
  { id: 'lightly_active', label: 'Lightly Active', hint: 'Daily chores or 5k–7k steps/day' },
  { id: 'moderately_active', label: 'Moderately Active', hint: 'Regular walks or 3–4 workouts/week' },
];

const FOCUS_PROFILES: Record<FocusProfileId, Omit<FocusProfile, 'goalTailoredNote' | 'doctorQuestions'>> = {
  blood_sugar: {
    id: 'blood_sugar',
    title: 'Blood Sugar & Craving Balance Focus',
    dailyPriority:
      'Eat protein and fiber before starches at every meal, and take a gentle 10-minute walk after lunch and dinner.',
    overview:
      'Your check-in points toward steady glucose curves as your highest-leverage daily habit. Instead of skipping meals or fearing carbs, pairing dal, paneer, eggs, or fish with fibrous vegetables before rice or roti helps flatten energy crashes and evening sugar cravings.',
    pillars: [
      'Savory, protein-rich breakfast within 60–90 minutes of waking (never chai/biscuits alone)',
      'Meal order: Salad or cooked sabzi first, protein second, roti or rice last',
      '10-minute post-meal walk after your two largest meals to support natural glucose uptake',
      'Keep dinner 2–3 hours before bedtime with lighter starch portions',
    ],
    swaps: [
      {
        from: 'White bread, rusk, or tea biscuits',
        to: 'Roasted makhana, roasted chana, or 1 boiled egg',
        why: 'Swaps fast-digesting refined flour and sugar for crunch with protein and fiber.',
      },
      {
        from: 'Large bowl of plain white rice alone',
        to: '1 small katori rice + double dal/curry + cucumber salad',
        why: 'Maintains familiar comfort food while lowering the glycemic load of the plate.',
      },
      {
        from: 'Sweetened morning chai on an empty stomach',
        to: '4 soaked almonds first, then less-sugar ginger/cinnamon chai alongside breakfast',
        why: 'Prevents early-morning blood sugar spikes and mid-morning cravings.',
      },
      {
        from: 'Packaged fruit juice or sugary cold drinks',
        to: 'Whole fruit with peel (guava, apple, pear) or salted chaas',
        why: 'Retains natural fiber and avoids liquid sugar rushes.',
      },
    ],
    habits: [
      {
        period: 'Morning',
        habit: 'Soaked nuts before caffeine + protein-first breakfast',
        detail: 'Aim for 15–20g protein at breakfast (2 eggs, paneer chilla, or moong dal + curd).',
      },
      {
        period: 'Afternoon',
        habit: '10-minute post-lunch stroll + no skipping afternoon snack',
        detail: 'A short walk around your home or office helps prevent the 3 PM slump.',
      },
      {
        period: 'Evening & Night',
        habit: 'Light, early dinner + 10-minute post-dinner walk',
        detail: 'Dim screens 45 minutes before sleep to support overnight metabolic rest.',
      },
    ],
    movementCue:
      'Focus on consistency over intensity: 10-minute post-meal walks plus 2–3 short bodyweight or dumbbell strength sessions weekly.',
  },
  inflammation_gut: {
    id: 'inflammation_gut',
    title: 'Inflammation, Skin & Gut Focus',
    dailyPriority:
      'Nourish gut comfort with fermented foods, omega-3 seeds, and warming kitchen spices while easing refined sugar and ultra-processed oils.',
    overview:
      'Your responses highlight skin breakouts, hair concerns, or digestive heaviness. Calming daily food routines focus on gentle digestion, colorful home-cooked vegetables, omega-3 rich walnuts/flax/fish, and traditional spices like haldi (turmeric), adrak (ginger), and jeera.',
    pillars: [
      'Include 1 tbsp ground flaxseed or soaked chia + 2 walnuts daily for plant omega-3s',
      'Use warming digestive spices (turmeric, black pepper, ginger, jeera, ajwain) in daily cooking',
      'Pair meals with gentle probiotic foods like homemade curd or chaas (if dairy suits your skin)',
      'Cut back on deep-fried snacks, sugary drinks, and late-night heavy meals',
    ],
    swaps: [
      {
        from: 'Deep-fried namkeen, chips, or bakery puffs',
        to: 'Homemade sprouted moong chaat or dry-roasted makhana',
        why: 'Reduces oxidized seed oils and excess refined salt that can trigger bloating.',
      },
      {
        from: 'Milk chocolate bars or packaged mithai daily',
        to: '1 square 70%+ dark chocolate with almonds or 1 date stuffed with walnut',
        why: 'Satisfies sweet cravings while cutting refined sugar spikes.',
      },
      {
        from: 'Multiple sugary milky coffees',
        to: 'Spearmint, tulsi-ginger, or lightly spiced chai (observe if dairy affects acne)',
        why: 'Hydrating herbal infusions support calm skin and lighter digestion.',
      },
      {
        from: 'Cold raw salads late at night',
        to: 'Warm cooked sabzi, lightly spiced soup, or steamed veggies at dinner',
        why: 'Warm cooked produce is gentler on sluggish evening digestion and reduces bloating.',
      },
    ],
    habits: [
      {
        period: 'Morning',
        habit: 'Warm jeera or soaked methi water + fiber-rich breakfast',
        detail: 'Start slowly with warm hydration to wake up digestion gently.',
      },
      {
        period: 'Afternoon',
        habit: 'Include 1 fermented or bitter green side at lunch',
        detail: 'Chaas, methi, palak, or steamed lauki keeps afternoon bloating down.',
      },
      {
        period: 'Evening & Night',
        habit: 'Spearmint or chamomile tea + gentle belly-friendly dinner',
        detail: 'Chew slowly without scrolling on your phone to reduce air swallowing and bloating.',
      },
    ],
    movementCue:
      'Pair brisk daily walks with gentle yoga twists and mobility work to ease bloating and support lymphatic circulation.',
  },
  stress_sleep: {
    id: 'stress_sleep',
    title: 'Stress, Sleep & Energy Focus',
    dailyPriority:
      'Protect morning calm and steady meal spacing—avoid skipped meals, late caffeine, and exhausting workouts so cortisol stays balanced.',
    overview:
      'When sleep feels fragmented or daily stress runs high, skipping breakfast or doing intense workouts on an empty stomach can leave you feeling wired yet exhausted. Your routine centers on rhythmic meal timing, magnesium-rich foods, and nervous-system-friendly movement.',
    pillars: [
      'Never train fasted or run on caffeine alone—have a light bite or balanced breakfast first',
      'Keep caffeine strictly before 2:00 PM to protect deep nighttime sleep',
      'Include magnesium-rich foods daily: pumpkin seeds, spinach, almonds, and dal',
      'Eat every 3.5–4.5 hours so low blood sugar never triggers extra stress hormones',
    ],
    swaps: [
      {
        from: 'Black coffee as breakfast on busy mornings',
        to: '4 soaked almonds + quick moong chilla or 2 boiled eggs before coffee',
        why: 'Buffers morning cortisol and prevents afternoon nervous fatigue.',
      },
      {
        from: '4 PM strong coffee or energy drinks',
        to: 'Roasted chana + tulsi, ginger, or chamomile herbal tea',
        why: 'Preserves sleep quality at night while still lifting afternoon focus.',
      },
      {
        from: 'Late-night scrolling + 11 PM heavy dinner',
        to: '8 PM warm khichdi or soup + 15-minute phone-free wind-down',
        why: 'Earlier digestion allows deeper, uninterrupted sleep cycles.',
      },
      {
        from: 'Punishing daily high-intensity cardio when exhausted',
        to: '30-minute outdoor sunlight walk + restorative stretching or strength training',
        why: 'Supports stamina and mood without leaving your body depleted.',
      },
    ],
    habits: [
      {
        period: 'Morning',
        habit: '5–10 minutes of natural morning sunlight + steady breakfast',
        detail: 'Morning daylight anchors your circadian rhythm for better sleep 14 hours later.',
      },
      {
        period: 'Afternoon',
        habit: 'Caffeine cutoff by 2 PM + 3-minute breathing break at desk',
        detail: 'Step away from screens for a quick stretch and hydration pause.',
      },
      {
        period: 'Evening & Night',
        habit: 'Consistent bedtime window + warm shower or reading before sleep',
        detail: 'Aim for 7.5–8 hours of sleep in a cool, dark room.',
      },
    ],
    movementCue:
      'Choose energizing, non-depleting movement: morning sunlight walks, moderate strength training 2–3x/week, and restorative yoga on high-stress days.',
  },
  balanced_everyday: {
    id: 'balanced_everyday',
    title: 'Balanced Everyday Wellness Focus',
    dailyPriority:
      'Follow the 50-25-25 Everyday Plate Formula—half non-starchy veggies, a quarter protein, and a quarter whole grains—at lunch and dinner.',
    overview:
      'Your profile benefits most from a sustainable, repeatable home-kitchen structure rather than extreme rules. By anchoring each meal with clear plate proportions and small daily movement habits, you support steady energy, predictable cycles, and long-term consistency.',
    pillars: [
      'Use the 50-25-25 Plate Formula: 50% veggies/salad, 25% dal/paneer/eggs/fish, 25% roti/rice',
      'Include 20g+ protein at main meals and 1–2 tbsp mixed seeds daily',
      'Stay hydrated with 2–2.5L water/chaas/herbal infusions spread across the day',
      'Combine 30 minutes of daily walking with 2–3 strength sessions per week',
    ],
    swaps: [
      {
        from: 'Plain carb-only breakfasts (toast + jam or plain poha)',
        to: 'Poha with peanuts & peas + curd/egg, or stuffed paneer moong chilla',
        why: 'Turns everyday Indian staples into balanced, long-lasting meals.',
      },
      {
        from: 'Refined maida snacks between meetings',
        to: 'Roasted makhana, fruit + nuts, or sprouted chana chaat',
        why: 'Maintains steady focus without an energy crash an hour later.',
      },
      {
        from: 'All-or-nothing strict diet weekdays & weekend blowouts',
        to: '85% steady home meals + mindful enjoyment of favorite Sunday dishes',
        why: 'Consistency over months matters far more than perfection for a week.',
      },
      {
        from: 'Sitting 4+ hours straight at a desk',
        to: '2-minute stretch every hour + 10-minute walk after lunch',
        why: 'Keeps circulation and post-meal energy steady throughout the workday.',
      },
    ],
    habits: [
      {
        period: 'Morning',
        habit: 'Hydrate + protein-balanced breakfast',
        detail: 'Set up steady blood sugar and focus for the first half of your day.',
      },
      {
        period: 'Afternoon',
        habit: '50-25-25 balanced lunch + 10-minute post-meal walk',
        detail: 'Keep lunch colorful with one raw salad and one cooked vegetable.',
      },
      {
        period: 'Evening & Night',
        habit: 'Unplug 30–45 minutes before bed + steady sleep schedule',
        detail: 'Consistent sleep and meal times work together to support cycle rhythm.',
      },
    ],
    movementCue:
      'Aim for 7,000–8,000 daily steps plus 2–3 weekly strength workouts (squats, push-ups, resistance bands, or dumbbells).',
  },
};

function getGoalTailoredNote(goal: GoalType, focus: FocusProfileId): string {
  if (goal === 'lean_pcos') {
    return 'Lean PCOS Note: Do NOT cut calories or skip carbs. Keep portions nourishing—add an extra spoon of homemade ghee, extra paneer/dal/eggs, or an extra roti/nut serving if you feel hungry or are maintaining weight.';
  }
  if (goal === 'weight_management') {
    return 'Weight Management Note: Focus on high-fiber volume (half-plate sabzi & salad) and steady protein rather than starvation. Gentle, sustainable portions work far better than crash diets.';
  }
  if (goal === 'skin_gut') {
    return 'Skin & Gut Note: Prioritize cooked seasonal veggies, adequate water, and omega-3 seeds. Pay attention to how your skin and digestion feel after dairy or heavy fried foods.';
  }
  if (focus === 'stress_sleep') {
    return 'Energy & Cycle Note: Steady meal intervals every 3.5–4.5 hours and consistent sleep timing are your strongest tools for predictable daily stamina.';
  }
  return 'Energy & Cycle Note: Pair complex carbs like jowar, bajra, oats, or measured rice with protein and healthy fats so your energy stays smooth from morning to night.';
}

export function classifyWellnessFocus(input: CheckInInput): FocusProfile {
  const scores: Record<FocusProfileId, number> = {
    blood_sugar: 0,
    inflammation_gut: 0,
    stress_sleep: 0,
    balanced_everyday: 1, // baseline tie-breaker
  };

  const symptomWeights: Record<SymptomId, Partial<Record<FocusProfileId, number>>> = {
    irregular_cycles: { blood_sugar: 2, stress_sleep: 1.5, balanced_everyday: 1.5 },
    weight_cravings: { blood_sugar: 3.5, balanced_everyday: 1 },
    acne_hair: { inflammation_gut: 3.5, blood_sugar: 1 },
    bloating_fatigue: { inflammation_gut: 2.5, blood_sugar: 1.5 },
    stress_sleep: { stress_sleep: 3.5, inflammation_gut: 0.5 },
  };

  for (const symptom of input.symptoms) {
    const weights = symptomWeights[symptom];
    if (weights) {
      for (const [k, v] of Object.entries(weights)) {
        scores[k as FocusProfileId] += v ?? 0;
      }
    }
  }

  // Goal weighting
  if (input.goal === 'weight_management') {
    scores.blood_sugar += 2.5;
  } else if (input.goal === 'skin_gut') {
    scores.inflammation_gut += 2.5;
  } else if (input.goal === 'lean_pcos') {
    scores.stress_sleep += 1.5;
    scores.balanced_everyday += 1.5;
  } else if (input.goal === 'energy_cycle') {
    scores.balanced_everyday += 2;
    scores.stress_sleep += 1;
  }

  // Activity context weighting
  if (input.activity === 'sedentary') {
    scores.blood_sugar += 1;
  } else if (input.activity === 'moderately_active') {
    scores.balanced_everyday += 1;
  }

  let bestId: FocusProfileId = 'balanced_everyday';
  let bestScore = -1;
  (Object.keys(scores) as FocusProfileId[]).forEach((id) => {
    if (scores[id] > bestScore) {
      bestScore = scores[id];
      bestId = id;
    }
  });

  const base = FOCUS_PROFILES[bestId];
  const symptomLabels = input.symptoms.map(
    (id) => SYMPTOM_OPTIONS.find((s) => s.id === id)?.label ?? id
  );

  const doctorQuestions: string[] = [
    symptomLabels.length > 0
      ? `I have been noticing ${symptomLabels.slice(0, 2).join(' and ').toLowerCase()}—which baseline blood tests (such as fasting insulin, thyroid panel, vitamin D, B12, or iron/ferritin) would you recommend?`
      : 'Which baseline lab markers (thyroid, fasting insulin, vitamin D, B12, iron) are helpful for me to check?',
    input.goal === 'lean_pcos'
      ? 'Since I do not need weight loss, what nutrition or lifestyle targets make the most sense for my cycle and metabolic health?'
      : 'What realistic 3-month cycle, energy, or metabolic progress markers should we track together?',
    'Would working with a registered dietitian or checking specific nutrient levels help support my daily routine?',
    'Are there any specific movement guidelines or red-flag symptoms I should watch for between follow-up visits?',
  ];

  return {
    ...base,
    goalTailoredNote: getGoalTailoredNote(input.goal, bestId),
    doctorQuestions,
  };
}
