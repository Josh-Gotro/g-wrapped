import type {
  PlayEvent,
  DateRange,
  WrappedStats,
  TrackStats,
  ArtistStats,
  DayOfWeekStats,
  TimeOfDayStats,
  TimeOfDay,
} from './types';
import { filterByRange } from './timeRanges';

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/**
 * Get time of day category based on hour
 */
function getTimeOfDay(hour: number): TimeOfDay {
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'late-night';
}

/**
 * Format a date to YYYY-MM-DD string for grouping
 */
function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

/**
 * Compute top tracks from plays
 */
function computeTopTracks(plays: PlayEvent[], limit: number = 10): TrackStats[] {
  const trackMap = new Map<string, { count: number; play: PlayEvent }>();

  plays.forEach((play) => {
    const existing = trackMap.get(play.trackId);
    if (existing) {
      existing.count++;
    } else {
      trackMap.set(play.trackId, { count: 1, play });
    }
  });

  const totalPlays = plays.length;

  return Array.from(trackMap.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, limit)
    .map(({ count, play }) => ({
      trackName: play.trackName,
      artistName: play.artistName,
      trackId: play.trackId,
      trackUrl: play.trackUrl,
      playCount: count,
      percentage: totalPlays > 0 ? (count / totalPlays) * 100 : 0,
    }));
}

/**
 * Compute top artists from plays
 */
function computeTopArtists(plays: PlayEvent[], limit: number = 10): ArtistStats[] {
  const artistMap = new Map<string, number>();

  plays.forEach((play) => {
    artistMap.set(play.artistName, (artistMap.get(play.artistName) || 0) + 1);
  });

  const totalPlays = plays.length;

  return Array.from(artistMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([artistName, playCount]) => ({
      artistName,
      playCount,
      percentage: totalPlays > 0 ? (playCount / totalPlays) * 100 : 0,
    }));
}

/**
 * Find the most active day
 */
function computeMostActiveDay(plays: PlayEvent[]): { date: Date; playCount: number } | null {
  if (plays.length === 0) return null;

  const dayMap = new Map<string, { date: Date; count: number }>();

  plays.forEach((play) => {
    const key = toDateKey(play.playedAt);
    const existing = dayMap.get(key);
    if (existing) {
      existing.count++;
    } else {
      dayMap.set(key, { date: new Date(play.playedAt), count: 1 });
    }
  });

  const mostActive = Array.from(dayMap.values()).sort((a, b) => b.count - a.count)[0];

  return mostActive ? { date: mostActive.date, playCount: mostActive.count } : null;
}

/**
 * Compute plays by day of week
 */
function computePlaysByDayOfWeek(plays: PlayEvent[]): DayOfWeekStats[] {
  const dayCounts = new Array(7).fill(0);

  plays.forEach((play) => {
    dayCounts[play.playedAt.getDay()]++;
  });

  const totalPlays = plays.length;

  return DAY_NAMES.map((day, index) => ({
    day,
    playCount: dayCounts[index],
    percentage: totalPlays > 0 ? (dayCounts[index] / totalPlays) * 100 : 0,
  }));
}

/**
 * Compute plays by time of day
 */
function computePlaysByTimeOfDay(plays: PlayEvent[]): TimeOfDayStats[] {
  const periodCounts: Record<TimeOfDay, number> = {
    'morning': 0,
    'afternoon': 0,
    'evening': 0,
    'late-night': 0,
  };

  plays.forEach((play) => {
    const period = getTimeOfDay(play.playedAt.getHours());
    periodCounts[period]++;
  });

  const totalPlays = plays.length;
  const periods: TimeOfDay[] = ['morning', 'afternoon', 'evening', 'late-night'];

  return periods.map((period) => ({
    period,
    playCount: periodCounts[period],
    percentage: totalPlays > 0 ? (periodCounts[period] / totalPlays) * 100 : 0,
  }));
}

/**
 * Find the longest listening streak (consecutive days)
 */
