import { ArrowUpRight } from 'lucide-react';

export type DockSection = 'hero' | 'about' | 'work' | 'experience' | 'contact';

interface FloatingDockProps {
  activeSection: DockSection;
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
}

const DOCK_ITEMS: { id: DockSection; label: string }[] = [
  { id: 'hero', label: 'H.' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function FloatingDock({
  activeSection,
  onNavigate,
  onOpenResume,
}: FloatingDockProps) {
  return (
    <div className="fixed bottom-4 sm:bottom-5 inset-x-0 z-40 flex justify-center px-3 pointer-events-none">
      <nav
        aria-label="Primary dock navigation"
        className="pointer-events-auto inline-flex items-center gap-0.5 sm:gap-1 bg-[#141413]/95 backdrop-blur-md text-white px-1.5 py-1.5 rounded-full border border-white/10 shadow-[0_14px_38px_rgba(0,0,0,0.28)] max-w-full"
      >
        {DOCK_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-[12.5px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] ${
                isActive
                  ? 'bg-white text-[#111111] font-semibold shadow-xs'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenResume}
          className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-[12.5px] font-medium text-white/75 hover:text-[#FF7A2F] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
        >
          <span>Resume</span>
          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
}
