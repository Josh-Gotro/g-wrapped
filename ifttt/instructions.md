# Spotify Wrapped-Style Insights App – Instructions for Claude

These instructions guide Claude to help develop a lightweight web app that generates Spotify Wrapped-style insights from a CSV export of my listening history.

---

## 1. High-Level Goals

* Build a **lightweight web app** that:

  * Accepts a **CSV file** containing Spotify listening history.
  * Computes **Wrapped-style insights** (monthly, quarterly, yearly, and custom ranges).
  * Displays results as **visually appealing cards** with multiple **themes**.
* Prioritize:

  * Clean, maintainable code.
  * Simple, fast UX (no over-engineering).
  * A styling system that makes it easy to add/adjust themes.

When in doubt, bias toward **simple, well-structured solutions** over clever abstractions.

---

## 2. Data Model & Input Format

### 2.1 CSV Schema

The app will receive CSV. An example of a script can be found here:
ifttt\2025_josh\2025_josh.csv

My script ensures the columns are in this exact order:

1. `PlayedAt` – Timestamp when the song was played
2. `TrackName` – Name of the song
3. `ArtistName` – Artist who performed the track
4. `TrackId` – Spotify's unique track identifier
5. `TrackUrl` – Spotify URL for the track

The code should:
* Map columns into a typed record, e.g.:

```ts
export type PlayEvent = {
  playedAt: Date;      // parsed from string
  trackName: string;
  artistName: string;
  trackId: string;
  trackUrl: string;
};
```

* Handle basic CSV quirks (commas in track names, quotes) using a robust parser if available.

### 2.2 Time Zone & Parsing

* Assume `PlayedAt` is in **AK** unless specified otherwise.
* Normalize all dates to a consistent time zone (e.g. user-selectable or default to local browser time) for daily/weekly stats.
* Provide utility functions for:

  * Parsing the CSV into `PlayEvent[]`.
  * Filtering by time range.

---

## 3. Core Features & Insights

Claude should help implement logic to compute at least the following insights from `PlayEvent[]`, for a given time range:

### 3.1 Time Range Handling

* Support presets:

  * **Monthly** (e.g. January 2025)
  * **Quarterly** (Q1, Q2, Q3, Q4)
  * **Yearly**
* Also support a **custom date range** (start + end date).

Implement a small utility module like `timeRanges.ts` that:

* Given a list of plays, derives available years/months.
* Provides functions to filter by:

  * Month
  * Quarter
  * Year
  * Arbitrary date range

### 3.2 Basic Stats

For the selected range, compute:

* **Total plays**
* **Unique tracks**
* **Unique artists**
* **Most played tracks** (top N, with play counts)
* **Most played artists** (top N, with play counts)
* **Most active day** (date with the highest count of plays)
* **Plays by day-of-week** (for charts or copy like "You listen most on Fridays")

### 3.3 More Interesting Stats

If possible from the data, also compute:

* **Listening streaks**: longest consecutive-day streak of listening.
* **Track loyalty**: track(s) with the highest per-range concentration (e.g. % of total plays that is that track).
* **Artist binge sessions**: days where > X% of plays were a single artist.
* **Time-of-day distribution**: morning/afternoon/evening/late-night bins.

Claude should:

* Implement these as pure functions that take `PlayEvent[]` and a range filter, and return **plain JS/TS objects** suitable for rendering.
* Keep computation separate from UI so we can reuse the logic in tests.

Example module structure:

```ts
// stats/aggregateStats.ts
export function computeStats(plays: PlayEvent[], range: DateRange): WrappedStats { /* ... */ }
```

---

## 4. UI & UX Requirements

### 4.1 Overall App Flow

1. User lands on the app.
2. Sees a **file upload area** to drop/select a CSV.
3. After upload & parse:

   * Show a **time range selector** (presets + custom).
   * Show a **theme selector**.
4. When a range is selected, compute stats and display them as **cards**.

