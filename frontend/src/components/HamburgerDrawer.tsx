import type { FC, RefObject } from 'react';
import { createPortal } from 'react-dom';
import { Theme } from '@src/hooks/useTheme';
import DrawerOverlay from './DrawerOverlay';
import DrawerContent from './DrawerContent';

interface Props {
  theme: Theme;
  refEl: RefObject<HTMLDivElement>;
  fileRef: RefObject<HTMLInputElement>;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onExport: () => void;
  onClose: () => void;
  openFile: () => void;
}

const HamburgerDrawer: FC<Props> = ({
  theme,
  refEl,
  fileRef,
  onImport,
  onExport,
  onClose,
  openFile,
}) =>
  createPortal(
    <div className="fixed inset-0 z-50">
      <DrawerOverlay onClose={onClose} />
      <DrawerContent
        theme={theme}
        refEl={refEl}
        fileRef={fileRef}
        onImport={onImport}
        onExport={onExport}
        onClose={onClose}
        openFile={openFile}
      />
    </div>,
    document.body,
  );

export default HamburgerDrawer;
