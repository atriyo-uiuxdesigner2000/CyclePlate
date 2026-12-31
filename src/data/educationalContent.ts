import { SeoFaq } from '../types/wellness';

export const SEED_CYCLING_GUIDE = {
  title: 'Seed Cycling Educational Guide',
  subtitle: 'A gentle, food-first culinary rotation using four everyday seeds—no pills or medical claims.',
  disclaimer:
    'Seed cycling is a traditional food-based habit that adds fiber, zinc, magnesium, lignans, and plant omega-3s to meals. Clinical evidence for directly altering hormones is limited; treat it strictly as a nourishing food habit rather than a medical treatment.',
  phases: [
    {
      phase: 'Phase 1 · Days 1–14 (or Weeks 1–2)',
      label: 'Follicular Phase Routine',
      seeds: '1 tbsp ground flaxseed + 1 tbsp raw pumpkin seeds daily',
      nutrients: 'Plant omega-3 (ALA), soluble fiber, lignans, and zinc',
      howToEat: 'Stir ground flax into morning curd or oats; sprinkle pumpkin seeds over afternoon fruit or salad.',
    },
    {
      phase: 'Phase 2 · Days 15–28 (or Weeks 3–4)',
      label: 'Luteal Phase Routine',
      seeds: '1 tbsp white or black sesame seeds + 1 tbsp sunflower seeds daily',
      nutrients: 'Calcium, vitamin E, selenium, and healthy unsaturated fats',
      howToEat: 'Toss toasted sesame (til) onto cooked sabzi or chutney; enjoy sunflower seeds with evening makhana or soup.',
    },
  ],
  irregularNote:
    'If your cycles are irregular or absent, simply alternate every 14 days (2 weeks Flax + Pumpkin, then 2 weeks Sesame + Sunflower) or follow the new-moon / full-moon calendar for an easy rhythm.',
};

export const HOME_FAQS: SeoFaq[] = [
  {
    question: 'Is CyclePlate a medical diagnosis or treatment plan for PCOS/PCOD?',
    answer:
      'No. CyclePlate is strictly an educational lifestyle and meal routine planner. It does not diagnose PCOS or PCOD, prescribe medications or supplements, or replace individualized care from a gynecologist or registered dietitian.',
  },
  {
    question: 'Do I need to cut out rice, roti, or Indian home cooking?',
    answer:
      'No. Everyday Indian home meals like dal, roti, measured rice, sabzi, curd, moong chilla, paneer, eggs, and fish can fit comfortably into a PCOS-friendly routine when paired with adequate protein, fiber, and mindful portions.',
  },
  {
    question: 'How is Lean PCOS handled differently in the meal planner?',
    answer:
      'When you select Lean PCOS (No Weight Loss Needed), CyclePlate keeps meal nourishment steady and avoids restrictive calorie-cutting advice, encouraging healthy fats, adequate protein, and gentle strength habits.',
  },
  {
    question: 'Where is my check-in information stored?',
    answer:
      'Everything runs locally inside your browser using localStorage. CyclePlate requires zero login, zero phone number, and zero email, and never sends your check-in selections to any external server.',
  },
];
