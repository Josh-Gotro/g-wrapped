import { useTheme } from '../../theme/ThemeContext';
import type { ArtistStats } from '../../stats/types';

type TopArtistsCardProps = {
  artists: ArtistStats[];
  title?: string;
};

export function TopArtistsCard({ artists, title = 'Top Artists' }: TopArtistsCardProps) {
  const { theme } = useTheme();

  if (artists.length === 0) return null;

  return (
    <div className={`p-6 rounded-2xl ${theme.cardBackground} ${theme.cardBorder}`}>
      <h3 className={`text-lg font-semibold mb-4 ${theme.textPrimary}`}>
        {title}
      </h3>

      <div className="space-y-3">
        {artists.slice(0, 5).map((artist, index) => (
          <div key={artist.artistName} className="flex items-center gap-3">
            <span className={`text-2xl font-bold w-8 ${theme.accent}`}>
              {index + 1}
            </span>
            <div className="flex-1 min-w-0">
              <p className={`font-medium truncate ${theme.textPrimary}`}>
                {artist.artistName}
              </p>
              <p className={`text-sm ${theme.textSecondary}`}>
                {artist.percentage.toFixed(1)}% of your plays
              </p>
            </div>
            <div className="text-right">
              <span className={`font-semibold ${theme.accentSecondary}`}>
                {artist.playCount}
              </span>
              <span className={`text-sm ml-1 ${theme.textSecondary}`}>
                plays
              </span>
            </div>
          </div>
        ))}
      </div>

      {artists.length > 5 && (
        <details className="mt-4">
          <summary className={`text-sm cursor-pointer ${theme.accent} hover:underline`}>
            Show more ({artists.length - 5} more artists)
          </summary>
          <div className="space-y-3 mt-3">
            {artists.slice(5).map((artist, index) => (
              <div key={artist.artistName} className="flex items-center gap-3">
                <span className={`text-2xl font-bold w-8 ${theme.textSecondary}`}>
                  {index + 6}
                </span>
                <div className="flex-1 min-w-0">
                  <p className={`font-medium truncate ${theme.textPrimary}`}>
                    {artist.artistName}
                  </p>
                  <p className={`text-sm ${theme.textSecondary}`}>
                    {artist.percentage.toFixed(1)}% of your plays
                  </p>
                </div>
                <div className="text-right">
                  <span className={`font-semibold ${theme.accentSecondary}`}>
                    {artist.playCount}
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
