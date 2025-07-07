import type { FC } from 'react';

interface Props {
  onClick: () => void;
  className?: string;
}

const ThemeToggle: FC<Props> = ({ onClick, className }) => (
  <button onClick={onClick} aria-label="Toggle theme" className={className}>
    <img
      src="/logo.png"
      alt="Far County Logo"
      className="h-8 w-8 cursor-pointer"
    />
  </button>
);

export default ThemeToggle;
