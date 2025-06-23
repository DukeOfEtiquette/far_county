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
}

const Navbar: FC<Props> = ({ theme }) => (
  <nav className="flex space-x-4 mb-4">
    <NavLink to="/" className={linkClasses(theme)} end>
      Characters
    </NavLink>
    <NavLink to="/create" className={linkClasses(theme)}>
      Create
    </NavLink>
    <NavLink to="/classes" className={linkClasses(theme)}>
      Classes
    </NavLink>
    <NavLink to="/items" className={linkClasses(theme)}>
      Items
    </NavLink>
    <NavLink to="/rules" className={linkClasses(theme)}>
      Rules
    </NavLink>
  </nav>
);

export default Navbar;
