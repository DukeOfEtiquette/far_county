import React from 'react'
import { APP_VERSION } from '../constants/version'
import useTheme from '../hooks/useTheme'

const Header: React.FC = () => {
  const { cycle } = useTheme()
  return (
    <header
      onClick={cycle}
      className="flex items-center mb-4 cursor-pointer bg-charred text-gold border-2 border-bronze p-2 rounded-md shadow-occult"
    >
      <img src="/logo.png" alt="Far County Logo" className="h-8 w-8 mr-2" />
      <h1 className="font-display text-2xl tracking-widest">
        Far County Character Manager v{APP_VERSION}
      </h1>
    </header>
  )
}

export default Header
