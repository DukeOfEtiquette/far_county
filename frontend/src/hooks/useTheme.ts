import { useEffect, useState } from 'react'

export type Theme = 'dark' | 'light' | 'weird-west'

const THEMES: Theme[] = ['dark', 'light', 'weird-west']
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
    document.documentElement.classList.remove('dark', 'light', 'weird-west')
    if (theme === 'weird-west') {
      document.documentElement.classList.add('weird-west', 'dark')
    } else {
      document.documentElement.classList.add(theme)
    }
    localStorage.setItem(KEY, theme)
  }, [theme])

  const cycle = () => {
    const idx = THEMES.indexOf(theme)
    const next = THEMES[(idx + 1) % THEMES.length]
    setTheme(next)
  }

  return { theme, cycle }
}
