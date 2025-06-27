import { useState, useEffect, useRef, type FC } from 'react';
import { Menu } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { Theme } from '@src/hooks/useTheme';
import useCharacterImport from '@src/hooks/useCharacterImport';
import HamburgerDrawer from './HamburgerDrawer';

interface Props {
  theme: Theme;
  onExport: () => void;
  onImport: (file: File) => Promise<boolean>;
}

const HamburgerMenu: FC<Props> = ({ theme, onExport, onImport }) => {
  const { fileRef, handleImport, openFileDialog } =
    useCharacterImport(onImport);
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
        <HamburgerDrawer
          theme={theme}
          refEl={ref}
          fileRef={fileRef}
          onImport={handleImport}
          onExport={onExport}
          onClose={() => setOpen(false)}
          openFile={openFileDialog}
        />
      )}
    </div>
  );
};

export default HamburgerMenu;
