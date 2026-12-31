import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SeoGuide } from '../data/seoRoutes';
import { CheckInInput } from '../types/wellness';
import { AdSlot } from './AdSlot';
import { FaqSection } from './FaqSection';
import { SeoHead } from './SeoHead';

interface GuidePageProps {
  guide: SeoGuide;
  onNavigate: (path: string) => void;
  onApplyPresetAndPlan: (preset?: Partial<CheckInInput>) => void;
}

export function GuidePage({
  guide,
  onNavigate,
  onApplyPresetAndPlan,
}: GuidePageProps) {
  return (
    <>
      <SeoHead
        title={guide.metaTitle}
        description={guide.metaDescription}
        canonicalPath={guide.slug}
        faqs={guide.faqs}
      />

      <article className="space-y-8">
        {/* Back link */}
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#3F6212] hover:underline underline-offset-4"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to 60-Second Wellness Planner</span>
          </a>
        </div>

        {/* Main Editorial Guide Card */}
        <header className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="text-[#3F6212]">{guide.category}</span>
            <span aria-hidden="true">·</span>
            <span>{guide.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>Educational Guide</span>
          </div>

          <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-medium leading-tight text-[#1E293B]">
            {guide.h1}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            {guide.overview}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onApplyPresetAndPlan(guide.presetCheckIn)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#3F6212] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4D7C0F] cursor-pointer"
            >
              <span>Build My Custom 7-Day Routine</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-xs text-slate-500">
              100% private · Runs locally in your browser
            </span>
          </div>
        </header>

        {/* Practical Food & Routine List */}
        <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-8">
          <h2 className="font-serif text-2xl font-medium text-[#1E293B]">
            {guide.practicalListTitle}
          </h2>
          <ul className="mt-4 space-y-3">
            {guide.practicalList.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-stone-200/80 bg-[#FAF9F5]/65 p-4 text-sm leading-relaxed text-slate-700"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3F6212]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Smart Swaps */}
        <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-widest text-[#C2410C]">
            Practical Kitchen Upgrades
          </p>
          <h2 className="mt-1 font-serif text-2xl font-medium text-[#1E293B]">
            Smart Swaps to Try This Week
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {guide.swaps.map((swap) => (
              <div
                key={swap.from}
                className="rounded-xl border border-stone-200 bg-[#FAF9F5]/70 p-4"
              >
                <p className="text-xs font-medium text-slate-500">Instead of</p>
                <p className="mt-0.5 text-sm text-slate-700">{swap.from}</p>
                <p className="mt-2.5 text-xs font-semibold text-[#3F6212]">Try this upgrade</p>
                <p className="mt-0.5 text-sm font-medium text-[#1E293B]">{swap.to}</p>
                <p className="mt-2.5 border-t border-stone-200/70 pt-2 text-xs leading-relaxed text-slate-600">
                  {swap.why}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Educational Medical Disclaimer + CTA */}
        <div className="rounded-2xl border border-stone-200 bg-[#F3F1EA] p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Educational Wellness Disclaimer
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            This guide is for educational lifestyle and meal planning only—not medical advice, diagnosis, or treatment for PCOS or PCOD. Always consult a qualified gynecologist or registered dietitian for personalized medical guidance.
          </p>
          <div className="mt-4">
            <button
              type="button"
              onClick={() => onApplyPresetAndPlan(guide.presetCheckIn)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1E293B] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700 cursor-pointer"
            >
              <span>Open Interactive 7-Day Planner</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <AdSlot slotId="guide-above-faq" />

        <FaqSection title="Quick Answers" faqs={guide.faqs} />
      </article>
    </>
  );
}
