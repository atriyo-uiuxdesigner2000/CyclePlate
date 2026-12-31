import { GUIDE_CATEGORIES, SEO_GUIDES } from '../data/seoRoutes';

interface InternalLinkingMatrixProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function InternalLinkingMatrix({
  currentPath,
  onNavigate,
}: InternalLinkingMatrixProps) {
  return (
    <section
      aria-labelledby="directory-heading"
      className="border-t border-stone-200/90 bg-[#F3F1EA]/55 py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-widest text-[#3F6212]">
            Complete Library
          </p>
          <h2
            id="directory-heading"
            className="mt-1 font-serif text-2xl font-medium text-[#1E293B]"
          >
            Explore Diet Plans, Meal Ideas &amp; Lifestyle Guides
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Browse practical, non-diagnostic guides tailored for Indian and global kitchens.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {GUIDE_CATEGORIES.map((category) => {
            const guides = SEO_GUIDES.filter((g) => g.category === category);
            return (
              <div key={category}>
                <h3 className="border-b border-stone-300/80 pb-2 text-xs font-semibold uppercase tracking-wider text-[#1E293B]">
                  {category}
                </h3>
                <ul className="mt-3 space-y-2">
                  {guides.map((guide) => {
                    const active = currentPath === guide.slug;
                    return (
                      <li key={guide.slug}>
                        <a
                          href={guide.slug}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(guide.slug);
                          }}
                          className={`block py-0.5 text-sm transition-colors hover:text-[#3F6212] hover:underline underline-offset-4 ${
                            active ? 'font-semibold text-[#3F6212]' : 'text-slate-700'
                          }`}
                        >
                          {guide.title}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
