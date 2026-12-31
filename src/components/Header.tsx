interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string, scrollTargetId?: string) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/85 bg-[#FAF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="font-serif text-xl font-semibold tracking-tight text-[#1E293B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3F6212]"
        >
          CyclePlate
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-0.5 rounded-xl border border-stone-200/90 bg-[#F3F1EA]/85 p-1 shadow-[inset_0_1px_1px_rgba(30,41,59,0.03)] sm:gap-1"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className={`inline-flex min-h-[36px] items-center rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 sm:px-4 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6212] ${
              currentPath === '/'
                ? 'bg-white text-[#3F6212] shadow-xs ring-1 ring-stone-200/80'
                : 'text-slate-600 hover:bg-white/60 hover:text-[#1E293B]'
            }`}
          >
            Planner
          </a>

          <a
            href="#directory-heading"
            onClick={(e) => {
              e.preventDefault();
              onNavigate(currentPath, 'directory-heading');
            }}
            className={`inline-flex min-h-[36px] items-center rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 sm:px-4 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6212] ${
              currentPath !== '/' &&
              currentPath !== '/about' &&
              currentPath !== '/privacy-policy' &&
              currentPath !== '/terms' &&
              currentPath !== '/contact'
                ? 'bg-white text-[#3F6212] shadow-xs ring-1 ring-stone-200/80'
                : 'text-slate-600 hover:bg-white/60 hover:text-[#1E293B]'
            }`}
          >
            Guides
          </a>

          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/about');
            }}
            className={`inline-flex min-h-[36px] items-center rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 sm:px-4 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6212] ${
              currentPath === '/about'
                ? 'bg-white text-[#3F6212] shadow-xs ring-1 ring-stone-200/80'
                : 'text-slate-600 hover:bg-white/60 hover:text-[#1E293B]'
            }`}
          >
            About
          </a>
        </nav>
      </div>
    </header>
  );
}

