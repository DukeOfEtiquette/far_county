import type { FC } from 'react';
import { NavLink } from 'react-router-dom';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import { navbarClasses } from '../theme/components';

const linkClasses =
  (theme: Theme) =>
  ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded font-bold ${isActive ? textClasses[theme] : 'text-gold'}`;

interface Props {
  theme: Theme;
}

const Navbar: FC<Props> = ({ theme }) => (
  <nav
    className={`hidden md:flex md:space-x-4 mb-4 border-2 p-2 rounded-md shadow-occult ${navbarClasses[theme]}`}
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
