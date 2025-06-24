import type { FC } from 'react';
import { Link } from 'react-router-dom';
import logoBase64 from '@src/assets/logoBase64';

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
      className={`flex items-center mb-4 border-2 p-2 rounded-md shadow-occult relative ${headerClasses[theme]}`}
    >
      <img
        onClick={onClick}
        src={`data:image/png;base64,${logoBase64}`}
        alt="Far County Logo"
        className="h-8 w-8 mr-2 cursor-pointer"
      />
      <h1 className="text-2xl tracking-widest">
        <Link to="/">Far County</Link>
      </h1>
      <div className="ml-auto" onClick={(e) => e.stopPropagation()}>
        <HamburgerMenu theme={theme} />
      </div>
    </header>
  );
};

export default Header;
