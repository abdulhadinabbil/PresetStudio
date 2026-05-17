import { createContext, useContext } from 'react';

type Theme = 'dark' | 'light';

interface ThemeContextValue {
  isDark: boolean;
  theme: Theme;
}

export const ThemeContext = createContext<ThemeContextValue>({ isDark: true, theme: 'dark' });

export function useTheme() {
  return useContext(ThemeContext);
}

// Reusable class maps for consistent theming across all components
export const t = {
  // Backgrounds
  bg: (level: number) => {
    const map = {
      0: 'bg-zinc-950 dark:bg-zinc-950',       // deepest
      1: 'bg-zinc-900 dark:bg-zinc-900',         // panels
      2: 'bg-zinc-800 dark:bg-zinc-800',         // cards/inputs
      3: 'bg-zinc-700 dark:bg-zinc-700',         // hover
    };
    return map[level as keyof typeof map] || '';
  },

  // Text
  text: (level: number) => {
    const map = {
      1: 'text-zinc-100',   // primary
      2: 'text-zinc-200',   // secondary
      3: 'text-zinc-300',   // tertiary
      4: 'text-zinc-400',   // muted
      5: 'text-zinc-500',   // subtle
      6: 'text-zinc-600',   // faint
    };
    return map[level as keyof typeof map] || '';
  },

  // Borders
  border: (level: number = 1) => {
    const map = {
      1: 'border-zinc-800',   // default
      2: 'border-zinc-700',   // subtle
      3: 'border-zinc-600',   // hover
    };
    return map[level as keyof typeof map] || '';
  },
};

// Helper: returns dark/light class pair based on isDark
export function d(darkClass: string, lightClass: string, isDark: boolean): string {
  return isDark ? darkClass : lightClass;
}
