import { CARD_THEMES, type CardThemeId } from '../utils/portfolio';

interface CardThemeSelectorProps {
  activeTheme: CardThemeId;
  onSelectTheme: (themeId: CardThemeId) => void;
  compact?: boolean;
}

export function CardThemeSelector({
  activeTheme,
  onSelectTheme,
  compact = false,
}: CardThemeSelectorProps) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${compact ? '' : 'justify-start'}`}
      role="radiogroup"
      aria-label="Select portfolio card theme"
    >
      {CARD_THEMES.map((theme) => {
        const isSelected = activeTheme === theme.id;
        return (
          <button
            key={theme.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onSelectTheme(theme.id)}
            className={`inline-flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] ${
              isSelected
                ? 'border-[var(--theme-accent)] bg-[var(--theme-card)] shadow-xs'
                : 'border-[var(--theme-border)] bg-[var(--theme-card-muted)]/60 hover:border-[var(--theme-border-strong)]'
            }`}
          >
            {/* Mini dual-layer swatch representing canvas + card + accent */}
            <span
              className="w-5 h-5 rounded-md border border-black/15 flex items-center justify-center shrink-0 relative overflow-hidden"
              style={{ backgroundColor: theme.swatchCanvas }}
              aria-hidden="true"
            >
              <span
                className="w-3 h-3 rounded-[3px] border border-black/10 flex items-end justify-end p-[1.5px]"
                style={{ backgroundColor: theme.swatchCard }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-[1px]"
                  style={{ backgroundColor: theme.swatchAccent }}
                />
              </span>
            </span>

            <span className="text-xs font-medium text-[var(--theme-ink)]">
              {theme.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
