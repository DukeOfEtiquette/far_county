import { useState, useEffect, useRef, type FC } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Theme } from '../hooks/useTheme';
import { textClasses, bgClasses } from '../theme/styles';

const linkClasses = (theme: Theme) =>
  `block py-2 px-4 font-bold ${textClasses[theme]}`;

interface Props {
  theme: Theme;
}

const HamburgerMenu: FC<Props> = ({ theme }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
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
      {open && (
        <div className={`fixed inset-0 z-50 ${bgClasses[theme]} bg-opacity-90`}>
          <div
            ref={ref}
            className={`absolute right-0 top-0 h-full w-56 p-4 space-y-2 transform transition-transform duration-300 ${bgClasses[theme]} ${textClasses[theme]} bg-opacity-95`}
          >
            <button
              onClick={() => setOpen(false)}
              className="ml-auto mb-4"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
            <NavLink to="/" className={() => linkClasses(theme)} end>
              Characters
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
          </div>
        </div>
      )}
    </div>
  );
};

export default HamburgerMenu;
