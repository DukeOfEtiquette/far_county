import type { FC } from 'react';

import { Theme } from '../hooks/useTheme';
import { headerClasses } from '../theme/components';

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
      <img src="/logo.png" alt="Far County Logo" className="h-8 w-8 mr-2" />
      <h1 className="text-2xl tracking-widest">Far County</h1>
    </header>
  );
};

export default Header;
