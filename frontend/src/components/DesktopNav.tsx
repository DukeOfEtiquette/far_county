import type { FC } from 'react';
import NavItem from './atoms/NavItem';
import ThemeToggle from './atoms/ThemeToggle';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses } from '@src/theme/styles';

interface Props {
  theme: Theme;
  onClick: () => void;
  onExport: () => void;
  onImport: () => void;
}

const DesktopNav: FC<Props> = ({ theme, onClick, onExport, onImport }) => (
  <nav
    className={`hidden md:flex md:gap-4 mb-0 p-2 rounded-md border ${bgClasses[theme]} ${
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
    <NavItem to="/" label="Far County" theme={theme} end />
    <NavItem to="/create" label="Create" theme={theme} />
    <NavItem to="/classes" label="Classes" theme={theme} />
    <NavItem to="/improvements" label="Improvements" theme={theme} />
    <NavItem to="/spells" label="Spells" theme={theme} />
    <NavItem to="/rules" label="Rules" theme={theme} />
    <button
      onClick={onExport}
      className="px-3 py-2 rounded font-bold text-gold"
      aria-label="Export characters"
    >
      Export
    </button>
    <button
      onClick={onImport}
      className="px-3 py-2 rounded font-bold text-gold"
      aria-label="Import characters"
    >
      Import
    </button>
    <ThemeToggle onClick={onClick} className="ml-2 md:ml-auto" />
  </nav>
);

export default DesktopNav;
