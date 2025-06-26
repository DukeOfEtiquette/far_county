import { useState, useEffect, useRef, type FC } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Theme } from '../hooks/useTheme';
import { textClasses, drawerBgClasses } from '../theme/styles';

const linkClasses = (theme: Theme) =>
  `block py-2 px-4 font-bold ${textClasses[theme]}`;

interface Props {
  theme: Theme;
  onExport: () => void;
  onImport: (file: File) => void;
}

const HamburgerMenu: FC<Props> = ({ theme, onExport, onImport }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (open && ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div className="md:hidden" onClick={(e) => e.stopPropagation()}>
      <button onClick={() => setOpen(true)} aria-label="Open menu">
        <Menu className="w-6 h-6" />
      </button>
      {open &&
        createPortal(
          <div className="fixed inset-0 z-50">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setOpen(false)}
            />
            <div
              ref={ref}
              onClick={(e) => e.stopPropagation()}
              className={`fixed left-0 top-0 h-full w-56 p-4 space-y-2 transform transition-transform duration-300 animate-slide-in-left ${drawerBgClasses[theme]} ${textClasses[theme]}`}
            >
              <button
                onClick={() => setOpen(false)}
                className="ml-auto mb-4"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
              <NavLink to="/" className={() => linkClasses(theme)} end>
                Far County
              </NavLink>
              <NavLink to="/create" className={() => linkClasses(theme)}>
                Create
              </NavLink>
              <NavLink to="/classes" className={() => linkClasses(theme)}>
                Classes
              </NavLink>
              <NavLink to="/abilities" className={() => linkClasses(theme)}>
                Abilities
              </NavLink>
              <NavLink to="/spells" className={() => linkClasses(theme)}>
                Spells
              </NavLink>
              <NavLink to="/rules" className={() => linkClasses(theme)}>
                Rules
              </NavLink>
              <button
                onClick={onExport}
                className={linkClasses(theme)}
                aria-label="Export characters"
              >
                Export
              </button>
              <button
                onClick={() => inputRef.current?.click()}
                className={linkClasses(theme)}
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
                data-testid="import-input-mobile"
              />
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};

export default HamburgerMenu;
