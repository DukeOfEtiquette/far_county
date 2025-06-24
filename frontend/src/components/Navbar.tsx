import type { FC } from 'react';
import { NavLink } from 'react-router-dom';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

const linkClasses =
  (theme: Theme) =>
  ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded font-bold ${isActive ? textClasses[theme] : 'text-gold'}`;

interface Props {
  theme: Theme;
  onNavigate?: () => void;
}

const Navbar: FC<Props> = ({ theme, onNavigate }) => (
  <nav
    className="flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-4 mb-4"
    role="navigation"
    aria-label="Main"
  >
    <NavLink
      to="/"
      className={linkClasses(theme)}
      end
      aria-label="Characters"
      onClick={onNavigate}
    >
      Characters
    </NavLink>
    <NavLink
      to="/create"
      className={linkClasses(theme)}
      aria-label="Create"
      onClick={onNavigate}
    >
      Create
    </NavLink>
    <NavLink
      to="/classes"
      className={linkClasses(theme)}
      aria-label="Classes"
      onClick={onNavigate}
    >
      Classes
    </NavLink>
    <NavLink
      to="/rules"
      className={linkClasses(theme)}
      aria-label="Rules"
      onClick={onNavigate}
    >
      Rules
    </NavLink>
  </nav>
);

export default Navbar;
