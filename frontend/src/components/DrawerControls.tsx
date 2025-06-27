import type { FC, RefObject } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  theme: Theme;
  fileRef: RefObject<HTMLInputElement>;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onExport: () => void;
  openFile: () => void;
}

const DrawerControls: FC<Props> = ({
  theme,
  fileRef,
  onImport,
  onExport,
  openFile,
}) => (
  <>
    <button
      onClick={onExport}
      className={`block py-2 px-4 font-bold ${textClasses[theme]}`}
    >
      Export
    </button>
    <button
      onClick={openFile}
      className={`block py-2 px-4 font-bold ${textClasses[theme]}`}
    >
      Import
    </button>
    <input
      type="file"
      accept="application/json"
      ref={fileRef}
      onChange={onImport}
      className="hidden"
    />
  </>
);

export default DrawerControls;
