export type Theme = {
  name: string;
  id: string;
  background: string;
  backgroundGradient?: string;
  cardBackground: string;
  cardBorder: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  accentSecondary: string;
};

export const themes: Theme[] = [
  {
    id: 'neon-night',
    name: 'Neon Night',
    background: 'bg-gray-950',
    backgroundGradient: 'bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950',
    cardBackground: 'bg-gray-900/80 backdrop-blur-sm',
    cardBorder: 'border border-purple-500/30',
    textPrimary: 'text-white',
    textSecondary: 'text-purple-200',
    accent: 'text-pink-400',
    accentSecondary: 'text-cyan-400',
  },
  {
    id: 'sunrise',
    name: 'Sunrise',
    background: 'bg-orange-50',
    backgroundGradient: 'bg-gradient-to-br from-orange-100 via-amber-50 to-rose-100',
    cardBackground: 'bg-white/80 backdrop-blur-sm',
    cardBorder: 'border border-orange-200',
    textPrimary: 'text-gray-900',
    textSecondary: 'text-orange-700',
    accent: 'text-orange-500',
    accentSecondary: 'text-rose-500',
  },
  {
    id: 'pastel-pop',
    name: 'Pastel Pop',
    background: 'bg-pink-50',
    backgroundGradient: 'bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100',
    cardBackground: 'bg-white/90 backdrop-blur-sm',
    cardBorder: 'border border-pink-200',
    textPrimary: 'text-gray-800',
    textSecondary: 'text-purple-600',
    accent: 'text-pink-500',
    accentSecondary: 'text-blue-500',
  },
  {
    id: 'mono-minimal',
    name: 'Mono Minimal',
    background: 'bg-neutral-100',
    backgroundGradient: 'bg-gradient-to-br from-neutral-100 to-neutral-200',
    cardBackground: 'bg-white',
    cardBorder: 'border border-neutral-300',
    textPrimary: 'text-neutral-900',
    textSecondary: 'text-neutral-600',
    accent: 'text-emerald-600',
    accentSecondary: 'text-emerald-500',
  },
];

export const defaultTheme = themes[0];
