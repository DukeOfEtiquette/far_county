import type { FC } from 'react';
import { NavLink } from 'react-router-dom';
import logoBase64 from '@src/assets/logoBase64';
import HamburgerMenu from './HamburgerMenu';
import { Theme } from '../hooks/useTheme';
import { bgClasses, textClasses } from '../theme/styles';

const linkClasses =
  (theme: Theme) =>
  ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded font-bold ${isActive ? textClasses[theme] : 'text-gold'}`;

interface Props {
  theme: Theme;
  onLogoClick: () => void;
}

const Navbar: FC<Props> = ({ theme, onLogoClick }) => (
  <nav
    className={`flex items-center mb-0 p-2 rounded-md border ${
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
    <HamburgerMenu theme={theme} />
    <div className="hidden md:flex md:space-x-4 flex-1">
      <NavLink
        to="/"
        className={linkClasses(theme)}
        end
        aria-label="Far County"
      >
        Far County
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
    </div>
    <button onClick={onLogoClick} aria-label="Toggle theme" className="ml-auto">
      <img
        src={`data:image/png;base64,${logoBase64}`}
        alt="Far County Logo"
        className="h-8 w-8 cursor-pointer"
      />
    </button>
  </nav>
);

export default Navbar;
