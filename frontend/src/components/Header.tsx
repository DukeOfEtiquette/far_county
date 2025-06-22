import React from 'react'
import { APP_VERSION } from '../constants/version'

import { Theme } from '../hooks/useTheme'
import { CARD_THEME_CLASSES } from '../constants/theme'

interface HeaderProps {
  onClick: () => void
  theme: Theme
}

const themeClasses: Record<Theme, string> = {
  dark: `${CARD_THEME_CLASSES.dark} font-serif`,
  western: `${CARD_THEME_CLASSES.western} font-display`,
  light: `${CARD_THEME_CLASSES.light} font-serif`,
}

const Header: React.FC<HeaderProps> = ({ onClick, theme }) => {
  return (
    <header
      onClick={onClick}
      data-theme={theme}
      className={`flex items-center mb-4 cursor-pointer border-2 p-2 rounded-md shadow-occult ${themeClasses[theme]}`}
    >
      <img src="/logo.png" alt="Far County Logo" className="h-8 w-8 mr-2" />
      <h1 className="text-2xl tracking-widest">Far County Character Manager v{APP_VERSION}</h1>
    </header>
  )
}

export default Header
