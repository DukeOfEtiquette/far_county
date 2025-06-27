import type { FC, RefObject } from 'react';
import { createPortal } from 'react-dom';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses, drawerBgClasses } from '@src/theme/styles';

const linkClasses = (theme: Theme) =>
  `block py-2 px-4 font-bold ${textClasses[theme]}`;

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
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div
        ref={refEl}
        onClick={(e) => e.stopPropagation()}
        className={`fixed left-0 top-0 h-full w-56 p-4 space-y-2 transform transition-transform duration-300 animate-slide-in-left ${drawerBgClasses[theme]} ${textClasses[theme]}`}
      >
        <button
          onClick={onClose}
          className="ml-auto mb-4"
          aria-label="Close menu"
        >
          <X className="w-6 h-6" />
        </button>
        <NavLink to="/" className={() => linkClasses(theme)} end>
          Far County
        </NavLink>
        <NavLink to="/create" className={() => linkClasses(theme)}>
          Create
        </NavLink>
        <NavLink to="/classes" className={() => linkClasses(theme)}>
          Classes
        </NavLink>
        <NavLink to="/abilities" className={() => linkClasses(theme)}>
          Abilities
        </NavLink>
        <NavLink to="/spells" className={() => linkClasses(theme)}>
          Spells
        </NavLink>
        <NavLink to="/rules" className={() => linkClasses(theme)}>
          Rules
        </NavLink>
        <button onClick={onExport} className={linkClasses(theme)}>
          Export
        </button>
        <button onClick={openFile} className={linkClasses(theme)}>
          Import
        </button>
        <input
          type="file"
          accept="application/json"
          ref={fileRef}
          onChange={onImport}
          className="hidden"
        />
      </div>
    </div>,
    document.body,
  );

export default HamburgerDrawer;
