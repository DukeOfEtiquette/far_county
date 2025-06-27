import { useEffect, useState } from 'react';
import { THEME_KEY } from '@src/constants/storageKeys';

export type Theme = 'dark' | 'western' | 'light' | 'eldritch';

const THEMES: Theme[] = ['dark', 'western', 'light', 'eldritch'];

export default function useTheme() {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const stored = localStorage.getItem(THEME_KEY) as Theme | null;
    if (stored && THEMES.includes(stored)) {
      setTheme(stored);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove(
      'dark',
      'light',
      'western',
      'eldritch',
    );
    document.documentElement.classList.add(theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const cycle = () => {
    const idx = THEMES.indexOf(theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    setTheme(next);
  };

  return { theme, cycle };
}
