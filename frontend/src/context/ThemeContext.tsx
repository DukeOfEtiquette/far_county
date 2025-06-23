import { createContext, useContext, type ReactNode } from 'react';
import useTheme, { type Theme } from '@src/hooks/useTheme';

interface ThemeContextValue {
  theme: Theme;
  cycle: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  cycle: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const value = useTheme();
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useThemeContext() {
  return useContext(ThemeContext);
}
