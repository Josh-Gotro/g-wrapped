import { useTheme } from '../theme/ThemeContext';

export function ThemeSelector() {
  const { theme, setTheme, themes } = useTheme();

  return (
    <div className="flex gap-2 flex-wrap">
      {themes.map((t) => {
        const isSelected = t.id === theme.id;
        return (
          <button
            key={t.id}
            onClick={() => setTheme(t)}
            className={`
              px-4 py-2 rounded-lg text-sm font-medium transition-all
              ${isSelected
                ? `${theme.accent} ring-2 ring-current bg-current/10`
                : `${theme.textSecondary} hover:${theme.textPrimary} ${theme.cardBackground} ${theme.cardBorder}`
              }
            `}
          >
            {t.name}
          </button>
        );
      })}
    </div>
  );
}
