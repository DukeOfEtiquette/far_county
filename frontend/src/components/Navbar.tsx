import React from 'react'
import { NavLink } from 'react-router-dom'
import useTheme from '../hooks/useTheme'

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded font-bold ${isActive ? 'text-amberlite' : 'text-gold'}`

const Navbar: React.FC = () => {
  const { theme } = useTheme()
  return (
  <nav className="flex space-x-4 mb-4" data-theme={theme}>
    <NavLink to="/" className={linkClasses} end>
      Characters
    </NavLink>
    <NavLink to="/create" className={linkClasses}>
      Create
    </NavLink>
    <NavLink to="/classes" className={linkClasses}>
      Classes
    </NavLink>
    <NavLink to="/rules" className={linkClasses}>
      Rules
    </NavLink>
  </nav>
  )
}

export default Navbar
