import React from 'react'
import { NavLink } from 'react-router-dom'

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded font-bold ${isActive ? 'text-teal-300' : 'text-gray-300'}`

const Navbar: React.FC = () => (
  <nav className="flex space-x-4 mb-6">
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