function computeLongestStreak(plays: PlayEvent[]): { startDate: Date; endDate: Date; days: number } | null {
  if (plays.length === 0) return null;

  // Get unique dates with plays
  const datesWithPlays = new Set<string>();
  plays.forEach((play) => datesWithPlays.add(toDateKey(play.playedAt)));

  const sortedDates = Array.from(datesWithPlays)
    .map((d) => new Date(d))
    .sort((a, b) => a.getTime() - b.getTime());

  if (sortedDates.length === 0) return null;

  let longestStreak = { startDate: sortedDates[0], endDate: sortedDates[0], days: 1 };
  let currentStreak = { startDate: sortedDates[0], endDate: sortedDates[0], days: 1 };

  for (let i = 1; i < sortedDates.length; i++) {
    const prevDate = sortedDates[i - 1];
    const currDate = sortedDates[i];
    const diffDays = Math.round(
      (currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === 1) {
      currentStreak.endDate = currDate;
      currentStreak.days++;

      if (currentStreak.days > longestStreak.days) {
        longestStreak = { ...currentStreak };
      }
    } else {
      currentStreak = { startDate: currDate, endDate: currDate, days: 1 };
    }
  }

  return longestStreak;
}

/**
 * Find the track with highest concentration (loyalty)
 */
function computeTrackLoyalty(plays: PlayEvent[]): TrackStats | null {
  const topTracks = computeTopTracks(plays, 1);
  return topTracks.length > 0 ? topTracks[0] : null;
}

/**
 * Find artist binge sessions (days where >50% of plays were a single artist)
 */
function computeArtistBingeSessions(
  plays: PlayEvent[],
  threshold: number = 50
): { date: Date; artistName: string; playCount: number; percentage: number }[] {
  // Group plays by day
  const dayPlays = new Map<string, PlayEvent[]>();

  plays.forEach((play) => {
    const key = toDateKey(play.playedAt);
    const existing = dayPlays.get(key);
    if (existing) {
      existing.push(play);
    } else {
      dayPlays.set(key, [play]);
    }
  });

  const bingeSessions: {
    date: Date;
    artistName: string;
    playCount: number;
    percentage: number;
  }[] = [];

  dayPlays.forEach((dayEvents, dateKey) => {
    if (dayEvents.length < 3) return; // Need at least 3 plays for a meaningful binge

    // Count plays per artist for this day
    const artistCounts = new Map<string, number>();
    dayEvents.forEach((play) => {
      artistCounts.set(play.artistName, (artistCounts.get(play.artistName) || 0) + 1);
    });

    // Find the top artist for this day
    const topArtist = Array.from(artistCounts.entries()).sort((a, b) => b[1] - a[1])[0];

    if (topArtist) {
      const [artistName, playCount] = topArtist;
      const percentage = (playCount / dayEvents.length) * 100;

      if (percentage >= threshold) {
        bingeSessions.push({
          date: new Date(dateKey),
          artistName,
          playCount,
          percentage,
        });
      }
    }
  });

  return bingeSessions.sort((a, b) => b.percentage - a.percentage);
}

/**
 * Compute all stats for a given range
 */
export function computeStats(plays: PlayEvent[], range: DateRange): WrappedStats {
  const filteredPlays = filterByRange(plays, range);

  // Count unique tracks and artists
  const uniqueTracks = new Set(filteredPlays.map((p) => p.trackId));
  const uniqueArtists = new Set(filteredPlays.map((p) => p.artistName));

  return {
    totalPlays: filteredPlays.length,
    uniqueTracks: uniqueTracks.size,
    uniqueArtists: uniqueArtists.size,
    topTracks: computeTopTracks(filteredPlays),
    topArtists: computeTopArtists(filteredPlays),
    mostActiveDay: computeMostActiveDay(filteredPlays),
    playsByDayOfWeek: computePlaysByDayOfWeek(filteredPlays),
    playsByTimeOfDay: computePlaysByTimeOfDay(filteredPlays),
    longestStreak: computeLongestStreak(filteredPlays),
    trackLoyalty: computeTrackLoyalty(filteredPlays),
    artistBingeSessions: computeArtistBingeSessions(filteredPlays),
    dateRange: range,
  };
}
