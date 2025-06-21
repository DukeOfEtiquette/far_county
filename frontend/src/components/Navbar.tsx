import React from 'react'
import { NavLink } from 'react-router-dom'

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded font-bold ${
    isActive ? 'text-gold-500' : 'text-slate-900 dark:text-white'
  }`

const Navbar: React.FC = () => (
  <nav className="flex space-x-4 mb-4">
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

export default Navbar