The app should be **client-side only** for the MVP (no backend required for core functionality).

### 4.2 Cards Layout

Each card should:

* Show a **clear title** (e.g. "Top Tracks", "Top Artists", "Most Active Day").
* Show key numbers/text prominently.
* Include small supporting details (e.g. secondary stats, percentages).
* Be responsive (stack on small screens, grid on larger screens).

Claude should:

* Use semantic HTML where reasonable.
* Keep layout logic simple (e.g. CSS grid or flexbox), not overly abstracted.

### 4.3 Themes

I want **at least four visual themes** that can be applied globally. Each theme controls:

* Background color / gradient
* Card background and border
* Primary/secondary text colors
* Accent color(s)

Examples (names are suggestions):

* `NeonNight` – dark background, neon accents.
* `Sunrise` – warm gradients, soft card backgrounds.
* `PastelPop` – light background, playful colors.
* `MonoMinimal` – near-monochrome with a single accent color.

Implementation constraints:

* Use a **simple theme system**, e.g.:

  * A `Theme` type containing color tokens.
  * React Context or top-level state that passes theme down.
  * Or CSS variables switched by a root class.
* Avoid deeply nested theme abstractions; prioritize clarity.

---

## 5. Technical Stack & Structure

Unless I specify otherwise during the session, Claude should assume:

* **Frontend**: React + Vite (TypeScript preferred but JS is acceptable if requested).
* **State management**: React hooks and component state; no heavy external state library needed.
* **Styling**:  stick to it:
  * Tailwind CSS

Prefer a folder structure similar to:

```txt
src/
  components/
    FileUpload.tsx
    RangeSelector.tsx
    ThemeSelector.tsx
    StatsCards/
      TopTracksCard.tsx
      TopArtistsCard.tsx
      SummaryCard.tsx
      ActivityCard.tsx
  stats/
    parseCsv.ts
    timeRanges.ts
    aggregateStats.ts
  theme/
    themes.ts
    ThemeProvider.tsx (if needed)
  app/
    App.tsx
  main.tsx
```

Claude should:

* Keep components focused and decoupled.
* Place most non-trivial logic in `stats/` utilities, not inside React components.

---

## 6. Developer Experience & Testing

Claude should help:

* Provide small, focused utility functions that are easy to test.
* Suggest basic tests for:

  * CSV parsing (especially no-header handling).
  * Range filtering.
  * Aggregation logic for top tracks/artists and most active day.

Testing stack can be:

* Vitest + Jest, focusing mostly on **logic** functions.

---

## 7. How Claude Should Interact During Development

When I ask Claude for help on this app, it should:

1. **Respect this document as the source of truth** for requirements, unless I explicitly override something.
2. When writing code:

   * Prefer **clear, readable** implementations.
   * Explain non-obvious decisions briefly in comments or short notes.
3. When refactoring:

   * Preserve behavior first, then improve structure.
   * Call out any changes that might affect computed stats or themes.
4. When adding new insights or cards:

   * Keep all stats logic in the `stats/` folder.
   * Surface new data via props into presentational components.

If requirements appear ambiguous, Claude should make a **reasonable assumption** and proceed, noting the assumption in a comment or short explanation.

---

## 8. Future Enhancements (For Later, Not MVP)

These are not required for the first version, but designs and code should not make them impossible:

* Persisting uploaded listening data in local storage or IndexedDB.
* Letting users save named time-range presets.
* Generating shareable images or screenshots of their Wrapped cards.
* Adding simple charts (e.g. plays per day, plays by hour) using a lightweight chart library.

Claude does not need to implement these until I explicitly request them.

---

## 9. Summary

* Input: **CSV** of Spotify plays, with fixed column order.
* Core: Filter by time range → compute stats → render on themed cards.
* Design: Lightweight, responsive, and visually fun with at least four themes.
* Architecture: React + simple utilities, logic separated from UI.

All future work Claude does for this app should stay aligned with these guidelines unless I explicitly update this document.
