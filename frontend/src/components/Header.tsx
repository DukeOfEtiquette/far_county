import type { FC } from 'react';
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
      onClick={onClick}
      className={`flex items-center justify-between mb-4 cursor-pointer border-2 p-2 rounded-md shadow-occult ${headerClasses[theme]}`}
    >
      <div className="flex items-center">
        <img
          src={`data:image/png;base64,${logoBase64}`}
          alt="Far County Logo"
          className="h-8 w-8 mr-2"
        />
        <h1 className="text-2xl tracking-widest">Far County</h1>
      </div>
      <HamburgerMenu theme={theme} />
    </header>
  );
};

export default Header;
