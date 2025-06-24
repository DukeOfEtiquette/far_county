import type { FC } from 'react';
import { NavLink } from 'react-router-dom';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import HamburgerMenu from './HamburgerMenu';

const linkClasses =
  (theme: Theme) =>
  ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded font-bold ${isActive ? textClasses[theme] : 'text-gold'}`;

interface Props {
  theme: Theme;
}

const Navbar: FC<Props> = ({ theme }) => (
  <div className="flex items-center justify-between mb-4">
    <nav
      className="hidden md:flex space-x-4"
      role="navigation"
      aria-label="Main"
    >
      <NavLink
        to="/"
        className={linkClasses(theme)}
        end
        aria-label="Characters"
      >
        Characters
      </NavLink>
      <NavLink to="/create" className={linkClasses(theme)} aria-label="Create">
        Create
      </NavLink>
      <NavLink
        to="/classes"
        className={linkClasses(theme)}
        aria-label="Classes"
      >
        Classes
      </NavLink>
      <NavLink to="/rules" className={linkClasses(theme)} aria-label="Rules">
        Rules
      </NavLink>
    </nav>
    <HamburgerMenu theme={theme} />
  </div>
);

export default Navbar;
