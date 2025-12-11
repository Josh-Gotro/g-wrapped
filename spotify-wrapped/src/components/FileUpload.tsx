import { useCallback, useState } from 'react';
import { useTheme } from '../theme/ThemeContext';

type FileUploadProps = {
  onFileSelected: (file: File) => void;
  isLoading?: boolean;
};

export function FileUpload({ onFileSelected, isLoading = false }: FileUploadProps) {
  const { theme } = useTheme();
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);

      const file = e.dataTransfer.files[0];
      if (file && file.name.endsWith('.csv')) {
        onFileSelected(file);
      }
    },
    [onFileSelected]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragOver(false);
  }, []);

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        onFileSelected(file);
      }
    },
    [onFileSelected]
  );

  return (
    <div
      className={`
        relative p-12 rounded-2xl transition-all duration-300 cursor-pointer
        ${theme.cardBackground} ${theme.cardBorder}
        ${isDragOver ? 'scale-105 ring-4 ring-offset-2' : 'hover:scale-102'}
        ${isDragOver ? 'ring-green-400' : ''}
      `}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <input
        type="file"
        accept=".csv"
        onChange={handleFileInput}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        disabled={isLoading}
        placeholder-text="Upload your Spotify CSV file"
        aria-label='Drop Spotify CSV here'
      />

      <div className="text-center">
        {isLoading ? (
          <>
            <div className="w-16 h-16 mx-auto mb-4 border-4 border-t-transparent rounded-full animate-spin border-current opacity-50" />
            <p className={`text-xl font-medium ${theme.textPrimary}`}>
              Processing your listening history...
            </p>
          </>
        ) : (
          <>
            <svg
              className={`w-16 h-16 mx-auto mb-4 ${theme.textSecondary}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <p className={`text-xl font-medium mb-2 ${theme.textPrimary}`}>
              Drop your Spotify CSV here
            </p>
            <p className={`${theme.textSecondary}`}>
              or click to browse
            </p>
          </>
        )}
      </div>
    </div>
  );
}
