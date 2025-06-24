import { FC, useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  theme: Theme;
}

const bgColors: Record<Theme, string> = {
  dark: 'bg-gray-900',
  western: 'bg-charred',
  light: 'bg-white',
};

const linkClasses =
  (theme: Theme) =>
  ({ isActive }: { isActive: boolean }) =>
    `block px-3 py-2 rounded font-bold ${isActive ? textClasses[theme] : 'text-gold'}`;

const HamburgerMenu: FC<Props> = ({ theme }) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <div className="md:hidden">
      <button
        aria-label="Open menu"
        data-testid="hamburger-button"
        onClick={() => setOpen(true)}
        className="p-2"
      >
        <Menu className={`h-6 w-6 ${textClasses[theme]}`} />
      </button>
      {open && (
        <div
          data-testid="hamburger-overlay"
          className="fixed inset-0 z-50 bg-black/50"
          onClick={() => setOpen(false)}
        >
          <div
            className={`${bgColors[theme]} absolute right-0 top-0 h-full w-2/3 max-w-xs p-4 space-y-2 transform transition-transform`}
            onClick={(e) => e.stopPropagation()}
            role="navigation"
            aria-label="Mobile"
          >
            <button
              aria-label="Close menu"
              className="mb-4"
              onClick={() => setOpen(false)}
            >
              <X className={`h-6 w-6 ${textClasses[theme]}`} />
            </button>
            <NavLink to="/" className={linkClasses(theme)} end>
              Characters
            </NavLink>
            <NavLink to="/create" className={linkClasses(theme)}>
              Create
            </NavLink>
            <NavLink to="/classes" className={linkClasses(theme)}>
              Classes
            </NavLink>
            <NavLink to="/rules" className={linkClasses(theme)}>
              Rules
            </NavLink>
          </div>
        </div>
      )}
    </div>
  );
};

export default HamburgerMenu;
