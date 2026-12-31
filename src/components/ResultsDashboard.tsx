import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Footprints,
  RotateCcw,
  Stethoscope,
} from 'lucide-react';
import { useState } from 'react';
import { SEED_CYCLING_GUIDE } from '../data/educationalContent';
import { MEAL_PLANS_BY_DIET } from '../data/mealPlans';
import { CheckInInput, DietPreference, FocusProfile } from '../types/wellness';
import {
  ACTIVITY_OPTIONS,
  DIET_OPTIONS,
  GOAL_OPTIONS,
  SYMPTOM_OPTIONS,
} from '../utils/classifier';
import { downloadPocketRoutineCard } from '../utils/exportCard';

interface ResultsDashboardProps {
  input: CheckInInput;
  profile: FocusProfile;
  selectedDay: number;
  onSelectDay: (day: number) => void;
  onSwitchDiet: (diet: DietPreference) => void;
  onReset: () => void;
}

export function ResultsDashboard({
  input,
  profile,
  selectedDay,
  onSelectDay,
  onSwitchDiet,
  onReset,
}: ResultsDashboardProps) {
  const [seedOpen, setSeedOpen] = useState(false);
  const [exportStatus, setExportStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [copiedNotes, setCopiedNotes] = useState(false);

  const dayPlans = MEAL_PLANS_BY_DIET[input.diet];
  const currentDayPlan = dayPlans.find((d) => d.day === selectedDay) ?? dayPlans[0];

  const goalLabel = GOAL_OPTIONS.find((g) => g.id === input.goal)?.label ?? input.goal;
  const dietLabel = DIET_OPTIONS.find((d) => d.id === input.diet)?.label ?? input.diet;
  const activityLabel =
    ACTIVITY_OPTIONS.find((a) => a.id === input.activity)?.label ?? input.activity;

  const selectedSymptomLabels =
    input.symptoms.length > 0
      ? input.symptoms.map((s) => SYMPTOM_OPTIONS.find((opt) => opt.id === s)?.label ?? s)
      : ['General everyday cycle & meal balance'];

  const handleDownloadCard = async () => {
    try {
      setExportStatus('saving');
      await downloadPocketRoutineCard({
        profile,
        dayPlan: currentDayPlan,
        diet: input.diet,
        goal: input.goal,
      });
      setExportStatus('saved');
      window.setTimeout(() => setExportStatus('idle'), 3000);
    } catch {
      setExportStatus('error');
      window.setTimeout(() => setExportStatus('idle'), 3500);
    }
  };

  const handleCopyDoctorNotes = async () => {
    const notesText = [
      'CyclePlate Appointment Prep Notes (Educational)',
      `Goal Context: ${goalLabel}`,
      `Routine Context: ${dietLabel} | ${activityLabel}`,
      `Noted Focus Areas: ${selectedSymptomLabels.join(', ')}`,
      '',
      'Questions to Ask My Gynecologist or Registered Dietitian:',
      ...profile.doctorQuestions.map((q, idx) => `${idx + 1}. ${q}`),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(notesText);
      setCopiedNotes(true);
      window.setTimeout(() => setCopiedNotes(false), 2500);
    } catch {
      setCopiedNotes(false);
    }
  };

  return (
    <div id="routine-results" className="space-y-8">
      {/* 1. Wellness Focus Summary Card */}
      <section
        aria-labelledby="focus-summary-heading"
        className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span className="text-[#3F6212]">Educational Focus Profile</span>
              <span aria-hidden="true">·</span>
              <span>{goalLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{dietLabel}</span>
            </div>

            <h2
              id="focus-summary-heading"
              className="font-serif text-2xl sm:text-3xl font-medium text-[#1E293B]"
            >
              {profile.title}
            </h2>

            <p className="text-base font-medium leading-relaxed text-[#3F6212]">
              Daily priority: {profile.dailyPriority}
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              {profile.overview}
            </p>

            <div className="rounded-xl border border-stone-200 bg-[#F3F1EA]/70 p-4 text-sm leading-relaxed text-[#1E293B]">
              {profile.goalTailoredNote}
            </div>
          </div>

          {/* 50-25-25 Plate Visual + Action Buttons */}
          <div className="flex w-full shrink-0 flex-col gap-4 rounded-xl border border-stone-200 bg-[#FAF9F5] p-5 lg:w-80">
            <div className="flex items-center gap-4">
              <svg
                viewBox="0 0 120 120"
                className="h-24 w-24 shrink-0"
                role="img"
                aria-label="50 percent non-starchy vegetables, 25 percent protein, 25 percent complex carbs plate diagram"
              >
                <circle cx="60" cy="60" r="56" fill="#FFFFFF" stroke="#D6D3C9" strokeWidth="2" />
                {/* Left 50%: Non-starchy veggies */}
                <path
                  d="M 60 8 A 52 52 0 0 0 60 112 Z"
                  fill="#3F6212"
                  fillOpacity="0.16"
                  stroke="#3F6212"
                  strokeWidth="1.5"
                />
                {/* Top-right 25%: Protein */}
                <path
                  d="M 60 8 A 52 52 0 0 1 112 60 L 60 60 Z"
                  fill="#C2410C"
                  fillOpacity="0.16"
                  stroke="#C2410C"
                  strokeWidth="1.5"
                />
                {/* Bottom-right 25%: Complex Carbs */}
                <path
                  d="M 60 60 L 112 60 A 52 52 0 0 1 60 112 Z"
                  fill="#1E293B"
                  fillOpacity="0.1"
                  stroke="#64748B"
                  strokeWidth="1.5"
                />
                <text x="34" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3F6212">
                  50%
                </text>
                <text x="84" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#C2410C">
                  25%
                </text>
                <text x="84" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">
                  25%
                </text>
              </svg>
              <div className="space-y-1.5 text-xs text-slate-700">
                <p className="font-semibold text-[#1E293B]">Everyday Plate Guide</p>
                <p>50% Sabzi &amp; Salad</p>
                <p>25% Dal, Paneer, Eggs or Fish</p>
                <p>25% Roti, Rice or Millets</p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-stone-200 pt-4">
              <button
                type="button"
                onClick={handleDownloadCard}
                disabled={exportStatus === 'saving'}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#3F6212] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#4D7C0F] cursor-pointer disabled:opacity-60"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {exportStatus === 'saving'
                    ? 'Creating PNG...'
                    : exportStatus === 'saved'
                      ? 'Saved Routine Card!'
                      : exportStatus === 'error'
                        ? 'Try Download Again'
                        : 'Download Pocket Card (PNG)'}
                </span>
              </button>

              <button
                type="button"
                onClick={onReset}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-[#F3F1EA] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Reset Check-In</span>
              </button>
            </div>
          </div>
        </div>

        {/* Nutrition Pillars */}
        <div className="mt-6 border-t border-stone-200/80 pt-6">
          <h3 className="font-serif text-lg font-medium text-[#1E293B]">
            Key Nutrition Pillars for Your Routine
          </h3>
          <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {profile.pillars.map((pillar) => (
              <li
                key={pillar}
                className="flex items-start gap-2.5 rounded-xl border border-stone-200/80 bg-[#FAF9F5]/60 p-3.5 text-sm leading-relaxed text-slate-700"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3F6212]" aria-hidden="true" />
                <span>{pillar}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. 7-Day Rotating Meal Plan */}
      <section
        aria-labelledby="meal-plan-heading"
        className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-8"
      >
        <div className="flex flex-col gap-4 border-b border-stone-200/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-widest text-[#C2410C]">
              7-Day Rotating Kitchen Plan
            </p>
            <h2 id="meal-plan-heading" className="mt-1 font-serif text-2xl font-medium text-[#1E293B]">
              {dietLabel} Weekly Meals
            </h2>
          </div>

          {/* Kitchen quick toggle */}
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Switch kitchen preference">
            {DIET_OPTIONS.map((opt) => {
              const active = input.diet === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSwitchDiet(opt.id)}
                  className={`min-h-[36px] rounded-lg border px-2.5 sm:px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#3F6212] bg-[#3F6212] text-white'
                      : 'border-stone-200 bg-[#FAF9F5] text-slate-700 hover:bg-[#F3F1EA]'
                  }`}
                >
                  {opt.label.replace('Indian ', '')}
                </button>
              );
            })}
          </div>
        </div>

        {/* Day 1 to Day 7 Tabs */}
        <div
          role="tablist"
          aria-label="Select day of meal plan"
          className="mt-5 grid grid-cols-4 gap-1.5 sm:gap-2 sm:flex sm:flex-wrap"
        >
          {dayPlans.map((day) => {
            const active = day.day === currentDayPlan.day;
            return (
              <button
                key={day.day}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectDay(day.day)}
                className={`min-h-[42px] rounded-lg border px-2 sm:px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  active
                    ? 'border-[#1E293B] bg-[#1E293B] text-white'
                    : 'border-stone-200 bg-[#FAF9F5] text-slate-700 hover:bg-[#F3F1EA]'
                }`}
              >
                {day.label}
              </button>
            );
          })}
        </div>

        {/* Meals Grid for Selected Day */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {currentDayPlan.meals.map((item) => (
            <article
              key={item.slot}
              className="flex flex-col justify-between rounded-xl border border-stone-200/90 bg-[#FAF9F5]/65 p-4"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
                  {item.slot}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#1E293B]">
                  {item.meal}
                </p>
              </div>
              <p className="mt-3 border-t border-stone-200/70 pt-2.5 text-xs leading-relaxed text-slate-600">
                {item.tip}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Smart Indian & Everyday Food Swaps */}
      <section
        aria-labelledby="swaps-heading"
        className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-8"
      >
        <p className="text-xs font-medium uppercase tracking-widest text-[#3F6212]">
          Zero-Deprivation Kitchen Upgrades
        </p>
        <h2 id="swaps-heading" className="mt-1 font-serif text-2xl font-medium text-[#1E293B]">
          Smart Everyday Food Swaps
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {profile.swaps.map((swap) => (
            <div
              key={swap.from}
              className="rounded-xl border border-stone-200 bg-[#FAF9F5]/70 p-4 sm:p-5"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-3">
                <div className="flex-1">
                  <p className="text-xs font-medium text-slate-500">Instead of</p>
                  <p className="mt-0.5 text-sm text-slate-700">{swap.from}</p>
                </div>
                <ArrowRight
                  className="hidden sm:block mt-4 h-4 w-4 shrink-0 text-[#3F6212]"
                  aria-hidden="true"
                />
                <div className="flex-1">
                  <p className="text-xs font-semibold text-[#3F6212]">Try this upgrade</p>
                  <p className="mt-0.5 text-sm font-medium text-[#1E293B]">{swap.to}</p>
                </div>
              </div>
              <p className="mt-3 border-t border-stone-200/70 pt-2.5 text-xs leading-relaxed text-slate-600">
                {swap.why}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Daily Lifestyle, Gentle Movement & Optional Seed Cycling */}
      <section
        aria-labelledby="habits-heading"
        className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-8"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#3F6212]">
              Daily Rhythm &amp; Movement
            </p>
            <h2 id="habits-heading" className="mt-1 font-serif text-2xl font-medium text-[#1E293B]">
              Morning, Afternoon &amp; Night Routine
            </h2>
          </div>
          <p className="text-xs text-slate-500">Context: {activityLabel}</p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {profile.habits.map((h) => (
            <div
              key={h.period}
              className="rounded-xl border border-stone-200 bg-[#FAF9F5]/65 p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
                {h.period}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#1E293B]">{h.habit}</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{h.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-stone-200 bg-[#F3F1EA]/70 p-4">
          <Footprints className="mt-0.5 h-5 w-5 shrink-0 text-[#3F6212]" aria-hidden="true" />
          <div className="text-sm leading-relaxed text-[#1E293B]">
            <span className="font-semibold">10-Minute Post-Meal Walk Cue &amp; Movement: </span>
            {profile.movementCue}
          </div>
        </div>

        {/* Optional Expandable Seed Cycling Guide */}
        <div className="mt-5 rounded-xl border border-stone-200 bg-[#FAF9F5]">
          <button
            type="button"
            aria-expanded={seedOpen}
            onClick={() => setSeedOpen((prev) => !prev)}
            className="flex min-h-[48px] w-full items-center justify-between gap-4 px-4 py-3.5 text-left cursor-pointer"
          >
            <div>
              <p className="text-sm font-semibold text-[#1E293B]">
                {SEED_CYCLING_GUIDE.title}
              </p>
              <p className="text-xs text-slate-600">{SEED_CYCLING_GUIDE.subtitle}</p>
            </div>
            {seedOpen ? (
              <ChevronUp className="h-5 w-5 shrink-0 text-slate-600" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-5 w-5 shrink-0 text-slate-600" aria-hidden="true" />
            )}
          </button>

          {seedOpen && (
            <div className="space-y-4 border-t border-stone-200 px-4 py-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {SEED_CYCLING_GUIDE.phases.map((p) => (
                  <div
                    key={p.phase}
                    className="rounded-lg border border-stone-200 bg-white p-4"
                  >
                    <p className="text-xs font-medium text-[#3F6212]">{p.phase}</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#1E293B]">{p.label}</p>
                    <p className="mt-2 text-sm font-medium text-[#C2410C]">{p.seeds}</p>
                    <p className="mt-1.5 text-xs text-slate-600">
                      <span className="font-medium text-slate-700">Key nutrients: </span>
                      {p.nutrients}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-600">
                      <span className="font-medium text-slate-700">Kitchen tip: </span>
                      {p.howToEat}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                {SEED_CYCLING_GUIDE.irregularNote}
              </p>
              <p className="text-xs leading-relaxed text-slate-500">
                {SEED_CYCLING_GUIDE.disclaimer}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 5. Doctor Visit Prep Notes */}
      <section
        aria-labelledby="doctor-notes-heading"
        className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-8"
      >
        <div className="flex flex-col gap-3 border-b border-stone-200/80 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Stethoscope className="mt-1 h-5 w-5 shrink-0 text-[#3F6212]" aria-hidden="true" />
            <div>
              <h2 id="doctor-notes-heading" className="font-serif text-2xl font-medium text-[#1E293B]">
                Doctor &amp; Dietitian Visit Prep Notes
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Bring these organized notes to your next gynecologist or registered dietitian consultation.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyDoctorNotes}
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-stone-300 bg-[#FAF9F5] px-4 py-2 text-xs font-medium text-[#1E293B] transition-colors hover:bg-[#F3F1EA] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedNotes ? (
              <Check className="h-3.5 w-3.5 text-[#3F6212]" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
            )}
            <span>{copiedNotes ? 'Copied Notes' : 'Copy Prep Notes'}</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-stone-200 bg-[#FAF9F5]/70 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Your Selected Context
            </p>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Goal Focus</dt>
                <dd className="font-medium text-[#1E293B]">{goalLabel}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Kitchen &amp; Activity</dt>
                <dd className="font-medium text-[#1E293B]">
                  {dietLabel} · {activityLabel}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Noted Focus Areas</dt>
                <dd className="mt-1 space-y-1 text-xs text-slate-700">
                  {selectedSymptomLabels.map((lbl) => (
                    <div key={lbl}>· {lbl}</div>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3F6212]">
              4 Practical Questions to Ask Your Clinician
            </p>
            <ol className="mt-3 space-y-2.5">
              {profile.doctorQuestions.map((question, idx) => (
                <li
                  key={question}
                  className="flex items-start gap-3 rounded-xl border border-stone-200/80 bg-[#FAF9F5]/50 p-3.5 text-sm leading-relaxed text-[#1E293B]"
                >
                  <span className="font-serif text-sm font-semibold text-[#C2410C] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{question}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
