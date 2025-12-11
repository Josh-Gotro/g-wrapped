import { useState, useMemo } from 'react';
import { ThemeProvider, useTheme } from './theme/ThemeContext';
import { FileUpload } from './components/FileUpload';
import { RangeSelector } from './components/RangeSelector';
import { ThemeSelector } from './components/ThemeSelector';
import {
  SummaryCard,
  TopTracksCard,
  TopArtistsCard,
  ActivityCard,
  StreakCard,
  BingeCard,
} from './components/StatsCards';
import type { PlayEvent, DateRange, WrappedStats } from './stats/types';
import { parseFile } from './stats/parseCsv';
import { getPresetRanges, getAllTimeRange } from './stats/timeRanges';
import { computeStats } from './stats/aggregateStats';

function AppContent() {
  const { theme } = useTheme();
  const [plays, setPlays] = useState<PlayEvent[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRange, setSelectedRange] = useState<DateRange | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Compute available ranges from loaded data
  const ranges = useMemo(() => {
    if (plays.length === 0) return [];
    return getPresetRanges(plays);
  }, [plays]);

  // Compute stats for selected range
  const stats: WrappedStats | null = useMemo(() => {
    if (plays.length === 0 || !selectedRange) return null;
    return computeStats(plays, selectedRange);
  }, [plays, selectedRange]);

  const handleFileSelected = async (file: File) => {
    setIsLoading(true);
    setError(null);

    try {
      const parsedPlays = await parseFile(file);

      if (parsedPlays.length === 0) {
        setError('No valid listening data found in the file.');
        return;
      }

      setPlays(parsedPlays);

      // Auto-select "All Time" range
      const allTime = getAllTimeRange(parsedPlays);
      if (allTime) {
        setSelectedRange({ ...allTime, label: 'All Time' });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse CSV file');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setPlays([]);
    setSelectedRange(null);
    setError(null);
  };

  return (
    <div className={`min-h-screen ${theme.backgroundGradient || theme.background} transition-colors duration-500`}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className={`text-4xl font-bold mb-2 ${theme.textPrimary}`}>
            G Wrapped
          </h1>
          <p className={`text-lg ${theme.textSecondary}`}>
            Discover your listening insights
          </p>
        </header>

        {/* Theme Selector - Always visible */}
        <div className="flex justify-center mb-8">
          <ThemeSelector />
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-center">
            {error}
          </div>
        )}

        {/* Upload Screen */}
        {plays.length === 0 && !isLoading && (
          <div className="max-w-md mx-auto">
            <FileUpload onFileSelected={handleFileSelected} isLoading={isLoading} />
            <p className={`text-center text-sm mt-4 ${theme.textSecondary}`}>
              Upload your Spotify listening history CSV to get started
            </p>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="max-w-md mx-auto">
            <FileUpload onFileSelected={handleFileSelected} isLoading={true} />
          </div>
        )}

        {/* Main Dashboard */}
        {plays.length > 0 && !isLoading && (
          <div className="space-y-8">
            {/* Controls Bar */}
            <div className="flex justify-between items-center flex-wrap gap-4">
              <p className={`${theme.textSecondary}`}>
                Loaded <span className={`font-semibold ${theme.accent}`}>{plays.length.toLocaleString()}</span> plays
              </p>
              <button
                onClick={handleReset}
                className={`text-sm ${theme.textSecondary} hover:${theme.textPrimary} underline`}
              >
                Load different file
              </button>
            </div>

            {/* Range Selector */}
            <RangeSelector
              ranges={ranges}
              selectedRange={selectedRange}
              onRangeSelect={setSelectedRange}
            />

            {/* Stats Cards */}
            {stats && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Summary - Full Width */}
                <div className="md:col-span-2">
                  <SummaryCard stats={stats} />
                </div>

                {/* Top Tracks */}
                <TopTracksCard tracks={stats.topTracks} />

                {/* Top Artists */}
                <TopArtistsCard artists={stats.topArtists} />

                {/* Activity */}
                <ActivityCard stats={stats} />

                {/* Streak and Loyalty */}
                <StreakCard stats={stats} />

                {/* Binge Sessions */}
                <div className="md:col-span-2">
                  <BingeCard stats={stats} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <footer className={`text-center mt-16 pb-8 ${theme.textSecondary} text-sm`}>
          <p>Built with React + Tailwind CSS</p>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
