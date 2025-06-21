import React, { createContext, useContext, useEffect, useState } from 'react'

interface ThemeContextValue {
  theme: string
  cycleTheme: () => void
}

const themes = ['dark', 'light']

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [index, setIndex] = useState(() => {
    const stored = localStorage.getItem('theme-index')
    return stored ? Number(stored) : 0
  })

  const theme = themes[index % themes.length]

  const cycleTheme = () => setIndex(i => (i + 1) % themes.length)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme-index', String(index % themes.length))
  }, [theme, index])

  return (
    <ThemeContext.Provider value={{ theme, cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
