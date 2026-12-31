import { SeoFaq } from '../types/wellness';

interface FaqSectionProps {
  title?: string;
  faqs: SeoFaq[];
}

export function FaqSection({
  title = 'Frequently Asked Questions',
  faqs,
}: FaqSectionProps) {
  return (
    <section
      aria-labelledby="faq-heading"
      className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-8"
    >
      <p className="text-xs font-medium uppercase tracking-widest text-[#3F6212]">
        Common Questions
      </p>
      <h2 id="faq-heading" className="mt-1 font-serif text-2xl font-medium text-[#1E293B]">
        {title}
      </h2>

      <div className="mt-5 divide-y divide-stone-200">
        {faqs.map((faq) => (
          <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
            <h3 className="font-sans text-base font-semibold text-[#1E293B]">
              {faq.question}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
