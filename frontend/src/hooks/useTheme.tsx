import React, { createContext, useContext, useEffect, useState } from 'react'

export type Theme = 'dark' | 'light'
const THEMES: Theme[] = ['dark', 'light']

interface ThemeContextValue {
  theme: Theme
  cycleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  cycleTheme: () => {},
})

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    const stored = localStorage.getItem('farcounty-theme') as Theme | null
    if (stored && THEMES.includes(stored)) setTheme(stored)
  }, [])

  useEffect(() => {
    document.body.classList.remove(...THEMES.map(t => `theme-${t}`))
    document.body.classList.add(`theme-${theme}`)
    localStorage.setItem('farcounty-theme', theme)
  }, [theme])

  const cycleTheme = () => {
    const idx = THEMES.indexOf(theme)
    setTheme(THEMES[(idx + 1) % THEMES.length])
  }

  return (
    <ThemeContext.Provider value={{ theme, cycleTheme }}>{children}</ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
