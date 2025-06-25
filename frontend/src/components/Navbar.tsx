import type { FC } from 'react';
import { NavLink } from 'react-router-dom';
import { Theme } from '../hooks/useTheme';
import { bgClasses, textClasses } from '../theme/styles';

const linkClasses =
  (theme: Theme) =>
  ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded font-bold ${isActive ? textClasses[theme] : 'text-gold'}`;

interface Props {
  theme: Theme;
}

const Navbar: FC<Props> = ({ theme }) => (
  <nav
    className={`hidden md:flex md:space-x-4 mb-0 p-2 rounded-md border ${
      bgClasses[theme]
    } ${
      theme === 'dark'
        ? 'border-gray-700'
        : theme === 'western'
          ? 'border-bronze'
          : theme === 'eldritch'
            ? 'border-green-500'
            : 'border-gray-300'
    }`}
    role="navigation"
    aria-label="Main"
  >
    <NavLink to="/" className={linkClasses(theme)} end aria-label="Characters">
      Characters
    </NavLink>
    <NavLink to="/create" className={linkClasses(theme)} aria-label="Create">
      Create
    </NavLink>
    <NavLink to="/classes" className={linkClasses(theme)} aria-label="Classes">
      Classes
    </NavLink>
    <NavLink
      to="/abilities"
      className={linkClasses(theme)}
      aria-label="Abilities"
    >
      Abilities
    </NavLink>
    <NavLink to="/spells" className={linkClasses(theme)} aria-label="Spells">
      Spells
    </NavLink>
    <NavLink to="/rules" className={linkClasses(theme)} aria-label="Rules">
      Rules
    </NavLink>
  </nav>
);

export default Navbar;
