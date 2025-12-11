// Core data types for Spotify Wrapped insights

export type PlayEvent = {
  playedAt: Date;
  trackName: string;
  artistName: string;
  trackId: string;
  trackUrl: string;
};

export type DateRange = {
  start: Date;
  end: Date;
  label: string;
};

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'late-night';

export type TrackStats = {
  trackName: string;
  artistName: string;
  trackId: string;
  trackUrl: string;
  playCount: number;
  percentage: number;
};

export type ArtistStats = {
  artistName: string;
  playCount: number;
  percentage: number;
};

export type DayOfWeekStats = {
  day: string;
  playCount: number;
  percentage: number;
};

export type TimeOfDayStats = {
  period: TimeOfDay;
  playCount: number;
  percentage: number;
};

export type WrappedStats = {
  // Basic stats
  totalPlays: number;
  uniqueTracks: number;
  uniqueArtists: number;

  // Top lists
  topTracks: TrackStats[];
  topArtists: ArtistStats[];

  // Activity stats
  mostActiveDay: {
    date: Date;
    playCount: number;
  } | null;
  playsByDayOfWeek: DayOfWeekStats[];
  playsByTimeOfDay: TimeOfDayStats[];

  // Interesting stats
  longestStreak: {
    startDate: Date;
    endDate: Date;
    days: number;
  } | null;
  trackLoyalty: TrackStats | null;
  artistBingeSessions: {
    date: Date;
    artistName: string;
    playCount: number;
    percentage: number;
  }[];

  // Range info
  dateRange: DateRange;
};
