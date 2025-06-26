import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';

interface Props {
  onClick: () => void;
  theme?: Theme; // theme not needed but for parity? Actually style constant independent
}

const CreateButton: FC<Props> = ({ onClick }) => (
  <button
    onClick={onClick}
    className="px-4 py-2 bg-gold-500 rounded text-charred font-bold"
  >
    Create
  </button>
);

export default CreateButton;
