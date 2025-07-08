import type { FC } from 'react';
import { NavLink } from 'react-router-dom';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

const linkClasses = (theme: Theme) =>
  `block py-2 px-4 font-bold ${textClasses[theme]}`;

interface Props {
  theme: Theme;
}

const DrawerNavLinks: FC<Props> = ({ theme }) => (
  <>
    <NavLink to="/" className={() => linkClasses(theme)} end>
      Far County
    </NavLink>
    <NavLink to="/create" className={() => linkClasses(theme)}>
      Create
    </NavLink>
    <NavLink to="/classes" className={() => linkClasses(theme)}>
      Classes
    </NavLink>
    <NavLink to="/improvements" className={() => linkClasses(theme)}>
      Improvements
    </NavLink>
    <NavLink to="/spells" className={() => linkClasses(theme)}>
      Spells
    </NavLink>
    <NavLink to="/rules" className={() => linkClasses(theme)}>
      Rules
    </NavLink>
  </>
);

export default DrawerNavLinks;
