import { useState } from 'react';
import type { DateRange } from '../stats/types';
import { getCustomRange } from '../stats/timeRanges';
import { useTheme } from '../theme/ThemeContext';

type RangeSelectorProps = {
  ranges: DateRange[];
  selectedRange: DateRange | null;
  onRangeSelect: (range: DateRange) => void;
};

export function RangeSelector({ ranges, selectedRange, onRangeSelect }: RangeSelectorProps) {
  const { theme } = useTheme();
  const [showCustom, setShowCustom] = useState(false);
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');

  const handleCustomSubmit = () => {
    if (customStart && customEnd) {
      const range = getCustomRange(new Date(customStart), new Date(customEnd));
      onRangeSelect(range);
      setShowCustom(false);
    }
  };

  // Group ranges by type for better organization
  const allTime = ranges.find((r) => r.label === 'All Time');
  const years = ranges.filter((r) => /^\d{4}$/.test(r.label));
  const quarters = ranges.filter((r) => r.label.startsWith('Q'));
  const months = ranges.filter(
    (r) => !r.label.startsWith('Q') && !/^\d{4}$/.test(r.label) && r.label !== 'All Time'
  );

  const RangeButton = ({ range }: { range: DateRange }) => {
    const isSelected = selectedRange?.label === range.label;
    return (
      <button
        onClick={() => onRangeSelect(range)}
        className={`
          px-4 py-2 rounded-lg text-sm font-medium transition-all
          ${isSelected
            ? `${theme.accent} bg-current/10 ring-2 ring-current`
            : `${theme.textSecondary} hover:${theme.textPrimary} ${theme.cardBackground} ${theme.cardBorder}`
          }
        `}
      >
        {range.label}
      </button>
    );
  };

  return (
    <div className={`p-6 rounded-2xl ${theme.cardBackground} ${theme.cardBorder}`}>
      <h3 className={`text-lg font-semibold mb-4 ${theme.textPrimary}`}>
        Select Time Range
      </h3>

      {/* All Time */}
      {allTime && (
        <div className="mb-4">
          <RangeButton range={allTime} />
        </div>
      )}

      {/* Years */}
      {years.length > 0 && (
        <div className="mb-4">
          <p className={`text-sm mb-2 ${theme.textSecondary}`}>Years</p>
          <div className="flex flex-wrap gap-2">
            {years.map((range) => (
              <RangeButton key={range.label} range={range} />
            ))}
          </div>
        </div>
      )}

      {/* Quarters */}
      {quarters.length > 0 && (
        <div className="mb-4">
          <p className={`text-sm mb-2 ${theme.textSecondary}`}>Quarters</p>
          <div className="flex flex-wrap gap-2">
            {quarters.map((range) => (
              <RangeButton key={range.label} range={range} />
            ))}
          </div>
        </div>
      )}

      {/* Months */}
      {months.length > 0 && (
        <div className="mb-4">
          <p className={`text-sm mb-2 ${theme.textSecondary}`}>Months</p>
          <div className="flex flex-wrap gap-2">
            {months.map((range) => (
              <RangeButton key={range.label} range={range} />
            ))}
          </div>
        </div>
      )}

      {/* Custom Range */}
      <div className="border-t border-current/10 pt-4 mt-4">
        {!showCustom ? (
          <button
            onClick={() => setShowCustom(true)}
            className={`text-sm font-medium ${theme.accent} hover:underline`}
          >
            + Custom Range
          </button>
        ) : (
          <div className="space-y-3">
            <p className={`text-sm ${theme.textSecondary}`}>Custom Range</p>
            <div className="flex gap-3 items-center flex-wrap">
              <input
                type="date"
                value={customStart}
                onChange={(e) => setCustomStart(e.target.value)}
                className={`px-3 py-2 rounded-lg text-sm ${theme.cardBackground} ${theme.cardBorder} ${theme.textPrimary}`}
              />
              <span className={theme.textSecondary}>to</span>
              <input
                type="date"
                value={customEnd}
                onChange={(e) => setCustomEnd(e.target.value)}
                className={`px-3 py-2 rounded-lg text-sm ${theme.cardBackground} ${theme.cardBorder} ${theme.textPrimary}`}
              />
              <button
                onClick={handleCustomSubmit}
                disabled={!customStart || !customEnd}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${theme.accent} bg-current/10 hover:bg-current/20 disabled:opacity-50`}
              >
                Apply
              </button>
              <button
                onClick={() => setShowCustom(false)}
                className={`text-sm ${theme.textSecondary} hover:${theme.textPrimary}`}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
