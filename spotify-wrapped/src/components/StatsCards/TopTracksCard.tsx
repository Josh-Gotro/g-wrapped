import { useTheme } from '../../theme/ThemeContext';
import type { TrackStats } from '../../stats/types';

type TopTracksCardProps = {
  tracks: TrackStats[];
  title?: string;
};

export function TopTracksCard({ tracks, title = 'Top Tracks' }: TopTracksCardProps) {
  const { theme } = useTheme();

  if (tracks.length === 0) return null;

  return (
    <div className={`p-6 rounded-2xl ${theme.cardBackground} ${theme.cardBorder}`}>
      <h3 className={`text-lg font-semibold mb-4 ${theme.textPrimary}`}>
        {title}
      </h3>

      <div className="space-y-3">
        {tracks.slice(0, 5).map((track, index) => (
          <div key={track.trackId} className="flex items-start gap-3">
            <span className={`text-2xl font-bold w-8 ${theme.accent}`}>
              {index + 1}
            </span>
            <div className="flex-1 min-w-0">
              <a
                href={track.trackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`font-medium truncate block hover:underline ${theme.textPrimary}`}
              >
                {track.trackName}
              </a>
              <p className={`text-sm truncate ${theme.textSecondary}`}>
                {track.artistName}
              </p>
            </div>
            <div className="text-right">
              <span className={`font-semibold ${theme.accentSecondary}`}>
                {track.playCount}
              </span>
              <span className={`text-sm ml-1 ${theme.textSecondary}`}>
                plays
              </span>
            </div>
          </div>
        ))}
      </div>

      {tracks.length > 5 && (
        <details className="mt-4">
          <summary className={`text-sm cursor-pointer ${theme.accent} hover:underline`}>
            Show more ({tracks.length - 5} more tracks)
          </summary>
          <div className="space-y-3 mt-3">
            {tracks.slice(5).map((track, index) => (
              <div key={track.trackId} className="flex items-start gap-3">
                <span className={`text-2xl font-bold w-8 ${theme.textSecondary}`}>
                  {index + 6}
                </span>
                <div className="flex-1 min-w-0">
                  <a
                    href={track.trackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-medium truncate block hover:underline ${theme.textPrimary}`}
                  >
                    {track.trackName}
                  </a>
                  <p className={`text-sm truncate ${theme.textSecondary}`}>
                    {track.artistName}
                  </p>
                </div>
                <div className="text-right">
                  <span className={`font-semibold ${theme.accentSecondary}`}>
                    {track.playCount}
                  </span>
                  <span className={`text-sm ml-1 ${theme.textSecondary}`}>
                    plays
                  </span>
                </div>
              </div>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
