import type { PlayEvent } from './types';

/**
 * Parse a date string in the format "December 2, 2024 at 02:15PM"
 * Assumes Alaska Time (AK) timezone by default
 */
function parsePlayedAt(dateStr: string): Date {
  // Format: "December 2, 2024 at 02:15PM"
  const match = dateStr.match(
    /^(\w+)\s+(\d{1,2}),\s+(\d{4})\s+at\s+(\d{1,2}):(\d{2})(AM|PM)$/i
  );

  if (!match) {
    throw new Error(`Invalid date format: ${dateStr}`);
  }

  const [, monthName, day, year, hours, minutes, ampm] = match;

  const months: Record<string, number> = {
    January: 0, February: 1, March: 2, April: 3,
    May: 4, June: 5, July: 6, August: 7,
    September: 8, October: 9, November: 10, December: 11,
  };

  const month = months[monthName];
  if (month === undefined) {
    throw new Error(`Invalid month: ${monthName}`);
  }

  let hour = parseInt(hours, 10);
  const minute = parseInt(minutes, 10);

  // Convert to 24-hour format
  if (ampm.toUpperCase() === 'PM' && hour !== 12) {
    hour += 12;
  } else if (ampm.toUpperCase() === 'AM' && hour === 12) {
    hour = 0;
  }

  return new Date(parseInt(year, 10), month, parseInt(day, 10), hour, minute);
}

/**
 * Parse a single CSV line, handling quoted fields with commas
 */
function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        // Escaped quote
        current += '"';
        i++;
      } else {
        // Toggle quote mode
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      fields.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }

  // Add the last field
  fields.push(current.trim());

  return fields;
}

/**
 * Parse CSV content into PlayEvent array
 * Expects columns: PlayedAt, TrackName, ArtistName, TrackId, TrackUrl
 */
export function parseCsv(csvContent: string): PlayEvent[] {
  const lines = csvContent.split(/\r?\n/).filter((line) => line.trim());

  if (lines.length === 0) {
    return [];
  }

  // Check if first line is a header
  const firstLine = lines[0].toLowerCase();
  const hasHeader =
    firstLine.includes('playedat') ||
    firstLine.includes('trackname') ||
    firstLine.includes('played');

  const dataLines = hasHeader ? lines.slice(1) : lines;
  const events: PlayEvent[] = [];

  for (let i = 0; i < dataLines.length; i++) {
    const line = dataLines[i];
    if (!line.trim()) continue;

    try {
      const fields = parseCsvLine(line);

      if (fields.length < 5) {
        console.warn(`Skipping line ${i + 1}: insufficient fields`);
        continue;
      }

      const [playedAt, trackName, artistName, trackId, trackUrl] = fields;

      events.push({
        playedAt: parsePlayedAt(playedAt),
        trackName,
        artistName,
        trackId,
        trackUrl,
      });
    } catch (error) {
      console.warn(`Error parsing line ${i + 1}:`, error);
    }
  }

  // Sort by date (newest first)
  events.sort((a, b) => b.playedAt.getTime() - a.playedAt.getTime());

  return events;
}

/**
 * Read a File object and parse its CSV content
 */
export async function parseFile(file: File): Promise<PlayEvent[]> {
  const content = await file.text();
  return parseCsv(content);
}
