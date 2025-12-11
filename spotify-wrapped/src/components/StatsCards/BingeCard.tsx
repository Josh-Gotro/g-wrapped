import { useTheme } from '../../theme/ThemeContext';
import type { WrappedStats } from '../../stats/types';

type BingeCardProps = {
  stats: WrappedStats;
};

export function BingeCard({ stats }: BingeCardProps) {
  const { theme } = useTheme();

  const bingeSessions = stats.artistBingeSessions.slice(0, 5);

  if (bingeSessions.length === 0) return null;

  const formatDate = (date: Date) =>
    date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });

  return (
    <div className={`p-6 rounded-2xl ${theme.cardBackground} ${theme.cardBorder}`}>
      <h3 className={`text-lg font-semibold mb-2 ${theme.textPrimary}`}>
        Artist Binge Sessions
      </h3>
      <p className={`text-sm mb-4 ${theme.textSecondary}`}>
        Days when you were obsessed with one artist
      </p>

      <div className="space-y-4">
        {bingeSessions.map((session, index) => (
          <div
            key={`${session.date.toISOString()}-${session.artistName}`}
            className="flex items-start gap-3"
          >
            <span className={`text-xl font-bold w-6 ${theme.accent}`}>
              {index + 1}
            </span>
            <div className="flex-1">
              <p className={`font-medium ${theme.textPrimary}`}>
                {session.artistName}
              </p>
              <p className={`text-sm ${theme.textSecondary}`}>
                {formatDate(session.date)}
              </p>
            </div>
            <div className="text-right">
              <span className={`font-semibold ${theme.accentSecondary}`}>
                {session.percentage.toFixed(0)}%
              </span>
              <p className={`text-xs ${theme.textSecondary}`}>
                {session.playCount} plays
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
