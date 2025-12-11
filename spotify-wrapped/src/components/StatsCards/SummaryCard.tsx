import { useTheme } from '../../theme/ThemeContext';
import type { WrappedStats } from '../../stats/types';

type SummaryCardProps = {
  stats: WrappedStats;
};

export function SummaryCard({ stats }: SummaryCardProps) {
  const { theme } = useTheme();

  const statItems = [
    { label: 'Total Plays', value: stats.totalPlays.toLocaleString() },
    { label: 'Unique Tracks', value: stats.uniqueTracks.toLocaleString() },
    { label: 'Unique Artists', value: stats.uniqueArtists.toLocaleString() },
  ];

  return (
    <div className={`p-6 rounded-2xl ${theme.cardBackground} ${theme.cardBorder}`}>
      <h3 className={`text-lg font-semibold mb-1 ${theme.textPrimary}`}>
        Your Listening Summary
      </h3>
      <p className={`text-sm mb-6 ${theme.textSecondary}`}>
        {stats.dateRange.label}
      </p>

      <div className="grid grid-cols-3 gap-4">
        {statItems.map((item) => (
          <div key={item.label} className="text-center">
            <div className={`text-3xl font-bold ${theme.accent}`}>
              {item.value}
            </div>
            <div className={`text-sm mt-1 ${theme.textSecondary}`}>
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
