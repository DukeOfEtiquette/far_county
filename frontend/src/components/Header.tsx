import React from 'react'
import { APP_VERSION } from '../constants/version'

import { Theme } from '../hooks/useTheme'

interface HeaderProps {
  onClick: () => void
  theme: Theme
}

const themeClasses: Record<Theme, string> = {
  dark: 'bg-gray-900 text-white border-gray-700 font-serif',
  western: 'theme-surface text-gold border-[var(--fc-border)] font-display',
  light: 'bg-white text-gray-900 border-gray-300 font-serif',
}

const Header: React.FC<HeaderProps> = ({ onClick, theme }) => {
  return (
    <header
      onClick={onClick}
      className={`flex items-center mb-4 cursor-pointer border-2 p-2 rounded-md shadow-occult ${themeClasses[theme]}`}
    >
      <img src="/logo.png" alt="Far County Logo" className="h-8 w-8 mr-2" />
      <h1 className="text-2xl tracking-widest">Far County Character Manager v{APP_VERSION}</h1>
    </header>
  )
}

export default Header
