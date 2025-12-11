#!/usr/bin/env python3
"""Combine all xlsx files in a directory into a single CSV file."""

import argparse
import sys
from pathlib import Path

import pandas as pd


COLUMN_NAMES = ["PlayedAt", "TrackName", "ArtistName", "TrackId", "TrackUrl"]


def combine_xlsx_to_csv(directory: str, output: str | None = None) -> None:
    """Combine all xlsx files in directory into one CSV file.

    Args:
        directory: Path to directory containing xlsx files
        output: Optional output CSV filename (default: combined.csv in same directory)
    """
    dir_path = Path(directory)

    if not dir_path.exists():
        print(f"Error: Directory '{directory}' does not exist.")
        sys.exit(1)

    if not dir_path.is_dir():
        print(f"Error: '{directory}' is not a directory.")
        sys.exit(1)

    xlsx_files = sorted(dir_path.glob("*.xlsx"))

    if not xlsx_files:
        print(f"No xlsx files found in '{directory}'.")
        sys.exit(1)

    print(f"Found {len(xlsx_files)} xlsx file(s):")
    for f in xlsx_files:
        print(f"  - {f.name}")

    dataframes = []
    for xlsx_file in xlsx_files:
        try:
            # Read without headers since IFTTT exports don't include them
            df = pd.read_excel(xlsx_file, header=None)
            df.columns = COLUMN_NAMES
            dataframes.append(df)
            print(f"Read {len(df)} rows from {xlsx_file.name}")
        except Exception as e:
            print(f"Error reading {xlsx_file.name}: {e}")
            sys.exit(1)

    combined_df = pd.concat(dataframes, ignore_index=True)

    if output:
        output_path = Path(output)
    else:
        output_path = dir_path / "combined.csv"

    combined_df.to_csv(output_path, index=False)
    print(f"\nCombined {len(combined_df)} total rows into '{output_path}'")


def main():
    parser = argparse.ArgumentParser(
        description="Combine all xlsx files in a directory into a single CSV file."
    )
    parser.add_argument(
        "directory",
        help="Path to directory containing xlsx files"
    )
    parser.add_argument(
        "-o", "--output",
        help="Output CSV file path (default: combined.csv in the input directory)"
    )

    args = parser.parse_args()
    combine_xlsx_to_csv(args.directory, args.output)


if __name__ == "__main__":
    main()
