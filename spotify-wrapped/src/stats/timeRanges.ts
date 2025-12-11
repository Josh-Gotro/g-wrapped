import type { PlayEvent, DateRange } from './types';

/**
 * Get all unique years from play events
 */
export function getAvailableYears(plays: PlayEvent[]): number[] {
  const years = new Set<number>();
  plays.forEach((play) => years.add(play.playedAt.getFullYear()));
  return Array.from(years).sort((a, b) => b - a); // Descending
}

/**
 * Get all available months for a given year
 */
export function getAvailableMonths(plays: PlayEvent[], year: number): number[] {
  const months = new Set<number>();
  plays.forEach((play) => {
    if (play.playedAt.getFullYear() === year) {
      months.add(play.playedAt.getMonth());
    }
  });
  return Array.from(months).sort((a, b) => a - b);
}

/**
 * Get the date range for a specific month
 */
export function getMonthRange(year: number, month: number): DateRange {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  return {
    start: new Date(year, month, 1, 0, 0, 0),
    end: new Date(year, month + 1, 0, 23, 59, 59),
    label: `${monthNames[month]} ${year}`,
  };
}

/**
 * Get the date range for a quarter
 */
export function getQuarterRange(year: number, quarter: 1 | 2 | 3 | 4): DateRange {
  const startMonth = (quarter - 1) * 3;
  const endMonth = startMonth + 2;

  return {
    start: new Date(year, startMonth, 1, 0, 0, 0),
    end: new Date(year, endMonth + 1, 0, 23, 59, 59),
    label: `Q${quarter} ${year}`,
  };
}

/**
 * Get the date range for a full year
 */
export function getYearRange(year: number): DateRange {
  return {
    start: new Date(year, 0, 1, 0, 0, 0),
    end: new Date(year, 11, 31, 23, 59, 59),
    label: `${year}`,
  };
}

/**
 * Create a custom date range
 */
export function getCustomRange(start: Date, end: Date): DateRange {
  const formatDate = (d: Date) =>
    d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return {
    start: new Date(start.getFullYear(), start.getMonth(), start.getDate(), 0, 0, 0),
    end: new Date(end.getFullYear(), end.getMonth(), end.getDate(), 23, 59, 59),
    label: `${formatDate(start)} - ${formatDate(end)}`,
  };
}

/**
 * Get all time range (from earliest to latest play)
 */
export function getAllTimeRange(plays: PlayEvent[]): DateRange | null {
  if (plays.length === 0) return null;

  const sorted = [...plays].sort(
    (a, b) => a.playedAt.getTime() - b.playedAt.getTime()
  );

  const start = sorted[0].playedAt;
  const end = sorted[sorted.length - 1].playedAt;

  return getCustomRange(start, end);
}

/**
 * Filter plays by date range
 */
export function filterByRange(plays: PlayEvent[], range: DateRange): PlayEvent[] {
  return plays.filter(
    (play) =>
      play.playedAt >= range.start && play.playedAt <= range.end
  );
}

/**
 * Get preset ranges based on available data
 */
export function getPresetRanges(plays: PlayEvent[]): DateRange[] {
  const ranges: DateRange[] = [];
  const years = getAvailableYears(plays);

  // Add all-time first
  const allTime = getAllTimeRange(plays);
  if (allTime) {
    ranges.push({ ...allTime, label: 'All Time' });
  }

  // Add years
  years.forEach((year) => {
    ranges.push(getYearRange(year));

    // Add quarters for each year (only if there's data)
    for (let q = 1; q <= 4; q++) {
      const qRange = getQuarterRange(year, q as 1 | 2 | 3 | 4);
      const playsInQuarter = filterByRange(plays, qRange);
      if (playsInQuarter.length > 0) {
        ranges.push(qRange);
      }
    }

    // Add months for each year
    const months = getAvailableMonths(plays, year);
    months.forEach((month) => {
      ranges.push(getMonthRange(year, month));
    });
  });

  return ranges;
}
