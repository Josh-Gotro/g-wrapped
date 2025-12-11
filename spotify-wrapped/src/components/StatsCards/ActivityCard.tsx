import { useTheme } from '../../theme/ThemeContext';
import type { WrappedStats } from '../../stats/types';

type ActivityCardProps = {
  stats: WrappedStats;
};

const TIME_OF_DAY_LABELS: Record<string, string> = {
  'morning': 'Morning (5am-12pm)',
  'afternoon': 'Afternoon (12pm-5pm)',
  'evening': 'Evening (5pm-9pm)',
  'late-night': 'Late Night (9pm-5am)',
};

export function ActivityCard({ stats }: ActivityCardProps) {
  const { theme } = useTheme();

  const mostActiveDay = stats.playsByDayOfWeek.reduce((max, day) =>
    day.playCount > max.playCount ? day : max
  );

  const peakTimeOfDay = stats.playsByTimeOfDay.reduce((max, time) =>
    time.playCount > max.playCount ? time : max
  );

  const formatDate = (date: Date) =>
    date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

  return (
    <div className={`p-6 rounded-2xl ${theme.cardBackground} ${theme.cardBorder}`}>
      <h3 className={`text-lg font-semibold mb-4 ${theme.textPrimary}`}>
        Listening Activity
      </h3>

      <div className="space-y-6">
        {/* Most Active Day */}
        {stats.mostActiveDay && (
          <div>
            <p className={`text-sm ${theme.textSecondary}`}>Most Active Day</p>
            <p className={`text-xl font-bold ${theme.accent}`}>
              {formatDate(stats.mostActiveDay.date)}
            </p>
            <p className={`text-sm ${theme.textSecondary}`}>
              {stats.mostActiveDay.playCount} plays
            </p>
          </div>
        )}

        {/* Favorite Day of Week */}
        <div>
          <p className={`text-sm ${theme.textSecondary}`}>Favorite Day of Week</p>
          <p className={`text-xl font-bold ${theme.accent}`}>
            {mostActiveDay.day}
          </p>
          <p className={`text-sm ${theme.textSecondary}`}>
            {mostActiveDay.playCount} plays ({mostActiveDay.percentage.toFixed(1)}%)
          </p>
        </div>

        {/* Peak Listening Time */}
        <div>
          <p className={`text-sm ${theme.textSecondary}`}>Peak Listening Time</p>
          <p className={`text-xl font-bold ${theme.accent}`}>
            {TIME_OF_DAY_LABELS[peakTimeOfDay.period] || peakTimeOfDay.period}
          </p>
          <p className={`text-sm ${theme.textSecondary}`}>
            {peakTimeOfDay.playCount} plays ({peakTimeOfDay.percentage.toFixed(1)}%)
          </p>
        </div>

        {/* Day of Week Breakdown */}
        <div>
          <p className={`text-sm mb-2 ${theme.textSecondary}`}>Plays by Day</p>
          <div className="flex gap-1 h-20">
            {stats.playsByDayOfWeek.map((day) => {
              const maxPlays = Math.max(...stats.playsByDayOfWeek.map((d) => d.playCount));
              const height = maxPlays > 0 ? (day.playCount / maxPlays) * 100 : 0;
              return (
                <div
                  key={day.day}
                  className="flex-1 flex flex-col justify-end items-center"
                >
                  <div
                    className={`w-full rounded-t ${theme.accent.replace('text-', 'bg-')}`}
                    style={{ height: `${height}%`, minHeight: day.playCount > 0 ? '4px' : '0' }}
                  />
                  <span className={`text-xs mt-1 ${theme.textSecondary}`}>
                    {day.day.slice(0, 2)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Time of Day Breakdown */}
        <div>
          <p className={`text-sm mb-2 ${theme.textSecondary}`}>Plays by Time of Day</p>
          <div className="space-y-2">
            {stats.playsByTimeOfDay.map((time) => {
              const maxPlays = Math.max(...stats.playsByTimeOfDay.map((t) => t.playCount));
              const width = maxPlays > 0 ? (time.playCount / maxPlays) * 100 : 0;
              return (
                <div key={time.period} className="flex items-center gap-2">
                  <span className={`text-xs w-20 ${theme.textSecondary}`}>
                    {time.period.charAt(0).toUpperCase() + time.period.slice(1).replace('-', ' ')}
                  </span>
                  <div className="flex-1 h-4 bg-current/10 rounded overflow-hidden">
                    <div
                      className={`h-full rounded ${theme.accentSecondary.replace('text-', 'bg-')}`}
                      style={{ width: `${width}%` }}
                    />
                  </div>
                  <span className={`text-xs w-12 text-right ${theme.textSecondary}`}>
                    {time.playCount}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
