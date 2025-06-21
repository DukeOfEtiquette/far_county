import React from 'react'
import { APP_VERSION } from '../constants/version'

interface HeaderProps {
  onClick: () => void
}

const Header: React.FC<HeaderProps> = ({ onClick }) => {
  return (
    <header
      onClick={onClick}
      className="flex items-center mb-4 cursor-pointer bg-charred text-gold border-2 border-bronze p-2 rounded-md shadow-occult"
    >
      <img src="/logo.png" alt="Far County Logo" className="h-8 w-8 mr-2" />
      <h1 onClick={onClick} className="font-display text-2xl tracking-widest">
        Far County Character Manager v{APP_VERSION}
      </h1>
    </header>
  )
}

export default Header
