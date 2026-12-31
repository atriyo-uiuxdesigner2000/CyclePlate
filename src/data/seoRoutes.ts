import { CheckInInput, FoodSwap, SeoFaq } from '../types/wellness';

export type GuideCategory =
  | 'Indian & Global Diet Guides'
  | 'Meal & Swap Guides'
  | 'Symptom & Lifestyle Focus Guides'
  | 'Comparison & Prep Guides';

export interface SeoGuide {
  slug: string;
  category: GuideCategory;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  readTime: string;
  overview: string;
  practicalListTitle: string;
  practicalList: string[];
  swaps: FoodSwap[];
  faqs: SeoFaq[];
  presetCheckIn?: Partial<CheckInInput>;
}

export const SEO_GUIDES: SeoGuide[] = [
  // 1. Indian & Global Diet Guides (6 routes)
  {
    slug: '/pcos-indian-vegetarian-diet-plan',
    category: 'Indian & Global Diet Guides',
    title: 'PCOS Indian Vegetarian Diet Plan',
    h1: 'PCOS & PCOD Indian Vegetarian Diet Plan: Balanced Everyday Home Meals',
    metaTitle: 'PCOS Indian Vegetarian Diet Plan – Home-Cooked Routine | CyclePlate',
    metaDescription:
      'Explore a practical Indian vegetarian PCOS/PCOD meal routine using dal, paneer, moong chilla, sabzi, curd, and smart swaps. Educational wellness planning.',
    readTime: '5 min guide',
    overview:
      'Managing an everyday Indian vegetarian kitchen with PCOS or PCOD does not require expensive imported superfoods or giving up dal-roti. The simplest shift is upgrading carb-heavy vegetarian plates so every meal carries dependable protein (moong dal, chole, rajma, paneer, tofu, curd, or besan) alongside half a plate of seasonal vegetables.',
    practicalListTitle: 'Everyday Indian Vegetarian Pantry Anchors',
    practicalList: [
      'Breakfast protein bases: Moong dal chilla, besan chilla stuffed with paneer, ragi dosa with generous sambar, or poha boosted with peanuts and peas.',
      'Midday dal & legume rotation: Toor, masoor, moong, kala chana, rajma, and chole paired with 1–2 multigrain or millet rotis.',
      'Cooling probiotic & fiber sides: Homemade dahi, jeera chaas, cucumber-carrot kachumber, and lightly cooked leafy greens (palak, methi).',
      'Smart evening snacks: Dry-roasted makhana, roasted chana, or sprouted moong chaat instead of tea-time maida biscuits.',
    ],
    swaps: [
      {
        from: 'Plain white bread toast or jam paratha',
        to: '2 moong dal chillas with grated paneer & mint chutney',
        why: 'Doubles breakfast protein and steadies morning energy through lunch.',
      },
      {
        from: 'Heavy bowl of white rice with thin watery dal',
        to: '1 small katori rice + thick dal/rajma + 1 bowl sabzi & salad',
        why: 'Shifts the plate ratio toward fiber and plant protein without feeling deprived.',
      },
      {
        from: 'Packaged cream biscuits with 5 PM chai',
        to: '1 cup roasted makhana or handful of roasted chana',
        why: 'Eliminates refined flour and hidden trans fats at tea time.',
      },
    ],
    faqs: [
      {
        question: 'Can vegetarians get enough protein for PCOS routines without protein powder?',
        answer:
          'Yes. Combining lentils (moong, masoor, chana), besan, paneer, tofu, Greek yogurt or hung curd, and nuts/seeds across three meals and one snack comfortably supports daily protein needs.',
      },
      {
        question: 'Is homemade dairy like curd or paneer okay in an Indian PCOS diet?',
        answer:
          'For many people, fermented homemade curd and plain chaas support gut comfort and protein intake. If you notice jawline acne worsening after milk, discuss a short observational trial with a dietitian.',
      },
      {
        question: 'Should I stop eating potatoes and rice completely?',
        answer:
          'No. Rather than banning foods, keep starchy sides to roughly one quarter of your plate and always eat them alongside salad, sabzi, and dal.',
      },
    ],
    presetCheckIn: { diet: 'indian_veg', goal: 'energy_cycle' },
  },
  {
    slug: '/pcos-indian-eggetarian-diet-plan',
    category: 'Indian & Global Diet Guides',
    title: 'PCOS Indian Eggetarian Diet Plan',
    h1: 'PCOS & PCOD Indian Eggetarian Diet Plan: Easy Protein With Home Meals',
    metaTitle: 'PCOS Indian Eggetarian Diet Plan – Balanced Meals | CyclePlate',
    metaDescription:
      'Build a simple Indian eggetarian PCOS/PCOD daily meal routine combining familiar vegetarian staples with eggs for effortless protein and steady energy.',
    readTime: '4 min guide',
    overview:
      'An Indian eggetarian routine gives you one of the easiest kitchen advantages: keeping your favorite vegetarian dal-sabzi lunches while adding whole eggs or egg whites at breakfast, tea time, or dinner. Two eggs take under five minutes to cook and supply roughly 12–14 grams of complete protein with zero sugar spikes.',
    practicalListTitle: 'High-Satiety Eggetarian Meal Ideas',
    practicalList: [
      'Morning anchors: 2-egg spinach and onion omelette with 1 besan chilla, or vegetable poha paired with 1 boiled egg.',
      '5 PM energy saver: 1 boiled egg with black pepper and chaat masala alongside herbal tea instead of fried samosas.',
      'Quick 10-minute dinners: Masala egg bhurji with sauteed bell peppers and 1 phulka, or tomato-garlic shakshuka with millet roti.',
      'Balanced lunches: Keep traditional rajma, chole, or yellow dal with sabzi and salad for strong midday fiber.',
    ],
    swaps: [
      {
        from: 'Sweet cornflakes or white bread omelette with butter',
        to: '2-egg vegetable omelette with 1 multigrain roti or besan chilla',
        why: 'Swaps refined breakfast carbs for whole-grain fiber and greens.',
      },
      {
        from: 'Evening noodles or packaged rusk',
        to: '1–2 boiled eggs with cucumber sticks and roasted cumin',
        why: 'Provides quick protein satiety that prevents overeating at dinner.',
      },
      {
        from: 'Late-night heavy restaurant curry',
        to: 'Home-style 2-egg curry with light oil and steamed beans',
        why: 'Delivers familiar spice flavor with calmer digestion before sleep.',
      },
    ],
    faqs: [
      {
        question: 'Are whole eggs including the yolk safe for daily wellness routines?',
        answer:
          'For most healthy adults, 1–2 whole eggs per day provide valuable choline, vitamin D, and protein. If you have specific cholesterol concerns, confirm personal limits with your physician.',
      },
      {
        question: 'Can I eat eggs on some days and stay vegetarian on other days?',
        answer:
          'Absolutely. Swap eggs for paneer bhurji, tofu, or extra moong dal chilla on vegetarian days while keeping the rest of your meal timing steady.',
      },
      {
        question: 'What is the best time to eat eggs in a PCOS routine?',
        answer:
          'Breakfast is especially helpful because eating 15–20g of protein early in the day helps reduce mid-afternoon sugar cravings.',
      },
    ],
    presetCheckIn: { diet: 'indian_egg', goal: 'energy_cycle' },
  },
  {
    slug: '/pcos-indian-non-veg-diet-plan',
    category: 'Indian & Global Diet Guides',
    title: 'PCOS Indian Non-Veg Diet Plan',
    h1: 'PCOS & PCOD Indian Non-Vegetarian Diet Plan: Light Home Curries & Grills',
    metaTitle: 'PCOS Indian Non-Veg Diet Plan – Home-Style Routine | CyclePlate',
    metaDescription:
      'Discover a practical Indian non-vegetarian PCOS/PCOD meal routine featuring light home chicken curries, omega-3 fish, eggs, and balanced portions.',
    readTime: '5 min guide',
    overview:
      'Home-cooked Indian non-vegetarian food can be remarkably supportive for steady blood sugar and energy when prepared with moderate oil and generous vegetables. Lean chicken breast or thigh, omega-3 rich fish like mackerel, rohu, or pomfret, and eggs make hitting protein goals effortless without relying on heavy restaurant gravies.',
    practicalListTitle: 'Smart Non-Veg Home Kitchen Habits',
    practicalList: [
      'Rotate fish twice a week: Coastal fish curry, tawa-seared rohu, or mackerel paired with cabbage thoran and measured rice.',
      'Lighter home chicken curries: Use onion-tomato-ginger-garlic bases with turmeric and whole spices instead of cream or cashew-heavy restaurant gravies.',
      'Quick weeknight dinners: Tawa chicken tikka strips, clear chicken-vegetable soup, or stir-fried chicken with zucchini and beans.',
      'Keep plant fiber high: Never let meat replace vegetables—keep half your lunch and dinner plates filled with sabzi and salad.',
    ],
    swaps: [
      {
        from: 'Restaurant butter chicken with 2 butter naans',
        to: 'Home-style palak chicken or light tawa chicken with 1–2 wheat/jowar rotis & salad',
        why: 'Cuts excess refined flour and heavy cream while preserving satisfying spices.',
      },
      {
        from: 'Deep-fried chicken pakoras or wings',
        to: 'Air-fried or tawa-grilled tandoori chicken strips with mint curd',
        why: 'Delivers crisp tandoori flavor without inflammatory deep-frying oils.',
      },
      {
        from: 'Large plate of plain biryani with minimal meat',
        to: 'Measured pulao/biryani portion + extra chicken pieces + generous cucumber raita',
        why: 'Balances starch with protein and cooling probiotic curd.',
      },
    ],
    faqs: [
      {
        question: 'Is fish or chicken better in a PCOS wellness routine?',
        answer:
          'Both are helpful! Fatty fish like mackerel, salmon, and sardines bring omega-3 fats that support calm inflammation, while lean chicken offers versatile everyday protein.',
      },
      {
        question: 'How should I portion biryani or fish rice meals?',
        answer:
          'Enjoy them at lunch rather than late night, keep rice to roughly one small bowl, double the chicken or fish portion, and start with cucumber salad or raita.',
      },
      {
        question: 'Can I still include dal and sabzi if I eat non-veg?',
        answer:
          'Yes—rotating vegetarian dal lunches a couple of days a week keeps gut fiber diverse and digestion light.',
      },
    ],
    presetCheckIn: { diet: 'indian_nonveg', goal: 'weight_management' },
  },
  {
    slug: '/lean-pcos-diet-plan',
    category: 'Indian & Global Diet Guides',
    title: 'Lean PCOS Diet Plan',
    h1: 'Lean PCOS Diet Plan: Nourishing Meals Without Calorie Cutting',
    metaTitle: 'Lean PCOS Diet Plan – Nourishment Without Weight Loss | CyclePlate',
    metaDescription:
      'Support cycle rhythm, steady energy, and stress resilience with a Lean PCOS diet routine focused on nourishment rather than restrictive dieting.',
    readTime: '5 min guide',
    overview:
      'Not everyone with PCOS or PCOD needs to lose weight. In fact, pushing someone with Lean PCOS into low-calorie crash diets or fasted cardio often increases fatigue, hair shedding, and cycle irregularity. The goal for Lean PCOS is nourishment: steady blood sugar, adequate complex carbs, healthy fats, and strength-supporting protein.',
    practicalListTitle: 'Core Pillars for Lean PCOS Nourishment',
    practicalList: [
      'Never skip breakfast or under-eat: Aim for 3 nourishing meals plus 1–2 wholesome snacks spaced every 3.5–4.5 hours.',
      'Include healthy fats at every meal: Homemade ghee on roti, soaked almonds, walnuts, coconut chutney, avocado, or cold-pressed oils.',
      'Keep complex carbohydrates steady: Do not eliminate rice, rotis, oats, or millets—simply pair them with protein and vegetables.',
      'Prioritize gentle strength training over excessive cardio to build metabolically active muscle without depleting energy.',
    ],
    swaps: [
      {
        from: 'Skipping dinner or eating only clear soup to "be healthy"',
        to: 'Full nourishing dinner: dal, sabzi, 1–2 rotis with ghee, and paneer/eggs',
        why: 'Under-fueling signals stress to your body and worsens energy crashes.',
      },
      {
        from: 'Black coffee on an empty stomach until noon',
        to: 'Soaked nuts + savory protein breakfast before morning coffee',
        why: 'Protects morning cortisol balance and preserves lean muscle.',
      },
      {
        from: 'Endless 60-minute exhausting cardio',
        to: '30-minute brisk walk + 2–3 strength sessions per week',
        why: 'Builds strength and insulin sensitivity without chronic fatigue.',
      },
    ],
    faqs: [
      {
        question: 'Why do generic PCOS diets fail people with Lean PCOS?',
        answer:
          'Most generic plans assume weight loss is the primary goal and cut calories too aggressively, which can leave lean individuals tired, nutrient-deficient, and more stressed.',
      },
      {
        question: 'Can I eat ghee, nuts, and whole grains with Lean PCOS?',
        answer:
          'Yes! Healthy fats like homemade ghee, walnuts, and seeds plus whole grains like jowar, wheat, and rice provide essential energy for hormone production and daily stamina.',
      },
      {
        question: 'Should I ask my doctor about specific labs with Lean PCOS?',
        answer:
          'Yes—many clinicians check fasting insulin, thyroid function, vitamin D, B12, and ferritin/iron even when body weight is within a normal range.',
      },
    ],
    presetCheckIn: { goal: 'lean_pcos', symptoms: ['irregular_cycles', 'stress_sleep'] },
  },
  {
    slug: '/pcos-weight-loss-indian-diet',
    category: 'Indian & Global Diet Guides',
    title: 'PCOS Weight Management Indian Diet',
    h1: 'PCOS Weight Management Indian Diet: Sustainable Home Plates Without Starvation',
    metaTitle: 'PCOS Weight Management Indian Diet – Realistic Routine | CyclePlate',
    metaDescription:
      'Learn a sustainable, high-satiety Indian diet routine for PCOS weight management using fiber-rich sabzis, dal, protein-first meals, and gentle daily walks.',
    readTime: '5 min guide',
    overview:
      'Stubborn weight and intense sugar cravings are frustrating, especially when crash diets backfire within weeks. Sustainable PCOS weight management works by calming afternoon hunger hormones through high-volume vegetables, adequate daily protein, smart portioning of starches, and light post-meal movement—never starvation.',
    practicalListTitle: 'High-Satiety Habits for Steady Weight Support',
    practicalList: [
      'Lead with fiber volume: Eat 1 bowl of cucumber-carrot salad or cooked non-starchy sabzi at the start of lunch and dinner.',
      'Anchor every meal with protein: 1 bowl thick dal + curd/paneer, 2 eggs, or 100–120g chicken/fish keeps fullness lasting 4+ hours.',
      'Watch liquid calories & hidden snacks: Cut sugary sodas, packaged juices, and mindless office biscuits first.',
      'Walk 10 minutes after lunch and dinner: Gentle movement right after eating supports blood sugar steadiness effortlessly.',
    ],
    swaps: [
      {
        from: '2–3 fried puris or stuffed aloo parathas with butter',
        to: '2 moong dal chillas or 1 multigrain methi paratha with plain curd',
        why: 'Cuts excess oil while boosting protein and vegetable fiber.',
      },
      {
        from: 'Mindless evening bhujia or namkeen from the packet',
        to: 'Pre-portioned 1 cup roasted makhana or sprouted chana chaat',
        why: 'Controls portion density while keeping snacking crunchy and enjoyable.',
      },
      {
        from: 'Skipping lunch and overeating at 10 PM',
        to: 'Steady balanced lunch at 1 PM + light early dinner by 8 PM',
        why: 'Prevents late-night rebound cravings when willpower is lowest.',
      },
    ],
    faqs: [
      {
        question: 'How fast should weight change happen with PCOS?',
        answer:
          'Slow, steady consistency—often focusing first on improved energy, reduced cravings, and better sleep—is far healthier and more maintainable than rapid crash-diet drops.',
      },
      {
        question: 'Do I have to quit chai completely to manage weight?',
        answer:
          'No! Enjoy 1–2 cups of home-brewed chai with minimal or no sugar alongside a protein snack, rather than drinking sweet chai with biscuits on an empty stomach.',
      },
      {
        question: 'Is dinner timing important?',
        answer:
          'Finishing dinner 2–3 hours before sleep and keeping it slightly lighter than lunch helps digestion and overnight rest.',
      },
    ],
    presetCheckIn: { goal: 'weight_management', symptoms: ['weight_cravings', 'bloating_fatigue'] },
  },
  {
    slug: '/pcos-global-balanced-diet-plan',
    category: 'Indian & Global Diet Guides',
    title: 'PCOS Global Balanced Diet Plan',
    h1: 'PCOS & PCOD Global Balanced Diet Plan: Mediterranean & Everyday Bowls',
    metaTitle: 'PCOS Global Balanced Diet Plan – Bowls, Oats & Salads | CyclePlate',
    metaDescription:
      'A practical global PCOS wellness meal routine featuring savory breakfasts, Mediterranean grain bowls, Greek yogurt parfaits, and sheet-pan dinners.',
    readTime: '4 min guide',
    overview:
      'If your kitchen leans toward oats, sourdough, salads, sheet-pan meals, and Mediterranean bowls, you can apply the exact same blood-sugar-friendly structure effortlessly. Pair fiber-rich greens, beans, and whole grains with olive oil, avocado, eggs, Greek yogurt, tofu, or fatty fish.',
    practicalListTitle: 'Global Pantry Staples for Steady Energy',
    practicalList: [
      'Savory morning bowls: Scrambled eggs with spinach and avocado, or Greek yogurt with flaxseed, walnuts, and berries.',
      'Smart grain swaps: Quinoa, steel-cut oats, buckwheat, sprouted-grain toast, and pulse-based pastas.',
      'Easy Mediterranean lunches: Chickpea, cucumber, olive oil, and grilled chicken or tofu bowls with lemon-herb dressing.',
      '15-minute weeknight dinners: Sheet-pan baked salmon or chickpeas with broccoli, carrots, and sweet potato wedges.',
    ],
    swaps: [
      {
        from: 'Sweetened oat milk latte + pastry breakfast',
        to: '2-egg vegetable scramble with rye toast + unsweetened coffee',
        why: 'Prevents a morning blood sugar spike and mid-morning energy crash.',
      },
      {
        from: 'Flavored fruit yogurt cups loaded with syrup',
        to: 'Plain Greek yogurt topped with fresh berries, chia seeds & cinnamon',
        why: 'Triples protein while removing 15–20g of added sugar.',
      },
      {
        from: 'White pasta with creamy jar sauce',
        to: 'Chickpea or whole-wheat pasta tossed with lentil-veggie marinara & olive oil',
        why: 'Adds plant protein and soluble fiber to an easy comfort dinner.',
      },
    ],
    faqs: [
      {
        question: 'Is a Mediterranean-style diet helpful for PCOS routines?',
        answer:
          'Many dietitians favor Mediterranean-style eating because it naturally emphasizes olive oil, leafy greens, legumes, fish, nuts, and whole grains with minimal ultra-processed sugar.',
      },
      {
        question: 'Can I still eat oatmeal for breakfast?',
        answer:
          'Yes—choose steel-cut or rolled oats and stir in Greek yogurt, chia seeds, hemp hearts, or nut butter instead of eating plain sweet oatmeal.',
      },
      {
        question: 'What are easy desk snacks in a global kitchen?',
        answer:
          'Cucumber sticks with hummus, edamame, roasted chickpeas, an apple with almond butter, or Greek yogurt with cinnamon.',
      },
    ],
    presetCheckIn: { diet: 'global', goal: 'energy_cycle' },
  },

  // 2. Meal & Swap Guides (6 routes)
  {
    slug: '/pcos-indian-breakfast-ideas',
    category: 'Meal & Swap Guides',
    title: 'PCOS Indian Breakfast Ideas',
    h1: '10+ PCOS-Friendly Indian Breakfast Ideas That Actually Keep You Full',
    metaTitle: 'PCOS Indian Breakfast Ideas – Protein-First Morning Meals | CyclePlate',
    metaDescription:
      'Skip carb-only mornings. Discover delicious Indian PCOS breakfast ideas like moong dal chilla, paneer besan cheela, egg poha, and ragi dosa.',
    readTime: '5 min guide',
    overview:
      'Breakfast sets your craving curve for the next eight hours. Traditional Indian breakfasts like plain poha, upma, or white bread toast are often mostly simple carbohydrates. By keeping those familiar dishes and folding in protein and fiber, you turn breakfast into an all-morning energy anchor.',
    practicalListTitle: 'Quick 10–15 Minute Breakfast Combinations',
    practicalList: [
      '2 Moong Dal Chillas stuffed with grated paneer, coriander, and mint chutney.',
      '2-Egg Spinach & Onion Omelette paired with 1 multigrain phulka or small besan chilla.',
      'Vegetable Poha loaded with green peas, carrots, 2 tbsp roasted peanuts + 1 boiled egg or 1 bowl curd.',
      '2 Ragi or Oats Dosas served with a generous bowl of thick lentil sambar and peanut chutney.',
      'Savory Oats Upma cooked with beans, peas, curry leaves, and 1 tbsp flaxseed powder.',
      'Hung Curd / Greek Yogurt Bowl with roasted pumpkin seeds, walnuts, cinnamon, and half a diced apple.',
    ],
    swaps: [
      {
        from: '2 slices white bread with butter and fruit jam',
        to: '2 besan-veggie chillas with paneer or 2 scrambled eggs on multigrain toast',
        why: 'Boosts morning protein from ~4g to ~16–18g for lasting fullness.',
      },
      {
        from: 'Just tea and Marie/glucose biscuits at 8 AM',
        to: '4 soaked almonds first, then balanced savory breakfast before or with chai',
        why: 'Stops early-morning jittery energy dips and 11 AM hunger pangs.',
      },
    ],
    faqs: [
      {
        question: 'Is poha or upma bad for PCOS?',
        answer:
          'Not at all! Plain poha is simply low in protein on its own. Add roasted peanuts, green peas, sprouts, or pair it with curd or an egg to make it balanced.',
      },
      {
        question: 'Should I eat within an hour of waking up?',
        answer:
          'Aim for a balanced breakfast within 60–90 minutes of waking—especially before drinking strong tea or coffee—to keep morning energy steady.',
      },
      {
        question: 'Are smoothies good for breakfast?',
        answer:
          'Fruit-juice smoothies digest quickly and can trigger hunger soon after. If you blend one, include spinach, protein (curd/tofu), flaxseed, and whole berries rather than juice.',
      },
    ],
    presetCheckIn: { symptoms: ['weight_cravings', 'bloating_fatigue'] },
  },
  {
    slug: '/pcos-indian-lunch-ideas',
    category: 'Meal & Swap Guides',
    title: 'PCOS Indian Lunch Ideas',
    h1: 'PCOS Indian Lunch Ideas: How to Build a Balanced Home Thali',
    metaTitle: 'PCOS Indian Lunch Ideas – Balanced Thali Guide | CyclePlate',
    metaDescription:
      'Learn how to structure everyday Indian lunches—dal, roti, rice, sabzi, curd, chicken, or fish—for steady afternoon energy without the 3 PM slump.',
    readTime: '4 min guide',
    overview:
      'Lunch is typically the most substantial home or tiffin meal of the day. If you frequently feel sleepy at 3 PM after eating, the culprit is usually too much rice or roti compared to dal, protein, and vegetables—not Indian food itself. Use the 50-25-25 thali layout for effortless balance.',
    practicalListTitle: 'Tiffin & Home Thali Combinations',
    practicalList: [
      'Classic Veg Thali: Cucumber-tomato salad + palak paneer or bhindi + 1 bowl thick yellow dal + 1.5 multigrain rotis.',
      'Rajma-Rice Upgrade: 1 full bowl rajma + 1 small bowl rice + cabbage-carrot sabzi + mint chaas.',
      'South Indian Balanced Plate: Measured hand-pounded rice + thick drumstick sambar + beans poriyal + curd.',
      'Eggetarian / Non-Veg Tiffin: 1 bowl home-style egg curry or 120g chicken curry + 1–2 rotis + kachumber salad.',
    ],
    swaps: [
      {
        from: '3 rotis with 1 tiny katori of thin dal',
        to: '1–2 rotis + 1 large bowl thick dal/chole + 1 bowl sabzi + salad',
        why: 'Flips the carb-to-protein ratio while keeping total meal satisfaction high.',
      },
      {
        from: 'Eating carbs first, skipping salad',
        to: 'Eat cucumber/carrot salad first, then dal/protein, then roti or rice',
        why: 'Fiber first slows down glucose absorption and reduces post-lunch sleepiness.',
      },
    ],
    faqs: [
      {
        question: 'Can I eat rice for lunch every day?',
        answer:
          'Yes, especially when paired with generous dal, curry, non-starchy sabzi, and salad—and kept to roughly a quarter of your plate.',
      },
      {
        question: 'How do I pack a PCOS-friendly office tiffin?',
        answer:
          'Pack a separate small box of sliced cucumber/carrots, carry 1 bowl thick dal or paneer/chicken curry, 1–2 rotis, and add a small cup of plain chaas or roasted chana for later.',
      },
      {
        question: 'Why does a 10-minute walk after lunch help so much?',
        answer:
          'Working leg muscles gently use circulating glucose right after eating, noticeably smoothing out afternoon brain fog and heaviness.',
      },
    ],
    presetCheckIn: { activity: 'sedentary', symptoms: ['bloating_fatigue'] },
  },
  {
    slug: '/pcos-indian-dinner-ideas',
    category: 'Meal & Swap Guides',
    title: 'PCOS Indian Dinner Ideas',
    h1: 'Light & Nourishing PCOS Indian Dinner Ideas for Restful Sleep',
    metaTitle: 'PCOS Indian Dinner Ideas – Light & Satisfying Meals | CyclePlate',
    metaDescription:
      'Discover easy, digestible Indian dinner ideas for PCOS & PCOD routines—khichdi, paneer bhurji, egg curry, and clear soups—for better sleep.',
    readTime: '4 min guide',
    overview:
      'Because physical activity drops at night, heavy, greasy, or very late dinners often lead to bloating, sluggish mornings, and restless sleep. A calm PCOS-friendly dinner is warm, cooked, protein-anchored, and finished 2 to 3 hours before bedtime.',
    practicalListTitle: 'Comforting Weeknight Indian Dinners',
    practicalList: [
      'Vegetable Dalia or Moong Khichdi paired with roasted jeera curd (raita) and a spoon of ghee.',
      'Paneer or Tofu & Bell Pepper Bhurji with 1 multigrain phulka or clear moong soup.',
      '2-Egg Vegetable Omelette Wrap in 1 thin besan-wheat roti with mint chutney.',
      'Tawa-Grilled Chicken or Fish with steamed broccoli/beans and 1 bowl clear vegetable soup.',
      'Lauki Chana Dal with 2 small jowar or besan-oats rotis.',
    ],
    swaps: [
      {
        from: 'Eating dinner at 10:30 PM with heavy fried curry or delivery',
        to: '8:00 PM home-cooked moong khichdi or paneer-veggie bowl',
        why: 'Gives digestion 2–3 hours to settle before sleep for deeper overnight recovery.',
      },
      {
        from: 'Raw cold salad bowl as the entire dinner',
        to: 'Warm cooked vegetables + clear soup + paneer, tofu, eggs, or dal',
        why: 'Cooked meals are gentler on evening digestion and prevent nighttime bloating.',
      },
    ],
    faqs: [
      {
        question: 'Is skipping dinner good for PCOS?',
        answer:
          'No. Going to bed hungry can disrupt sleep and trigger intense cravings the next day. A light, protein-rich cooked dinner works far better.',
      },
      {
        question: 'Can I eat khichdi for dinner?',
        answer:
          'Yes! Use extra moong dal (equal dal to rice or broken wheat/dalia), add chopped veggies like lauki or spinach, and pair with curd for protein.',
      },
      {
        question: 'What if I work late and eat around 9:30 PM?',
        answer:
          'Have a solid high-protein evening snack around 5:30–6:00 PM (like sprouts or boiled eggs) so your 9:30 PM dinner can be smaller and easily digestible.',
      },
    ],
    presetCheckIn: { symptoms: ['stress_sleep', 'bloating_fatigue'] },
  },
  {
    slug: '/pcos-evening-snacks-india',
    category: 'Meal & Swap Guides',
    title: 'PCOS Evening Snacks India',
    h1: '10 Healthy Indian Evening Snacks for PCOS That Beat 5 PM Cravings',
    metaTitle: 'PCOS Evening Snacks India – Beat 5 PM Tea-Time Cravings | CyclePlate',
    metaDescription:
      'Replace biscuits, samosas, and namkeen with crunchy, satisfying Indian PCOS evening snacks like makhana, roasted chana, sprouts, and boiled eggs.',
    readTime: '4 min guide',
    overview:
      'Between 4:30 PM and 6:30 PM, energy naturally dips and office or home tea cravings peak. Reaching for Marie biscuits, rusk, mathri, or fried samosas creates a quick sugar rush followed by a bigger crash before dinner. Keeping crunchy, whole-food snacks ready solves this habit cleanly.',
    practicalListTitle: 'No-Fuss 5 PM Kitchen & Desk Snacks',
    practicalList: [
      '1 cup dry-roasted makhana (fox nuts) tossed with a drop of ghee, turmeric, and black pepper.',
      '1 small bowl roasted chana (chickpeas) + 1 small orange or guava.',
      'Sprouted moong & kala chana chaat with diced tomato, onion, lemon juice, and coriander.',
      '1–2 boiled eggs sprinkled with rock salt and jeera powder.',
      '1 cup masala puffed rice (murmura) mixed with 1 tbsp roasted peanuts and cucumber.',
      '1 glass salted chaas or tulsi-ginger tea with 6–8 almonds and pumpkin seeds.',
    ],
    swaps: [
      {
        from: '3–4 digestive/Marie biscuits or toast rusk with chai',
        to: 'Roasted makhana or 2 tbsp roasted chana with low-sugar ginger chai',
        why: 'Cuts refined maida and palm oil while keeping the comforting tea-time crunch.',
      },
      {
        from: 'Deep-fried bhujia, samosa, or potato chips',
        to: 'Sprouted moong chaat or roasted peanuts with cucumber',
        why: 'Delivers crisp texture with plant protein and fiber instead of heavy oil.',
      },
    ],
    faqs: [
      {
        question: 'Are "digestive" biscuits okay for PCOS snacks?',
        answer:
          'Most packaged digestive biscuits still contain refined flour, added sugar, and vegetable oils. Whole snacks like roasted chana, makhana, or nuts are much better choices.',
      },
      {
        question: 'Can I drink chai in the evening?',
        answer:
          'Yes—keep it low in sugar and try to have your last caffeinated cup before 4–5 PM if you struggle with falling asleep at night.',
      },
      {
        question: 'What if I crave something sweet at 5 PM?',
        answer:
          'Pair 1 whole fruit (apple, pear, guava) with 6–8 almonds or 1 date stuffed with a walnut half so fiber and fat cushion natural sweetness.',
      },
    ],
    presetCheckIn: { symptoms: ['weight_cravings'] },
  },
  {
    slug: '/pcos-smart-food-swaps',
    category: 'Meal & Swap Guides',
    title: 'PCOS Smart Food Swaps',
    h1: 'Smart Indian & Everyday Food Swaps for PCOS Wellness Routines',
    metaTitle: 'PCOS Smart Food Swaps – Practical Home Upgrades | CyclePlate',
    metaDescription:
      'Discover realistic, zero-deprivation PCOS food swaps for Indian and global kitchens—upgrade biscuits, white rice, juices, and snacks effortlessly.',
    readTime: '5 min guide',
    overview:
      'Lasting routines come from smart upgrades, not bans. Instead of throwing out everything in your kitchen, swap one high-glycemic or ultra-processed habit at a time for a familiar, satisfying whole-food option.',
    practicalListTitle: 'High-Impact Swaps Across Your Day',
    practicalList: [
      'Morning swap: Replace sugary cereals or plain toast with moong chilla, besan cheela, or eggs + multigrain roti.',
      'Grain swap: Mix 50% wheat with jowar, bajra, or besan (missi roti) to naturally boost fiber and protein.',
      'Beverage swap: Trade packaged fruit juices and sodas for whole fruit, nimbu pani without sugar, or jeera chaas.',
      'Dessert swap: Trade daily milk chocolate or mithai for 1 square 75% dark chocolate with walnuts or cinnamon yogurt.',
    ],
    swaps: [
      {
        from: 'White bread / maida kulcha / biscuits',
        to: 'Missi roti, jowar bhakri, sourdough, or roasted makhana',
        why: 'Higher fiber and slower digestion keep energy steadier.',
      },
      {
        from: 'Fruit juice (even fresh-pressed without pulp)',
        to: 'Whole fruit with peel + 5–6 soaked almonds',
        why: 'Whole fruit fiber prevents sudden fructose surges.',
      },
      {
        from: 'Flavored sugary yogurt / ice cream',
        to: 'Plain curd or Greek yogurt with berries & toasted seeds',
        why: 'Adds probiotics and protein without added syrups.',
      },
      {
        from: 'Refined sugar-heavy tea 3 times daily',
        to: '1–2 lightly sweetened ginger/cardamom chais + herbal spearmint/tulsi tea',
        why: 'Trims excess liquid sugar gently over the week.',
      },
    ],
    faqs: [
      {
        question: 'Do I have to make every swap on Day 1?',
        answer:
          'No! Pick just 2 swaps this week—such as upgrading your breakfast and your 5 PM tea snack—and build from there once they feel automatic.',
      },
      {
        question: 'Is jaggery or honey better than white sugar?',
        answer:
          'While jaggery and honey contain trace minerals, the body still processes them similarly to sugar. Reducing overall sweetness gradually works best.',
      },
      {
        question: 'Are millets better than wheat for every meal?',
        answer:
          'Millets like jowar, bajra, and ragi are wonderful rotated with whole wheat, rather than forcing one grain exclusively.',
      },
    ],
    presetCheckIn: { goal: 'weight_management' },
  },
  {
    slug: '/low-gi-indian-foods-for-pcos',
    category: 'Meal & Swap Guides',
    title: 'Low-GI Indian Foods for PCOS',
    h1: 'Low-GI Indian Foods List for PCOS & Steady Daily Energy',
    metaTitle: 'Low-GI Indian Foods for PCOS – Everyday Kitchen Guide | CyclePlate',
    metaDescription:
      'Explore everyday low glycemic index Indian foods—dals, millets, vegetables, seeds, and dairy—plus simple cooking tricks to lower meal glycemic impact.',
    readTime: '5 min guide',
    overview:
      'Low-glycemic-index (Low-GI) foods release glucose gradually into the bloodstream instead of creating sharp spikes and crashes. Fortunately, traditional Indian pantries are packed with naturally low-GI staples—from legumes and leafy greens to nuts, seeds, and fermented dairy.',
    practicalListTitle: 'Everyday Low-GI Indian Foods to Stock Up On',
    practicalList: [
      'Dals & Legumes: Moong dal, masoor dal, chana dal, rajma, kala chana, chole, and soya chunks.',
      'Vegetables: Bhindi, lauki, palak, methi, baingan, broccoli, cauliflower, cabbage, beans, and cucumber.',
      'Grains & Millets: Rolled/steel-cut oats, jowar, bajra, barley (jau), quinoa, and besan (gram flour).',
      'Fruits, Nuts & Seeds: Guava, apple, pear, orange, berries, almonds, walnuts, flaxseed, chia, and pumpkin seeds.',
    ],
    swaps: [
      {
        from: 'Instant flavored oats or white poha alone',
        to: 'Steel-cut oats upma with veggies, or poha with peanuts & peas',
        why: 'Minimally processed grains plus fat/protein dramatically lower meal GI.',
      },
      {
        from: 'Plain wheat roti',
        to: 'Missi roti (wheat + besan + methi leaves) or jowar-wheat roti',
        why: 'Adding chickpea flour and greens slows carbohydrate breakdown.',
      },
    ],
    faqs: [
      {
        question: 'Does how I pair foods change the glycemic response?',
        answer:
          'Yes! Even a higher-GI food like white rice creates a much gentler curve when eaten after salad and alongside thick dal, ghee, and sabzi.',
      },
      {
        question: 'Which fruits are lowest-GI in India?',
        answer:
          'Guava, apple, pear, plum, pomegranate, orange, and berries are great everyday choices when eaten whole rather than juiced.',
      },
      {
        question: 'Are millets always low GI?',
        answer:
          'Whole millets (jowar, bajra, foxtail millet) are generally gentler than polished white rice, especially when cooked with vegetables and dal.',
      },
    ],
    presetCheckIn: { symptoms: ['weight_cravings', 'irregular_cycles'] },
  },

  // 3. Symptom & Lifestyle Focus Guides (6 routes)
  {
    slug: '/pcos-blood-sugar-and-cravings-guide',
    category: 'Symptom & Lifestyle Focus Guides',
    title: 'Blood Sugar & Cravings Guide',
    h1: 'PCOS Blood Sugar & Sugar Cravings Guide: Calm Afternoon Dips Naturally',
    metaTitle: 'PCOS Blood Sugar & Sugar Cravings Guide | CyclePlate',
    metaDescription:
      'Tame intense sugar cravings and afternoon fatigue with practical meal sequencing, protein-first breakfasts, and 10-minute post-meal walks.',
    readTime: '5 min guide',
    overview:
      'Intense 4 PM or post-dinner sweet cravings are rarely about willpower—they are usually a sign of a bumpy glucose curve earlier in the day. When breakfast or lunch is heavy on fast carbs and light on protein, blood sugar dips a few hours later and your brain asks for quick sugar.',
    practicalListTitle: '4 Practical Habits to Smooth Daily Cravings',
    practicalList: [
      'Start savory: Swap sweet breakfasts for 15–20g protein (eggs, paneer chilla, or moong dal + curd).',
      'Use meal sequencing: Eat fiber (salad/sabzi) first, protein second, and rice or roti last.',
      'Walk 10 minutes after meals: Even pacing inside your living room after lunch and dinner makes a difference.',
      'Never arrive at dinner starving: Eat a planned protein-fiber snack around 5 PM.',
    ],
    swaps: [
      {
        from: 'Skipping lunch then grabbing sugary snacks at 5 PM',
        to: 'Balanced 1 PM thali + 5 PM roasted chana & fruit',
        why: 'Consistent fueling prevents urgent sugar cravings.',
      },
      {
        from: 'Ice cream or sweets right after dinner',
        to: '10-minute post-dinner walk + herbal cinnamon/mint tea',
        why: 'Breaks the automatic dessert habit while aiding digestion.',
      },
    ],
    faqs: [
      {
        question: 'Why do I crave sweets right after lunch or dinner?',
        answer:
          'A carb-heavy meal can cause a rapid rise and dip in blood glucose, creating a temporary urge for quick sugar—plus habit loops around post-meal sweets.',
      },
      {
        question: 'Does cinnamon or methi water cure insulin resistance?',
        answer:
          'No single spice cures any medical condition. Enjoy cinnamon or soaked methi water as gentle culinary habits alongside balanced meals, sleep, and movement.',
      },
      {
        question: 'Should I eliminate fruit if I have sugar cravings?',
        answer:
          'No—whole fruits contain fiber, water, and micronutrients. Pairing fruit with a few almonds or seeds keeps them satisfying.',
      },
    ],
    presetCheckIn: { symptoms: ['weight_cravings'], goal: 'weight_management' },
  },
  {
    slug: '/pcos-acne-and-skin-diet-guide',
    category: 'Symptom & Lifestyle Focus Guides',
    title: 'PCOS Acne & Skin Diet Guide',
    h1: 'PCOS Acne, Oily Skin & Hair Support: Gentle Anti-Inflammatory Food Habits',
    metaTitle: 'PCOS Acne & Skin Diet Guide – Calm Routine | CyclePlate',
    metaDescription:
      'Support clearer skin and hair wellness alongside medical care with low-sugar meals, omega-3 seeds, zinc-rich foods, and gut-friendly routines.',
    readTime: '5 min guide',
    overview:
      'Persistent jawline breakouts, scalp oiliness, or hair shedding can feel discouraging. While a dermatologist or gynecologist handles targeted skincare and lab checks, your daily kitchen routine can reduce high-sugar swings and add anti-inflammatory omega-3s, zinc, and antioxidants.',
    practicalListTitle: 'Skin & Hair Supportive Kitchen Anchors',
    practicalList: [
      'Lower added sugar & refined snacks: Frequent sugar spikes can worsen skin oiliness over time.',
      'Daily omega-3s: 1 tbsp ground flaxseed, 2 walnuts, or fatty fish twice weekly.',
      'Zinc & protein for hair support: Pumpkin seeds, moong dal, chole, eggs, paneer, and chicken.',
      'Hydrating herbal infusions: Spearmint or tulsi-ginger tea in place of sugary sodas or milky coffees.',
    ],
    swaps: [
      {
        from: 'Sweetened cold coffee or chocolate milkshakes',
        to: 'Spearmint tea or lightly spiced almond/oats latte',
        why: 'Cuts liquid sugar and lets you observe if skim milk triggers breakouts.',
      },
      {
        from: 'Fried street snacks and packaged chips',
        to: 'Pumpkin seeds, walnuts, and fresh fruit/sprout bowls',
        why: 'Replaces oxidized frying oils with skin-supportive micronutrients.',
      },
    ],
    faqs: [
      {
        question: 'Does cutting out dairy clear PCOS acne?',
        answer:
          'Not for everyone. Some people notice fewer breakouts when reducing skim milk or sugary dairy drinks while still tolerating fermented curd well. Keep an honest 3-week food note and check with a dietitian.',
      },
      {
        question: 'Can food alone fix hair thinning?',
        answer:
          'Food supports overall hair building blocks—especially protein, iron/ferritin, zinc, and B12—but persistent hair thinning warrants checking iron, thyroid, and vitamin D levels with your doctor.',
      },
      {
        question: 'How long do diet habits take to show on skin?',
        answer:
          'Skin turnover takes several weeks, so focus on steady, calm habits over 6–12 weeks rather than expecting overnight changes.',
      },
    ],
    presetCheckIn: { symptoms: ['acne_hair'], goal: 'skin_gut' },
  },
  {
    slug: '/pcos-bloating-and-gut-health-guide',
    category: 'Symptom & Lifestyle Focus Guides',
    title: 'Bloating & Gut Health Guide',
    h1: 'PCOS Bloating, Sluggish Digestion & Gut Comfort Routine',
    metaTitle: 'PCOS Bloating & Gut Health Guide – Daily Routine | CyclePlate',
    metaDescription:
      'Ease post-meal bloating and heaviness with warm cooked vegetables, Indian digestive spices, probiotic curd, hydration timing, and gentle movement.',
    readTime: '4 min guide',
    overview:
      'Feeling uncomfortably bloated after normal meals is a common complaint alongside PCOS and high stress. Supporting gut comfort does not require harsh detox teas or extreme elimination diets—warm cooked meals, unhurried chewing, fermented curd, and gentle spices go a long way.',
    practicalListTitle: 'Gentle Gut-Comfort Habits',
    practicalList: [
      'Cook your veggies at dinner: Steamed or lightly sauteed lauki, turai, spinach, and carrots are easier to digest than giant raw salads at night.',
      'Traditional kitchen carminatives: Cook dals with hing (asafoetida), jeera, ginger, and turmeric.',
      'Include daily gentle probiotics: Fresh homemade curd, jeera chaas, or fermented idli/dosa batter.',
      'Slow down at meals: Put down your phone while eating and chew thoroughly to reduce trapped air.',
    ],
    swaps: [
      {
        from: 'Carbonated diet sodas or sparkling drinks with meals',
        to: 'Warm water or room-temperature jeera-ajwain water between meals',
        why: 'Avoids swallowing carbonation gas during digestion.',
      },
      {
        from: 'Chilled raw salad bowl at 9 PM',
        to: 'Warm moong-vegetable soup or cooked bottle gourd sabzi with curd',
        why: 'Warm, cooked fiber sits much lighter overnight.',
      },
    ],
    faqs: [
      {
        question: 'Should I take probiotic supplements for bloating?',
        answer:
          'Food sources like homemade curd, chaas, and idli are great starting points. Ask your doctor or dietitian before starting high-dose supplements.',
      },
      {
        question: 'Why does dal sometimes make me bloated?',
        answer:
          'Soaking whole legumes overnight, discarding soaking water, cooking thoroughly with hing and ginger, and starting with lighter split moong dal makes legumes much easier to digest.',
      },
      {
        question: 'Does walking help bloating?',
        answer:
          'Yes—a slow 10-minute walk after eating gently stimulates gut motility and eases post-meal fullness.',
      },
    ],
    presetCheckIn: { symptoms: ['bloating_fatigue'], goal: 'skin_gut' },
  },
  {
    slug: '/pcos-stress-and-sleep-routine',
    category: 'Symptom & Lifestyle Focus Guides',
    title: 'Stress & Sleep Routine',
    h1: 'PCOS Stress, Cortisol & Sleep Routine: Restorative Daily Habits',
    metaTitle: 'PCOS Stress & Sleep Routine – Calm Lifestyle Guide | CyclePlate',
    metaDescription:
      'Support calm energy and better sleep with morning sunlight, caffeine cutoffs, magnesium-rich foods, and nervous-system-friendly movement.',
    readTime: '5 min guide',
    overview:
      'Poor sleep and chronic daily stress quietly amplify cravings, fatigue, and cycle disruption. When you are running on 5 hours of sleep and morning coffee alone, your body stays in high-alert mode. Small anchor habits—from morning daylight to a 2 PM caffeine boundary—help restore natural rhythm.',
    practicalListTitle: 'Daily Nervous-System & Sleep Anchors',
    practicalList: [
      'Morning light within 30 minutes of waking: Step onto your balcony or near a bright window for 5–10 minutes.',
      'Caffeine boundary at 2:00 PM: Switch afternoon cups to tulsi, chamomile, or spearmint herbal tea.',
      'Magnesium-rich foods: Pumpkin seeds, almonds, spinach, bananas, and dark leafy greens in evening meals.',
      '45-minute digital sunset: Dim overhead lights and park phones away from the pillow before bed.',
    ],
    swaps: [
      {
        from: 'Strong coffee at 5 PM to push through work',
        to: '5-minute brisk stretch + glass of water + roasted chana & tulsi tea',
        why: 'Protects deep sleep cycles later that night.',
      },
      {
        from: 'Skipping breakfast and doing intense fasted HIIT',
        to: 'Light pre-workout bite (banana + almonds) + strength or brisk walk',
        why: 'Prevents unnecessary stress fatigue and mid-day burnout.',
      },
    ],
    faqs: [
      {
        question: 'Can poor sleep affect sugar cravings the next day?',
        answer:
          'Yes! Even a few nights of short sleep temporarily shift hunger cues, making quick sugary snacks feel much harder to resist the next afternoon.',
      },
      {
        question: 'What is a calming bedtime drink?',
        answer:
          'Warm chamomile tea, spearmint tea, or warm milk with a pinch of turmeric and nutmeg (if dairy suits you) without heavy added sugar.',
      },
      {
        question: 'How many hours of sleep should I aim for?',
        answer:
          'Most adults feel best on 7.5 to 8.5 hours of consistent sleep with roughly similar wake and sleep times on weekdays and weekends.',
      },
    ],
    presetCheckIn: { symptoms: ['stress_sleep'], goal: 'energy_cycle' },
  },
  {
    slug: '/seed-cycling-for-pcos-guide',
    category: 'Symptom & Lifestyle Focus Guides',
    title: 'Seed Cycling for PCOS Guide',
    h1: 'Seed Cycling for PCOS & PCOD: Honest Food-First Kitchen Guide',
    metaTitle: 'Seed Cycling for PCOS Guide – Practical How-To | CyclePlate',
    metaDescription:
      'Learn how seed cycling works using flax, pumpkin, sesame, and sunflower seeds, what nutrients they provide, and realistic expectations.',
    readTime: '4 min guide',
    overview:
      'Seed cycling involves rotating four culinary seeds—flax, pumpkin, sesame, and sunflower—across two phases of the month. While clinical evidence proving that seed cycling directly regulates hormones on its own is limited, these four seeds are genuinely rich in fiber, omega-3s, zinc, magnesium, calcium, and vitamin E.',
    practicalListTitle: 'The 2-Phase Seed Rotation (Food Habit Only)',
    practicalList: [
      'Days 1–14 (Follicular phase): 1 tbsp freshly ground flaxseed + 1 tbsp raw pumpkin seeds daily.',
      'Days 15–28 (Luteal phase): 1 tbsp sesame seeds (til) + 1 tbsp sunflower seeds daily.',
      'Irregular cycles? Simply switch every 14 days (2 weeks Flax + Pumpkin, then 2 weeks Sesame + Sunflower).',
      'Storage tip: Grind flaxseed weekly and keep it in an airtight jar in the fridge so healthy oils stay fresh.',
    ],
    swaps: [
      {
        from: 'Eating raw whole flaxseeds (which pass through mostly undigested)',
        to: 'Lightly grinding flaxseeds and stirring into curd, oats, or atta',
        why: 'Grinding unlocks plant omega-3 fats and lignans for absorption.',
      },
      {
        from: 'Salted, oil-roasted packaged seed mixes with sugar coating',
        to: 'Plain dry-roasted or raw unsalted seeds bought whole',
        why: 'Avoids unnecessary sodium, sugar, and refined oils.',
      },
    ],
    faqs: [
      {
        question: 'Is seed cycling a guaranteed cure for irregular periods?',
        answer:
          'No. Treat seed cycling as a nutritious daily fiber and mineral habit rather than a medical cure. Always work with a gynecologist for persistent cycle irregularities.',
      },
      {
        question: 'Can I eat seeds if my cycle is absent or unpredictable?',
        answer:
          'Yes, as long as you have no seed allergies—many people simply alternate Phase 1 and Phase 2 every 14 days.',
      },
      {
        question: 'How do I fit seeds into Indian cooking easily?',
        answer:
          'Mix ground flax into curd or roti dough, sprinkle pumpkin seeds on fruit, and add toasted sesame to sabzi, chutneys, or stir-fries.',
      },
    ],
    presetCheckIn: { symptoms: ['irregular_cycles'], goal: 'energy_cycle' },
  },
  {
    slug: '/pcos-daily-workout-routine',
    category: 'Symptom & Lifestyle Focus Guides',
    title: 'PCOS Daily Workout Routine',
    h1: 'PCOS Daily Movement & Workout Routine: Walk, Lift & Recover',
    metaTitle: 'PCOS Daily Workout Routine – Sustainable Movement | CyclePlate',
    metaDescription:
      'Build a sustainable weekly PCOS workout schedule combining 10-minute post-meal walks, beginner strength training, and gentle recovery days.',
    readTime: '5 min guide',
    overview:
      'You do not need punishing two-hour gym sessions to support PCOS wellness. Muscle tissue acts like a natural sponge for blood glucose, which means combining daily walking with 2 to 3 short strength-training sessions each week creates outstanding results without leaving you burnt out.',
    practicalListTitle: 'Weekly Balanced Movement Blueprint',
    practicalList: [
      'Every day: 10-minute gentle walk after lunch and dinner (adds ~2,500 effortless steps daily).',
      '3 days/week (25–35 mins): Strength training—squats, glute bridges, lunges, wall/knee push-ups, and dumbbell rows.',
      '2 days/week (30 mins): Brisk outdoor walk, cycling, or swimming at a conversational pace.',
      '2 days/week: Gentle stretching, restorative yoga, or full rest—never feel guilty for resting.',
    ],
    swaps: [
      {
        from: '7 days/week exhausting high-impact jump workouts',
        to: '3 days strength training + daily walking + 2 restorative days',
        why: 'Builds lean muscle steadily without spiking fatigue and soreness.',
      },
      {
        from: 'Sitting 8 hours straight then trying to make up for it on Sunday',
        to: 'Standing 2 minutes every hour + 10-minute post-meal walks',
        why: 'Frequent light movement beats one extreme weekend workout.',
      },
    ],
    faqs: [
      {
        question: 'Can I work out at home without gym equipment?',
        answer:
          'Yes! Bodyweight squats, lunges, planks, push-ups, and resistance bands at home build real strength in 20–30 minutes.',
      },
      {
        question: 'Is morning or evening better for exercising?',
        answer:
          'Whichever time you can stick to consistently! Just avoid exercising completely fasted if it makes you dizzy or ravenous later.',
      },
      {
        question: 'How many steps per day is a realistic target?',
        answer:
          'If you currently sit most of the day at 3,000 steps, bumping up to 6,000–8,000 steps via post-meal walks is a realistic, high-impact goal.',
      },
    ],
    presetCheckIn: { activity: 'sedentary', goal: 'energy_cycle' },
  },

  // 4. High-Intent Comparison & Prep Guides (5 routes)
  {
    slug: '/pcos-vs-pcod-lifestyle-guide',
    category: 'Comparison & Prep Guides',
    title: 'PCOS vs PCOD Lifestyle Guide',
    h1: 'PCOS vs PCOD: Everyday Lifestyle & Nutrition Differences Explained Simply',
    metaTitle: 'PCOS vs PCOD Lifestyle Guide – Practical Overview | CyclePlate',
    metaDescription:
      'Understand how clinicians distinguish PCOD and PCOS in everyday terms, and why daily nutrition, sleep, and gentle movement overlap for both.',
    readTime: '5 min guide',
    overview:
      'In India especially, people often hear both "PCOD" and "PCOS" used interchangeably—yet feel confused about what changes in the kitchen. While only a qualified doctor can evaluate your diagnosis through clinical history, blood tests, and ultrasound, everyday supportive food and movement habits overlap closely for both.',
    practicalListTitle: 'Key Practical Takeaways for Daily Life',
    practicalList: [
      'Medical distinction belongs to your gynecologist: Clinicians evaluate ovulation patterns, hormone labs, and ovarian imaging carefully.',
      'Shared kitchen foundation: Both benefit from balanced blood sugar, protein-first breakfasts, colorful vegetables, and fewer ultra-processed snacks.',
      'Shared lifestyle foundation: Regular sleep timing, stress buffering, and post-meal walking support everyday energy regardless of the label.',
      'Personalization matters: Focus on your specific symptoms (cravings, skin, bloating, fatigue, or cycle gaps) rather than one-size-fits-all internet rules.',
    ],
    swaps: [
      {
        from: 'Self-diagnosing from social media checklists',
        to: 'Tracking 3 months of cycle dates & symptoms to share with a gynecologist',
        why: 'Gives your doctor clear, helpful context for accurate testing.',
      },
      {
        from: 'Following extreme starvation cleanses',
        to: 'Following a steady 50-25-25 balanced home plate routine',
        why: 'Sustainable daily nutrition supports long-term wellbeing safely.',
      },
    ],
    faqs: [
      {
        question: 'Do I need a completely different diet for PCOD versus PCOS?',
        answer:
          'In everyday nutrition practice, both rely on the same gentle fundamentals: steady protein, high-fiber vegetables, minimally processed carbs, and consistent meal spacing tailored to your symptoms.',
      },
      {
        question: 'Can lifestyle routines alone replace a doctor visit?',
        answer:
          'No. Healthy meals and movement complement medical care—they do not replace clinical evaluation, lab testing, or prescribed treatment when needed.',
      },
      {
        question: 'Why do symptoms look so different from person to person?',
        answer:
          'Genetics, stress, sleep, body composition, and insulin sensitivity vary widely, which is why matching your routine to your actual daily symptoms works best.',
      },
    ],
  },
  {
    slug: '/lean-pcos-vs-weight-loss-pcos',
    category: 'Comparison & Prep Guides',
    title: 'Lean PCOS vs Weight Management PCOS',
    h1: 'Lean PCOS vs Weight Management PCOS: Why Your Meal Routine Should Differ',
    metaTitle: 'Lean PCOS vs Weight Management PCOS Diet Comparison | CyclePlate',
    metaDescription:
      'Compare Lean PCOS nutrition priorities with Weight Management PCOS routines—portion sizing, healthy fats, strength training, and avoiding under-eating.',
    readTime: '4 min guide',
    overview:
      'Treating Lean PCOS with a weight-loss calorie-deficit diet is one of the most common mistakes in online wellness advice. While both profiles benefit from low-glycemic food pairing and steady protein, calorie energy needs and fat/carb portions should look quite different.',
    practicalListTitle: 'Side-by-Side Routine Priorities',
    practicalList: [
      'Energy intake: Lean PCOS maintains nourishing maintenance calories; Weight Management uses gentle fiber-rich satiety without crash dieting.',
      'Healthy fats: Lean PCOS benefits from generous nuts, seeds, avocado, and ghee; Weight Management keeps added cooking oils measured.',
      'Movement mix: Lean PCOS emphasizes strength training + moderate walks (limiting heavy cardio); Weight Management pairs daily step targets with strength work.',
      'Carb quality: Both choose whole grains, dals, and millets over maida and sugar—Lean PCOS simply keeps full portions.',
    ],
    swaps: [
      {
        from: 'Copying a 1,200-calorie weight-loss chart when already lean',
        to: 'Full balanced home meals with extra nuts, paneer, ghee, or rotis for energy',
        why: 'Prevents muscle loss, hair shedding, and unnecessary fatigue.',
      },
      {
        from: 'Skipping meals to "fix" cravings in weight management',
        to: 'Protein-first breakfast + high-volume sabzi lunches + planned 5 PM snack',
        why: 'Satisfies appetite naturally without rebound bingeing.',
      },
    ],
    faqs: [
      {
        question: 'Can someone with Lean PCOS still experience blood sugar swings?',
        answer:
          'Yes! Blood sugar and insulin signaling are not solely tied to body weight. Pairing carbs with protein and walking after meals helps lean individuals feel much steadier too.',
      },
      {
        question: 'Should Lean PCOS users avoid carbs?',
        answer:
          'No—adequate complex carbohydrates support thyroid, energy, and exercise recovery. Just pair them with protein and fiber.',
      },
      {
        question: 'How does CyclePlate adapt my plan?',
        answer:
          'Selecting Lean PCOS in the 60-second check-in keeps your plan nourishing and adds explicit portion reminders never to under-eat.',
      },
    ],
    presetCheckIn: { goal: 'lean_pcos' },
  },
  {
    slug: '/rice-vs-roti-for-pcos',
    category: 'Comparison & Prep Guides',
    title: 'Rice vs Roti for PCOS',
    h1: 'Rice vs Roti for PCOS: Which Is Better in an Indian Kitchen?',
    metaTitle: 'Rice vs Roti for PCOS – Honest Nutrition Comparison | CyclePlate',
    metaDescription:
      'Settle the rice vs roti debate for PCOS & PCOD. Learn how portion size, grain choice, and meal pairing matter far more than banning rice.',
    readTime: '4 min guide',
    overview:
      'If you grew up in a rice-loving South, East, or Coastal Indian home, being told to suddenly eat only wheat rotis feels miserable and unsustainable. The truth: neither rice nor roti is off-limits—what matters is portion size, minimal refining, and what shares the plate with it.',
    practicalListTitle: 'Smart Rules for Both Rice and Roti Lovers',
    practicalList: [
      'Portion matters most: Keep either rice (1 small katori) or rotis (1–2 medium) to roughly one quarter of your plate.',
      'Upgrade the grain: Try hand-pounded/parboiled/red/brown rice, or blend wheat flour with besan, jowar, or methi for rotis.',
      'Add a protein & fat buffer: Eating rice with thick sambar, fish curry, dal, ghee, and vegetable poriyal slows digestion naturally.',
      'Eat salad first: A crunchy cucumber-carrot starter before either rice or roti noticeably smooths post-meal energy.',
    ],
    swaps: [
      {
        from: '2 huge mounds of white rice with only thin rasam',
        to: '1 small bowl rice + 1 full bowl thick dal/curd + 1 bowl sabzi + salad',
        why: 'Keeps rice comfort while multiplying protein and fiber.',
      },
      {
        from: '4 plain refined wheat phulkas with potato curry',
        to: '2 missi/jowar rotis with palak paneer or chicken curry + kachumber',
        why: 'Replaces double-starch meals with balanced macros.',
      },
    ],
    faqs: [
      {
        question: 'Is brown rice always better than white rice?',
        answer:
          'Brown, red, or parboiled rice retains more bran fiber, which helps—but if you prefer white rice, pairing a modest portion with extra dal, sabzi, and ghee works great too.',
      },
      {
        question: 'Should I avoid rice at dinner?',
        answer:
          'Not strictly—a small bowl of moong dal khichdi or rice with light curry 2–3 hours before sleep is totally fine if portioned well.',
      },
      {
        question: 'Are gluten-free rotis like jowar or bajra necessary?',
        answer:
          'You only need to avoid wheat strictly if you have celiac disease or diagnosed gluten sensitivity; otherwise rotating wheat, jowar, bajra, and besan gives great variety.',
      },
    ],
  },
  {
    slug: '/walking-vs-hiit-for-pcos',
    category: 'Comparison & Prep Guides',
    title: 'Walking vs HIIT for PCOS',
    h1: 'Walking vs HIIT for PCOS: Choosing Movement That Energizes You',
    metaTitle: 'Walking vs HIIT for PCOS – Sustainable Exercise Guide | CyclePlate',
    metaDescription:
      'Compare daily walking and strength training against intense HIIT workouts for PCOS energy, recovery, and sustainable consistency.',
    readTime: '4 min guide',
    overview:
      'Many people force themselves into breathless, high-impact HIIT workouts thinking harder always equals better. Yet when sleep is poor or stress is high, daily HIIT can leave you exhausted and ravenous. Steady walking paired with moderate strength work often delivers better long-term consistency.',
    practicalListTitle: 'How to Pick the Right Movement Today',
    practicalList: [
      'Choose 10-minute post-meal walks every day: Zero joint strain, calming, and directly helpful after meals.',
      'Add 2–3 days of controlled strength training: Builds muscle without extreme breathlessness.',
      'Keep HIIT optional & infrequent: If you genuinely enjoy fast intervals, limit them to 1–2 short sessions/week when well-rested.',
      'Check the "after-workout test": Good movement leaves you refreshed an hour later—not needing a 2-hour nap.',
    ],
    swaps: [
      {
        from: '6 days/week intense bootcamps while sleeping 5 hours',
        to: 'Daily 30-min brisk walks + 2–3 moderate dumbbell/bodyweight sessions',
        why: 'Respects sleep recovery while keeping daily activity steady.',
      },
      {
        from: 'Skipping movement altogether because you lack 1 hour for the gym',
        to: 'Two 10-minute walks after lunch and dinner',
        why: 'Tiny daily habits compound faster than sporadic gym marathons.',
      },
    ],
    faqs: [
      {
        question: 'Is HIIT dangerous for PCOS?',
        answer:
          'No, healthy individuals can enjoy occasional intervals—it simply is not mandatory, and doing it daily while stressed or under-slept often backfires.',
      },
      {
        question: 'Can walking really make a difference?',
        answer:
          'Yes! Regular brisk walking and short post-meal strolls reliably support mood, sleep quality, and gentle daily energy expenditure.',
      },
      {
        question: 'What strength exercises are best for beginners?',
        answer:
          'Bodyweight squats, glute bridges, wall push-ups, step-ups, and light resistance band rows done slowly with good form.',
      },
    ],
    presetCheckIn: { activity: 'lightly_active' },
  },
  {
    slug: '/gynecologist-visit-checklist-for-pcos',
    category: 'Comparison & Prep Guides',
    title: 'Gynecologist Visit Checklist',
    h1: 'Gynecologist & Dietitian Visit Checklist for PCOS / PCOD Appointments',
    metaTitle: 'Gynecologist Visit Checklist for PCOS & PCOD | CyclePlate',
    metaDescription:
      'Prepare for your gynecologist or registered dietitian appointment with a practical symptom checklist, cycle notes, and smart questions to ask.',
    readTime: '4 min guide',
    overview:
      'Doctor appointments often feel rushed. Walking in with organized cycle dates, key symptom notes, and a short list of clear questions helps you get far more value from your consultation and ensures your care plan fits your real life.',
    practicalListTitle: 'What to Bring to Your Appointment',
    practicalList: [
      'Last 3–6 months of period start dates and typical cycle length (even if irregular or skipped).',
      'Top 2–3 daily concerns: e.g., afternoon sugar crashes, jawline acne, hair shedding, fatigue, or bloating.',
      'Current medications, vitamins, or herbal supplements you take—with exact labels or photos.',
      'Previous lab reports or ultrasound notes so tests are not unnecessarily repeated.',
    ],
    swaps: [
      {
        from: 'Trying to remember period dates on the spot in the clinic',
        to: 'Writing down the last 3 period dates & top questions in your phone notes',
        why: 'Saves appointment time for personalized guidance.',
      },
      {
        from: 'Starting random viral supplements before lab tests',
        to: 'Asking your doctor which baseline blood tests (vitamin D, B12, iron, thyroid, fasting insulin) make sense first',
        why: 'Targets actual deficiencies safely instead of guessing.',
      },
    ],
    faqs: [
      {
        question: 'Which doctors usually help with PCOS or PCOD?',
        answer:
          'A qualified gynecologist or endocrinologist handles diagnosis, medical testing, and treatment, while a registered dietitian helps tailor sustainable nutrition.',
      },
      {
        question: 'Should I fast before my appointment?',
        answer:
          'Ask the clinic beforehand—some morning blood panels (like fasting glucose/insulin or lipids) require an 8–12 hour water-only fast.',
      },
      {
        question: 'Can CyclePlate generate my visit prep notes automatically?',
        answer:
          'Yes! Complete the 60-second check-in on the homepage to get custom Doctor Visit Prep Notes based on your selected symptoms and goals.',
      },
    ],
  },
];

export const GUIDE_CATEGORIES: GuideCategory[] = [
  'Indian & Global Diet Guides',
  'Meal & Swap Guides',
  'Symptom & Lifestyle Focus Guides',
  'Comparison & Prep Guides',
];

export function findGuideBySlug(pathname: string): SeoGuide | undefined {
  return SEO_GUIDES.find((g) => g.slug === pathname);
}
