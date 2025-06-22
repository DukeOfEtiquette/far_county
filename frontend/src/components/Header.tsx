import React from 'react'
import { APP_VERSION } from '../constants/version'
import useTheme from '../hooks/useTheme'

interface HeaderProps {
  onClick: () => void
}

const themeStyles: Record<string, string> = {
  dark: 'bg-county-800 text-white border-county-500',
  western: 'bg-charred text-gold border-bronze',
  light: 'bg-county-200 text-county-900 border-county-500',
}

const fontStyles: Record<string, string> = {
  dark: 'font-serif',
  western: 'font-display',
  light: 'font-serif',
}

const Header: React.FC<HeaderProps> = ({ onClick }) => {
  const { theme } = useTheme()
  const headerClasses = `flex items-center mb-4 cursor-pointer border-2 p-2 rounded-md shadow-occult ${themeStyles[theme]}`
  const titleClasses = `${fontStyles[theme]} text-2xl tracking-widest`
  return (
    <header onClick={onClick} className={headerClasses}>
      <img src="/logo.png" alt="Far County Logo" className="h-8 w-8 mr-2" />
      <h1 className={titleClasses}>Far County Character Manager v{APP_VERSION}</h1>
    </header>
  )
}

export default Header
