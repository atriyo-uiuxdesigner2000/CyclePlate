import { Info } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { CheckInForm } from './components/CheckInForm';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GuidePage } from './components/GuidePage';
import { Header } from './components/Header';
import { InternalLinkingMatrix } from './components/InternalLinkingMatrix';
import { LegalPage, LegalRoute } from './components/LegalPage';
import { ResultsDashboard } from './components/ResultsDashboard';
import { SeoHead } from './components/SeoHead';
import { HOME_FAQS } from './data/educationalContent';
import { findGuideBySlug } from './data/seoRoutes';
import { CheckInInput, DietPreference } from './types/wellness';
import { classifyWellnessFocus } from './utils/classifier';

const STORAGE_KEY = 'cycleplate_wellness_state_v1';

const DEFAULT_INPUT: CheckInInput = {
  symptoms: ['irregular_cycles'],
  goal: 'energy_cycle',
  diet: 'indian_veg',
  activity: 'lightly_active',
};

interface StoredState {
  input: CheckInInput;
  hasGenerated: boolean;
  selectedDay: number;
}

function loadInitialState(): StoredState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { input: DEFAULT_INPUT, hasGenerated: false, selectedDay: 1 };
    }
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    if (parsed && parsed.input) {
      return {
        input: {
          symptoms: Array.isArray(parsed.input.symptoms)
            ? parsed.input.symptoms
            : DEFAULT_INPUT.symptoms,
          goal: parsed.input.goal ?? DEFAULT_INPUT.goal,
          diet: parsed.input.diet ?? DEFAULT_INPUT.diet,
          activity: parsed.input.activity ?? DEFAULT_INPUT.activity,
        },
        hasGenerated: Boolean(parsed.hasGenerated),
        selectedDay:
          typeof parsed.selectedDay === 'number' &&
          parsed.selectedDay >= 1 &&
          parsed.selectedDay <= 7
            ? parsed.selectedDay
            : 1,
      };
    }
  } catch {
    // Ignore corrupted storage
  }
  return { input: DEFAULT_INPUT, hasGenerated: false, selectedDay: 1 };
}

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

const LEGAL_ROUTES: LegalRoute[] = ['/about', '/privacy-policy', '/terms', '/contact'];

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [state, setState] = useState<StoredState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: string, scrollTargetId?: string) => {
    const normalized = normalizePath(path);
    if (normalized !== currentPath) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(normalized);
    }
    window.setTimeout(() => {
      if (scrollTargetId) {
        const el = document.getElementById(scrollTargetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 30);
  };

  const focusProfile = useMemo(() => classifyWellnessFocus(state.input), [state.input]);

  const handleCheckInChange = (nextInput: CheckInInput) => {
    setState((prev) => ({ ...prev, input: nextInput }));
  };

  const handleSubmitCheckIn = () => {
    setState((prev) => ({ ...prev, hasGenerated: true }));
    window.setTimeout(() => {
      const el = document.getElementById('routine-results');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  };

  const handleReset = () => {
    setState({ input: DEFAULT_INPUT, hasGenerated: false, selectedDay: 1 });
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    const el = document.getElementById('check-in');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectDay = (day: number) => {
    setState((prev) => ({ ...prev, selectedDay: day }));
  };

  const handleSwitchDiet = (diet: DietPreference) => {
    setState((prev) => ({
      ...prev,
      input: { ...prev.input, diet },
    }));
  };

  const handleApplyPresetAndPlan = (preset?: Partial<CheckInInput>) => {
    setState((prev) => ({
      ...prev,
      input: {
        ...prev.input,
        ...preset,
      },
      hasGenerated: true,
    }));
    navigate('/', 'routine-results');
  };

  const matchedGuide = findGuideBySlug(currentPath);
  const isLegalRoute = LEGAL_ROUTES.includes(currentPath as LegalRoute);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#1E293B] overflow-x-hidden">
      {/* Calm Educational Disclaimer Banner */}
      <div className="border-b border-stone-200/80 bg-[#F3F1EA]/85">
        <div className="mx-auto flex max-w-6xl items-start gap-2.5 px-4 py-2.5 text-xs leading-relaxed text-slate-700 sm:items-center sm:px-6 lg:px-8">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3F6212] sm:mt-0" aria-hidden="true" />
          <p>
            For educational wellness planning only—not medical advice or diagnosis. Always consult a qualified gynecologist or registered dietitian.
          </p>
        </div>
      </div>

      <Header
        currentPath={currentPath}
        onNavigate={(path, scrollTargetId) => navigate(path, scrollTargetId)}
      />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {matchedGuide ? (
          <GuidePage
            guide={matchedGuide}
            onNavigate={(path) => navigate(path)}
            onApplyPresetAndPlan={handleApplyPresetAndPlan}
          />
        ) : isLegalRoute ? (
          <LegalPage
            route={currentPath as LegalRoute}
            onNavigate={(path) => navigate(path)}
          />
        ) : (
          <>
            <SeoHead
              title="CyclePlate – PCOS & PCOD Wellness & Diet Routine Planner"
              description="Build a private, 7-day PCOS & PCOD wellness and Indian or global meal routine in 60 seconds. Zero login, zero phone number, saved locally in your browser."
              canonicalPath="/"
              faqs={HOME_FAQS}
              includeWebAppSchema={true}
            />

            <div className="space-y-8">
              {/* Calm Editorial Hero Lead-in */}
              <div className="max-w-3xl">
                <p className="text-xs font-medium uppercase tracking-widest text-[#3F6212]">
                  Educational Lifestyle &amp; Meal Routine Planner
                </p>
                <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight text-[#1E293B]">
                  Calm, Home-Cooked PCOS &amp; PCOD Routines Built for Real Kitchens
                </h1>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Answer four quick questions below to get an educational wellness focus profile, a rotating 7-day meal routine, smart food swaps, and doctor visit prep notes—all running privately inside your browser.
                </p>
              </div>

              {/* Above-the-Fold 60-Second Guided Check-In */}
              <CheckInForm
                value={state.input}
                hasGenerated={state.hasGenerated}
                onChange={handleCheckInChange}
                onSubmit={handleSubmitCheckIn}
                onReset={handleReset}
              />

              {/* Actionable 7-Day Blueprint Dashboard */}
              {state.hasGenerated && (
                <ResultsDashboard
                  input={state.input}
                  profile={focusProfile}
                  selectedDay={state.selectedDay}
                  onSelectDay={handleSelectDay}
                  onSwitchDiet={handleSwitchDiet}
                  onReset={handleReset}
                />
              )}

              {/* AdSense Slot ONLY below results card and above FAQ */}
              <AdSlot slotId="home-below-results-above-faq" />

              {/* Home Educational FAQs */}
              <FaqSection
                title="Frequently Asked Questions About CyclePlate"
                faqs={HOME_FAQS}
              />
            </div>
          </>
        )}
      </main>

      <InternalLinkingMatrix
        currentPath={currentPath}
        onNavigate={(path) => navigate(path)}
      />

      <Footer onNavigate={(path) => navigate(path)} />
    </div>
  );
}
