import type { FC } from 'react';
import HamburgerMenu from './HamburgerMenu';
import ThemeToggle from './atoms/ThemeToggle';
import NavbarLinks from './NavbarLinks';
import { Theme } from '@src/hooks/useTheme';
import useFileImport from '@src/hooks/useFileImport';
interface Props {
  theme: Theme;
  onClick: () => void;
  onExport: () => void;
  onImport: (file: File) => Promise<boolean>;
}

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const getContainerClasses = (theme: Theme) =>
  `fixed top-0 left-0 right-0 z-20 container-custom flex items-center px-4 py-2 backdrop-blur-sm border-b md:border-none ${
    theme === 'light'
      ? 'bg-white/80 border-gray-300'
      : theme === 'western'
        ? 'bg-charred/80 border-bronze'
        : theme === 'eldritch'
          ? 'bg-purple-900/80 border-green-500'
          : 'bg-gray-900/80 border-gray-700'
  } md:bg-transparent`;

const Navbar: FC<Props> = ({ theme, onClick, onExport, onImport }) => {
  const { fileRef, handleImport, openFileDialog } = useFileImport(onImport);
  const containerClasses = getContainerClasses(theme);

  return (
    <div className={containerClasses}>
      <HamburgerMenu theme={theme} onExport={onExport} onImport={onImport} />
      <NavbarLinks
        theme={theme}
        onClick={onClick}
        onExport={onExport}
        onImport={openFileDialog}
      />
      <input
        type="file"
        accept="application/json"
        ref={fileRef}
        onChange={handleImport}
        className="hidden"
      />
      <ToastContainer />
      <ThemeToggle onClick={onClick} className="md:hidden ml-auto" />
    </div>
  );
};

export default Navbar;
