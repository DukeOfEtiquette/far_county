import { useEffect, useState } from 'react'

export type Theme = 'dark' | 'western' | 'light'

const THEMES: Theme[] = ['dark', 'western', 'light']
const KEY = 'farcounty-theme'

export default function useTheme() {
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    const stored = localStorage.getItem(KEY) as Theme | null
    if (stored && THEMES.includes(stored)) {
      setTheme(stored)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.remove('dark', 'light', 'western')
    document.documentElement.classList.add(theme)
    localStorage.setItem(KEY, theme)
    console.log('[useTheme] theme set to', theme)
  }, [theme])

  const cycle = () => {
    const idx = THEMES.indexOf(theme)
    const next = THEMES[(idx + 1) % THEMES.length]
    console.log('[useTheme] cycling theme to', next)
    setTheme(next)
  }

  return { theme, cycle }
}
