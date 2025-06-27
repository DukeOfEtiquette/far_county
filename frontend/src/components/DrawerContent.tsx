import type { FC, RefObject } from 'react';
import { X } from 'lucide-react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses, drawerBgClasses } from '@src/theme/styles';
import DrawerNavLinks from './DrawerNavLinks';
import DrawerControls from './DrawerControls';

interface Props {
  theme: Theme;
  refEl: RefObject<HTMLDivElement>;
  fileRef: RefObject<HTMLInputElement>;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onExport: () => void;
  onClose: () => void;
  openFile: () => void;
}

const DrawerContent: FC<Props> = ({
  theme,
  refEl,
  fileRef,
  onImport,
  onExport,
  onClose,
  openFile,
}) => (
  <div
    ref={refEl}
    onClick={(e) => e.stopPropagation()}
    className={`fixed left-0 top-0 h-full w-56 p-4 space-y-2 transform transition-transform duration-300 animate-slide-in-left ${drawerBgClasses[theme]} ${textClasses[theme]}`}
  >
    <button onClick={onClose} className="ml-auto mb-4" aria-label="Close menu">
      <X className="w-6 h-6" />
    </button>
    <DrawerNavLinks theme={theme} />
    <DrawerControls
      theme={theme}
      fileRef={fileRef}
      onImport={onImport}
      onExport={onExport}
      openFile={openFile}
    />
  </div>
);

export default DrawerContent;
