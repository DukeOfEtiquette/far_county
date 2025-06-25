import type { FC } from 'react';
import { NavLink, Link } from 'react-router-dom';
import logoBase64 from '@src/assets/logoBase64';
import HamburgerMenu from './HamburgerMenu';
import { Theme } from '../hooks/useTheme';
import { bgClasses, textClasses } from '../theme/styles';
import { headerClasses } from '../theme/components';

const linkClasses =
  (theme: Theme) =>
  ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded font-bold ${isActive ? textClasses[theme] : 'text-gold'}`;

interface Props {
  theme: Theme;
  onLogoClick: () => void;
}

const Navbar: FC<Props> = ({ theme, onLogoClick }) => (
  <header
    className={`border-2 p-2 rounded-md shadow-occult ${headerClasses[theme]}`}
  >
    <div className="flex items-center md:hidden">
      <button onClick={onLogoClick} aria-label="Toggle theme" className="mr-2">
        <img
          src={`data:image/png;base64,${logoBase64}`}
          alt="Far County Logo"
          className="h-8 w-8 cursor-pointer"
        />
      </button>
      <Link to="/" className="text-2xl tracking-widest">
        Far County
      </Link>
      <div className="ml-auto">
        <HamburgerMenu theme={theme} />
      </div>
    </div>
    <nav
      className={`hidden md:flex md:items-center md:space-x-4 mt-2 p-2 rounded-md border ${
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
      <button onClick={onLogoClick} aria-label="Toggle theme" className="ml-2">
        <img
          src={`data:image/png;base64,${logoBase64}`}
          alt="Far County Logo"
          className="h-6 w-6"
        />
      </button>
    </nav>
  </header>
);

export default Navbar;
