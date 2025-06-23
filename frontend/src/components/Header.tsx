import type { FC } from 'react';
import logoBase64 from '@src/assets/logoBase64';

import { Theme } from '@src/hooks/useTheme';
import { headerClasses } from '@src/theme/components';

interface HeaderProps {
  onClick: () => void;
  theme: Theme;
}


const Header: FC<HeaderProps> = ({ onClick, theme }) => {
  return (
    <header
      onClick={onClick}
      className={`flex items-center mb-4 cursor-pointer border-2 p-2 rounded-md shadow-occult ${headerClasses[theme]}`}
    >
      <img
        src={`data:image/png;base64,${logoBase64}`}
        alt="Far County Logo"
        className="h-8 w-8 mr-2"
      />
      <h1 className="text-2xl tracking-widest">Far County</h1>
    </header>
  );
};

export default Header;
