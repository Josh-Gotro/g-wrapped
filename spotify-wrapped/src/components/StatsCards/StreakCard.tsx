import { useTheme } from '../../theme/ThemeContext';
import type { WrappedStats } from '../../stats/types';

type StreakCardProps = {
  stats: WrappedStats;
};

export function StreakCard({ stats }: StreakCardProps) {
  const { theme } = useTheme();

  if (!stats.longestStreak || stats.longestStreak.days <= 1) return null;

  const formatDate = (date: Date) =>
    date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <div className={`p-6 rounded-2xl ${theme.cardBackground} ${theme.cardBorder}`}>
      <h3 className={`text-lg font-semibold mb-4 ${theme.textPrimary}`}>
        Listening Streak
      </h3>

      <div className="text-center">
        <div className={`text-5xl font-bold ${theme.accent}`}>
          {stats.longestStreak.days}
        </div>
        <p className={`text-lg mt-1 ${theme.textSecondary}`}>
          consecutive days
        </p>
        <p className={`text-sm mt-4 ${theme.textSecondary}`}>
          {formatDate(stats.longestStreak.startDate)} - {formatDate(stats.longestStreak.endDate)}
        </p>
      </div>

      {stats.trackLoyalty && (
        <div className="mt-6 pt-4 border-t border-current/10">
          <p className={`text-sm ${theme.textSecondary}`}>Your most loyal track</p>
          <p className={`font-medium mt-1 ${theme.textPrimary}`}>
            {stats.trackLoyalty.trackName}
          </p>
          <p className={`text-sm ${theme.textSecondary}`}>
            by {stats.trackLoyalty.artistName}
          </p>
          <p className={`text-sm mt-2 ${theme.accentSecondary}`}>
            {stats.trackLoyalty.percentage.toFixed(1)}% of all plays
          </p>
        </div>
      )}
    </div>
  );
}
