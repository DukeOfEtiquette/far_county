import type { FC } from 'react';

interface Props {
  onClose: () => void;
}

const DrawerOverlay: FC<Props> = ({ onClose }) => (
  <div className="absolute inset-0 bg-black/50" onClick={onClose} />
);

export default DrawerOverlay;
