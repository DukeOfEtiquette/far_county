import React from 'react'
import { NavLink } from 'react-router-dom'

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded font-bold ${isActive ? 'text-gold-500' : 'text-white'}`

const Navbar: React.FC = () => (
  <nav className="flex space-x-4 mb-4">
    <NavLink to="/" className={linkClasses} end>
      Characters
    </NavLink>
    <NavLink to="/create" className={linkClasses}>
      Create
    </NavLink>
    <a href="/rules.html" className="px-3 py-2 rounded font-bold text-white">
      Rules
    </a>
  </nav>
)

export default Navbar
