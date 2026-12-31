import { Check, Lock, RotateCcw } from 'lucide-react';
import {
  ACTIVITY_OPTIONS,
  DIET_OPTIONS,
  GOAL_OPTIONS,
  SYMPTOM_OPTIONS,
} from '../utils/classifier';
import { CheckInInput, SymptomId } from '../types/wellness';

interface CheckInFormProps {
  value: CheckInInput;
  hasGenerated: boolean;
  onChange: (next: CheckInInput) => void;
  onSubmit: () => void;
  onReset: () => void;
}

export function CheckInForm({
  value,
  hasGenerated,
  onChange,
  onSubmit,
  onReset,
}: CheckInFormProps) {
  const toggleSymptom = (id: SymptomId) => {
    const exists = value.symptoms.includes(id);
    const nextSymptoms = exists
      ? value.symptoms.filter((s) => s !== id)
      : [...value.symptoms, id];
    onChange({ ...value, symptoms: nextSymptoms });
  };

  return (
    <section
      id="check-in"
      aria-labelledby="checkin-heading"
      className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-8"
    >
      <div className="mb-6 flex flex-col gap-3 border-b border-stone-200/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-widest text-[#3F6212]">
            60-Second Guided Check-In
          </p>
          <h2 id="checkin-heading" className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-[#1E293B]">
            Build Your 7-Day Wellness Routine
          </h2>
        </div>

        <div className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:items-center">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3F6212] sm:mt-0" aria-hidden="true" />
          <span>100% Private — No Login, No Phone Number. Runs locally in your browser.</span>
        </div>
      </div>

      <div className="space-y-8">
        {/* Step 1: Multi-select Symptoms */}
        <fieldset className="min-w-0">
          <legend className="text-sm font-semibold text-[#1E293B]">
            1. Primary Symptoms &amp; Wellness Focus{' '}
            <span className="font-normal text-slate-500">(Select all that apply)</span>
          </legend>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {SYMPTOM_OPTIONS.map((item) => {
              const selected = value.symptoms.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleSymptom(item.id)}
                  className={`flex min-h-[52px] w-full items-start justify-start gap-3 rounded-xl border p-3.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6212] ${
                    selected
                      ? 'border-[#3F6212] bg-[#3F6212]/6 text-[#1E293B]'
                      : 'border-stone-200 bg-[#FAF9F5]/60 text-slate-700 hover:border-stone-300 hover:bg-[#F3F1EA]'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      selected
                        ? 'border-[#3F6212] bg-[#3F6212] text-white'
                        : 'border-stone-300 bg-white'
                    }`}
                    aria-hidden="true"
                  >
                    {selected && <Check className="h-3 w-3" />}
                  </span>
                  <span className="flex flex-col items-start gap-1">
                    <span className="block text-sm font-medium leading-snug">{item.label}</span>
                    <span className="block text-xs leading-relaxed text-slate-500">{item.hint}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Step 2: Body & Goal Type */}
        <fieldset className="min-w-0">
          <legend className="text-sm font-semibold text-[#1E293B]">
            2. Body &amp; Goal Type{' '}
            <span className="font-normal text-slate-500">(Choose one)</span>
          </legend>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {GOAL_OPTIONS.map((item) => {
              const selected = value.goal === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onChange({ ...value, goal: item.id })}
                  className={`flex min-h-[52px] w-full flex-col justify-start items-start gap-1.5 rounded-xl border p-3.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6212] ${
                    selected
                      ? 'border-[#3F6212] bg-[#3F6212]/6 text-[#1E293B]'
                      : 'border-stone-200 bg-[#FAF9F5]/60 text-slate-700 hover:border-stone-300 hover:bg-[#F3F1EA]'
                  }`}
                >
                  <span className="text-sm font-medium leading-snug">{item.label}</span>
                  <span className="text-xs leading-relaxed text-slate-500">{item.hint}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Step 3 & Step 4: Kitchen Preference & Activity Level */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <fieldset className="min-w-0">
            <legend className="text-sm font-semibold text-[#1E293B]">
              3. Kitchen &amp; Diet Preference
            </legend>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {DIET_OPTIONS.map((item) => {
                const selected = value.diet === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onChange({ ...value, diet: item.id })}
                    className={`flex min-h-[48px] w-full flex-col justify-start items-start gap-1.5 rounded-xl border p-3.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6212] ${
                      selected
                        ? 'border-[#3F6212] bg-[#3F6212]/6 text-[#1E293B]'
                        : 'border-stone-200 bg-[#FAF9F5]/60 text-slate-700 hover:border-stone-300 hover:bg-[#F3F1EA]'
                    }`}
                  >
                    <span className="text-sm font-medium leading-snug">{item.label}</span>
                    <span className="text-xs leading-relaxed text-slate-500">{item.hint}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className="text-sm font-semibold text-[#1E293B]">
              4. Daily Activity &amp; Routine Context
            </legend>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {ACTIVITY_OPTIONS.map((item) => {
                const selected = value.activity === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onChange({ ...value, activity: item.id })}
                    className={`flex min-h-[48px] w-full flex-col justify-start items-start gap-1.5 rounded-xl border p-3.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6212] ${
                      selected
                        ? 'border-[#3F6212] bg-[#3F6212]/6 text-[#1E293B]'
                        : 'border-stone-200 bg-[#FAF9F5]/60 text-slate-700 hover:border-stone-300 hover:bg-[#F3F1EA]'
                    }`}
                  >
                    <span className="text-sm font-medium leading-snug">{item.label}</span>
                    <span className="text-xs leading-relaxed text-slate-500">{item.hint}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 border-t border-stone-200/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            Instant browser-only routine blueprint · Automatically saved on this device
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {hasGenerated && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-[#F3F1EA] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset
              </button>
            )}
            <button
              type="button"
              onClick={onSubmit}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#3F6212] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4D7C0F] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6212]"
            >
              {hasGenerated ? 'Update My 7-Day Routine' : 'View My 7-Day Routine'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
