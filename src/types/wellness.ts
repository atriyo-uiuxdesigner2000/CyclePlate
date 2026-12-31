export type SymptomId =
  | 'irregular_cycles'
  | 'weight_cravings'
  | 'acne_hair'
  | 'bloating_fatigue'
  | 'stress_sleep';

export type GoalType =
  | 'weight_management'
  | 'lean_pcos'
  | 'energy_cycle'
  | 'skin_gut';

export type DietPreference =
  | 'indian_veg'
  | 'indian_egg'
  | 'indian_nonveg'
  | 'global';

export type ActivityLevel =
  | 'sedentary'
  | 'lightly_active'
  | 'moderately_active';

export type FocusProfileId =
  | 'blood_sugar'
  | 'inflammation_gut'
  | 'stress_sleep'
  | 'balanced_everyday';

export interface CheckInInput {
  symptoms: SymptomId[];
  goal: GoalType;
  diet: DietPreference;
  activity: ActivityLevel;
}

export interface MealSlot {
  slot:
    | 'Early Morning'
    | 'Breakfast'
    | 'Mid-Morning'
    | 'Lunch'
    | 'Evening Snack'
    | 'Dinner';
  meal: string;
  tip: string;
}

export interface DayPlan {
  day: number;
  label: string;
  meals: MealSlot[];
}

export interface FoodSwap {
  from: string;
  to: string;
  why: string;
}

export interface HabitGroup {
  period: 'Morning' | 'Afternoon' | 'Evening & Night';
  habit: string;
  detail: string;
}

export interface FocusProfile {
  id: FocusProfileId;
  title: string;
  dailyPriority: string;
  overview: string;
  pillars: string[];
  goalTailoredNote: string;
  swaps: FoodSwap[];
  habits: HabitGroup[];
  movementCue: string;
  doctorQuestions: string[];
}

export interface SeoFaq {
  question: string;
  answer: string;
}
