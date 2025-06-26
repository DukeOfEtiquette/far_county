import type { FC } from 'react';
import logoBase64 from '@src/assets/logoBase64';

interface Props {
  onClick: () => void;
  className?: string;
}

const ThemeToggle: FC<Props> = ({ onClick, className }) => (
  <button onClick={onClick} aria-label="Toggle theme" className={className}>
    <img
      src={`data:image/png;base64,${logoBase64}`}
      alt="Far County Logo"
      className="h-8 w-8 cursor-pointer"
    />
  </button>
);

export default ThemeToggle;
