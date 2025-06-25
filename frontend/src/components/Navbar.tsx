import type { FC } from 'react';
import { NavLink } from 'react-router-dom';
import { Theme } from '../hooks/useTheme';
import { bgClasses, textClasses } from '../theme/styles';
import logoBase64 from '@src/assets/logoBase64';
import HamburgerMenu from './HamburgerMenu';

const linkClasses =
  (theme: Theme) =>
  ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded font-bold ${isActive ? textClasses[theme] : 'text-gold'}`;

interface Props {
  theme: Theme;
  onClick: () => void;
}

const Navbar: FC<Props> = ({ theme, onClick }) => (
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
    <div className="hidden md:flex md:space-x-4 items-center flex-grow">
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
      <button onClick={onClick} aria-label="Toggle theme">
        <img
          src={`data:image/png;base64,${logoBase64}`}
          alt="Far County Logo"
          className="h-8 w-8 cursor-pointer"
        />
      </button>
    </div>
    <div className="ml-auto flex items-center space-x-2 md:hidden">
      <HamburgerMenu theme={theme} />
      <button onClick={onClick} aria-label="Toggle theme">
        <img
          src={`data:image/png;base64,${logoBase64}`}
          alt="Far County Logo"
          className="h-8 w-8 cursor-pointer"
        />
      </button>
    </div>
  </nav>
);

export default Navbar;
