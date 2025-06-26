import { useRef, type FC } from 'react';
import HamburgerMenu from './HamburgerMenu';
import NavItem from './atoms/NavItem';
import ThemeToggle from './atoms/ThemeToggle';
import { Theme } from '../hooks/useTheme';
import { bgClasses } from '../theme/styles';
interface Props {
  theme: Theme;
  onClick: () => void;
  onExport: () => void;
  onImport: (file: File) => void;
}

const Navbar: FC<Props> = ({ theme, onClick, onExport, onImport }) => {
  const containerClasses = `fixed top-0 left-0 right-0 z-20 container-custom flex items-center px-4 py-2 backdrop-blur-sm border-b md:border-none ${
    theme === 'light'
      ? 'bg-white/80 border-gray-300'
      : theme === 'western'
        ? 'bg-charred/80 border-bronze'
        : theme === 'eldritch'
          ? 'bg-purple-900/80 border-green-500'
          : 'bg-gray-900/80 border-gray-700'
  } md:bg-transparent`;
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className={containerClasses}>
      <HamburgerMenu theme={theme} />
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
        <NavItem to="/abilities" label="Abilities" theme={theme} />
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
          onClick={() => inputRef.current?.click()}
          className="px-3 py-2 rounded font-bold text-gold"
          aria-label="Import characters"
        >
          Import
        </button>
        <input
          type="file"
          accept="application/json"
          ref={inputRef}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onImport(file);
            e.target.value = '';
          }}
          className="hidden"
          data-testid="import-input"
        />
        <ThemeToggle onClick={onClick} className="ml-2 md:ml-auto" />
      </nav>
      <ThemeToggle onClick={onClick} className="md:hidden ml-auto" />
    </div>
  );
};

export default Navbar;
