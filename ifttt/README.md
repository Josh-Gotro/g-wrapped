# XLSX to CSV Combiner

A Python script that combines multiple Excel (.xlsx) files from a directory into a single CSV file.

## Background

### What is IFTTT?

[IFTTT](https://ifttt.com) (If This Then That) is an automation service that connects different apps and services together. It uses "applets" that trigger actions based on events—for example, "If I play a song on Spotify, then log it to a Google Sheet."

### Why This Script Exists

This script was created to consolidate Spotify listening history collected via IFTTT. The IFTTT applet logs every song played to a Google Drive spreadsheet with the following columns:

| Column | Description |
|--------|-------------|
| `PlayedAt` | Timestamp when the song was played |
| `TrackName` | Name of the song |
| `ArtistName` | Artist who performed the track |
| `TrackId` | Spotify's unique track identifier |
| `TrackUrl` | Spotify URL for the track |

Note: IFTTT exports these files **without column headers**—the script assigns the column names automatically.

However, IFTTT has a **2,000 row limit** per Google Sheet connection. Once a sheet reaches 2,000 rows, you must create a new sheet to continue logging. Over time, this results in multiple xlsx files that need to be combined for analysis (e.g., generating yearly listening stats or a personal "Spotify Wrapped").

## Requirements

- Python 3.10+
- pandas
- openpyxl

Install dependencies:

```bash
pip install pandas openpyxl
```

## Usage

```bash
python combine_xlsx.py <directory_path> [-o output.csv]
```

### Arguments

| Argument | Description |
|----------|-------------|
| `directory` | Path to directory containing .xlsx files (required) |
| `-o, --output` | Output CSV file path (optional, defaults to `combined.csv` in the input directory) |

### Examples

Combine all xlsx files in a directory:

```bash
python combine_xlsx.py ./2025_josh
```

Specify a custom output file:

```bash
python combine_xlsx.py ./2025_josh -o all_data.csv
```

## How It Works

1. Scans the specified directory for all `.xlsx` files (sorted alphabetically)
2. Reads each Excel file without headers (since IFTTT exports don't include them)
3. Assigns standardized column names: `PlayedAt`, `TrackName`, `ArtistName`, `TrackId`, `TrackUrl`
4. Concatenates all DataFrames vertically (stacks rows)
5. Exports the combined data to a single CSV file with headers
