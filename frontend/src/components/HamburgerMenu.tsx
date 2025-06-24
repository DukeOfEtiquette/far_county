import { type FC, useState } from 'react';
import { Hamburger } from 'lucide-react';
import Navbar from './Navbar';
import { Theme } from '../hooks/useTheme';
import { bgClasses } from '../theme/styles';

interface Props {
  theme: Theme;
}

const HamburgerMenu: FC<Props> = ({ theme }) => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <div className="relative md:hidden">
      <button
        aria-label="Open menu"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
        className="p-2"
      >
        <Hamburger className="h-6 w-6" />
      </button>
      {open && (
        <div aria-label="Mobile navigation" className="fixed inset-0 z-10">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={close}
            aria-label="Close menu"
          />
          <div
            className={`absolute right-0 top-0 h-full w-2/3 max-w-xs p-4 transform transition-transform duration-300 ${bgClasses[theme]}`}
          >
            <Navbar theme={theme} onNavigate={close} />
          </div>
        </div>
      )}
    </div>
  );
};

export default HamburgerMenu;
