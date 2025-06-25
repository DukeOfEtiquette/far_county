import type { FC } from 'react';
import logoBase64 from '@src/assets/logoBase64';
import { Link } from 'react-router-dom';

import { Theme } from '@src/hooks/useTheme';
import { headerClasses } from '@src/theme/components';
import HamburgerMenu from './HamburgerMenu';

interface HeaderProps {
  onClick: () => void;
  theme: Theme;
}

const Header: FC<HeaderProps> = ({ onClick, theme }) => {
  return (
    <header
      className={`sticky top-0 z-30 flex items-center mb-4 border-2 p-2 rounded-md shadow-occult relative ${headerClasses[theme]}`}
    >
      <button onClick={onClick} aria-label="Toggle theme" className="mr-2">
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
    </header>
  );
};

export default Header;
