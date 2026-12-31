interface FooterProps {
  onNavigate: (path: string) => void;
}

const FOOTER_LINKS = [
  { label: 'About CyclePlate', path: '/about' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms of Use', path: '/terms' },
  { label: 'Contact', path: '/contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-stone-200 bg-[#FAF9F5] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-serif text-lg font-semibold text-[#1E293B]"
            >
              CyclePlate
            </a>
            <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500">
              Educational PCOS &amp; PCOD lifestyle and meal routine planner. Runs privately in your browser with zero login or phone collection.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.path);
                }}
                className="py-1 text-sm text-slate-600 transition-colors hover:text-[#1E293B] hover:underline underline-offset-4 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 border-t border-stone-200/80 pt-5 text-xs leading-relaxed text-slate-500">
          For educational wellness planning only—not medical advice, diagnosis, or treatment. Always consult a qualified gynecologist or registered dietitian regarding personal symptoms, lab tests, or nutrition changes.
        </div>
      </div>
    </footer>
  );
}
