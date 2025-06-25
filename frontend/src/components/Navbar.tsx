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
  onClick: () => void;
}

const Navbar: FC<Props> = ({ theme, onClick }) => {
  const containerClasses = `fixed top-0 left-0 right-0 z-20 container-custom flex items-center px-4 py-2 backdrop-blur-sm border-b ${
    theme === 'light'
      ? 'bg-white/80 border-gray-300'
      : theme === 'western'
        ? 'bg-charred/80 border-bronze'
        : theme === 'eldritch'
          ? 'bg-purple-900/80 border-green-500'
          : 'bg-gray-900/80 border-gray-700'
  }`;

  return (
    <div className={containerClasses}>
      <HamburgerMenu theme={theme} />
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
        } flex-1`}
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
        <NavLink
          to="/create"
          className={linkClasses(theme)}
          aria-label="Create"
        >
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
        <NavLink
          to="/spells"
          className={linkClasses(theme)}
          aria-label="Spells"
        >
          Spells
        </NavLink>
        <NavLink to="/rules" className={linkClasses(theme)} aria-label="Rules">
          Rules
        </NavLink>
        <button onClick={onClick} aria-label="Toggle theme" className="ml-2">
          <img
            src={`data:image/png;base64,${logoBase64}`}
            alt="Far County Logo"
            className="h-8 w-8 cursor-pointer"
          />
        </button>
      </nav>
      <button
        onClick={onClick}
        aria-label="Toggle theme"
        className="md:hidden ml-auto"
      >
        <img
          src={`data:image/png;base64,${logoBase64}`}
          alt="Far County Logo"
          className="h-8 w-8 cursor-pointer"
        />
      </button>
    </div>
  );
};

export default Navbar;
