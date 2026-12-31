import { ArrowLeft, Mail } from 'lucide-react';
import { SeoHead } from './SeoHead';

export type LegalRoute = '/about' | '/privacy-policy' | '/terms' | '/contact';

interface LegalPageProps {
  route: LegalRoute;
  onNavigate: (path: string) => void;
}

export function LegalPage({ route, onNavigate }: LegalPageProps) {
  const metaMap: Record<LegalRoute, { title: string; description: string }> = {
    '/about': {
      title: 'About CyclePlate – Educational PCOS & PCOD Wellness Planner',
      description:
        'Learn how CyclePlate offers a private, Indian-kitchen-friendly educational PCOS & PCOD lifestyle and meal routine planner with zero login.',
    },
    '/privacy-policy': {
      title: 'Privacy Policy – CyclePlate',
      description:
        'CyclePlate runs locally in your browser with zero login, zero phone numbers, and localStorage-only persistence, plus standard Google AdSense disclosures.',
    },
    '/terms': {
      title: 'Terms of Use & Educational Disclaimer – CyclePlate',
      description:
        'Read CyclePlate terms of use and non-medical educational wellness planning disclaimer.',
    },
    '/contact': {
      title: 'Contact CyclePlate',
      description:
        'Reach the CyclePlate team by email for feedback, guide suggestions, or technical questions.',
    },
  };

  const currentMeta = metaMap[route];

  return (
    <>
      <SeoHead
        title={currentMeta.title}
        description={currentMeta.description}
        canonicalPath={route}
      />

      <div className="space-y-6">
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
            <span>Back to Planner</span>
          </a>
        </div>

        <article className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-10">
          {route === '/about' && (
            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-medium uppercase tracking-widest text-[#3F6212]">
                About CyclePlate
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E293B]">
                Calm, Indian-Kitchen-Friendly PCOS &amp; PCOD Routine Planning
              </h1>
              <p className="text-base leading-relaxed text-slate-600">
                CyclePlate was built to replace overwhelming, restrictive internet diet charts with practical, everyday meal routines. Whether you cook dal, roti, sabzi, idli, poha, eggs, chicken, fish, or Mediterranean bowls, our 60-second check-in organizes realistic 7-day meal ideas and gentle daily habits right inside your browser.
              </p>
              <h2 className="pt-2 font-serif text-xl font-medium text-[#1E293B]">
                What Makes CyclePlate Different
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
                <li>
                  <strong>100% Browser-Based Privacy:</strong> No account creation, no OTPs, no phone number collection, and no personal health records stored on external servers.
                </li>
                <li>
                  <strong>Respectful of Lean PCOS:</strong> We clearly distinguish Lean PCOS from weight-management goals so users who do not need weight loss are never pushed into restrictive calorie cutting.
                </li>
                <li>
                  <strong>Strictly Educational &amp; Non-Diagnostic:</strong> CyclePlate never diagnoses medical conditions or prescribes medications—it helps you build practical daily food habits and prepare thoughtful questions for your gynecologist or registered dietitian.
                </li>
              </ul>
            </div>
          )}

          {route === '/privacy-policy' && (
            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-medium uppercase tracking-widest text-[#3F6212]">
                Privacy Policy
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E293B]">
                Your Check-In Stays in Your Browser
              </h1>
              <p className="text-sm leading-relaxed text-slate-600">
                <strong>Last Updated:</strong> 2026
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                CyclePlate is designed around privacy by default. We do not require registration, login credentials, email addresses, or phone numbers to use the planner.
              </p>

              <h2 className="pt-2 font-serif text-xl font-medium text-[#1E293B]">
                1. Local Browser Storage (localStorage)
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Your selected wellness focus options, diet preferences, and active meal day are saved locally in your own web browser via <code className="rounded bg-[#F3F1EA] px-1.5 py-0.5 text-xs">localStorage</code> solely to remember your routine between visits. This data never leaves your device and can be cleared anytime using the Reset button or your browser settings.
              </p>

              <h2 className="pt-2 font-serif text-xl font-medium text-[#1E293B]">
                2. Google AdSense &amp; Third-Party Cookies
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                CyclePlate may display advertisements served by Google AdSense to keep this educational tool free. Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads based on visits to this site and/or other sites on the Internet.
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                You may opt out of personalized advertising by visiting Google&apos;s Ads Settings (<span className="underline">adssettings.google.com</span>) or visiting <span className="underline">aboutads.info</span>.
              </p>

              <h2 className="pt-2 font-serif text-xl font-medium text-[#1E293B]">
                3. Contact
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                If you have questions about this privacy policy, email us at{' '}
                <a
                  href="mailto:support@cycleplate.app"
                  className="font-medium text-[#3F6212] underline underline-offset-4"
                >
                  support@cycleplate.app
                </a>
                .
              </p>
            </div>
          )}

          {route === '/terms' && (
            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-medium uppercase tracking-widest text-[#3F6212]">
                Terms of Use
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E293B]">
                Educational Wellness Disclaimer &amp; Terms
              </h1>
              <h2 className="pt-2 font-serif text-xl font-medium text-[#1E293B]">
                1. Not Medical Advice or Diagnosis
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                All content on CyclePlate—including the 60-second check-in classifier, 7-day meal plans, food swaps, seed cycling guide, doctor visit questions, and educational articles—is provided strictly for general informational and educational lifestyle planning. CyclePlate does not diagnose, treat, cure, or prevent PCOS, PCOD, or any health condition, and nothing on this site constitutes medical, gynecological, or clinical dietetic advice.
              </p>

              <h2 className="pt-2 font-serif text-xl font-medium text-[#1E293B]">
                2. Consult Qualified Professionals
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Always consult a qualified gynecologist, physician, or registered dietitian before making significant changes to your diet, exercise routine, or healthcare plan—especially if you are pregnant, nursing, taking prescription medications, managing allergies, or experiencing persistent symptoms.
              </p>

              <h2 className="pt-2 font-serif text-xl font-medium text-[#1E293B]">
                3. Acceptable Use &amp; Limitation of Liability
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                By using CyclePlate, you agree to use the site for lawful personal planning only. Content is provided &ldquo;as is&rdquo; without warranties of any kind. CyclePlate is not liable for any outcomes resulting from dietary or lifestyle choices made using this educational tool.
              </p>
            </div>
          )}

          {route === '/contact' && (
            <div className="max-w-2xl space-y-5">
              <p className="text-xs font-medium uppercase tracking-widest text-[#3F6212]">
                Contact
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E293B]">
                Get in Touch With CyclePlate
              </h1>
              <p className="text-base leading-relaxed text-slate-600">
                Have feedback on an Indian or global meal plan, spotted a typo, or want to suggest a new educational guide? We would love to hear from you.
              </p>

              <div className="rounded-xl border border-stone-200 bg-[#FAF9F5] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Email Support
                </p>
                <a
                  href="mailto:support@cycleplate.app"
                  className="mt-2 inline-flex items-center gap-2.5 text-base font-semibold text-[#3F6212] hover:underline underline-offset-4"
                >
                  <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>support@cycleplate.app</span>
                </a>
                <p className="mt-3 text-xs leading-relaxed text-slate-500">
                  Note: We cannot provide individualized medical advice, diagnose symptoms, or review lab reports by email. Please consult a qualified gynecologist or registered dietitian for personal healthcare questions.
                </p>
              </div>
            </div>
          )}
        </article>
      </div>
    </>
  );
}
