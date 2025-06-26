import type { FC } from 'react';
import { NavLink } from 'react-router-dom';
import { Theme } from '../../hooks/useTheme';
import { textClasses } from '../../theme/styles';

interface Props {
  to: string;
  label: string;
  theme: Theme;
  end?: boolean;
}

const NavItem: FC<Props> = ({ to, label, theme, end }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `px-3 py-2 rounded font-bold ${isActive ? textClasses[theme] : 'text-gold'}`
    }
    {...(end ? { end: true } : {})}
    aria-label={label}
  >
    {label}
  </NavLink>
);

export default NavItem;
