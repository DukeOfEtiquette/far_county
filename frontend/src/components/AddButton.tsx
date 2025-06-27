import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  onClick: () => void;
  disabled: boolean;
  theme: Theme;
}

const AddButton: FC<Props> = ({ onClick, disabled, theme }) => (
  <button
    data-testid="add-button"
    aria-label="Add item"
    onClick={onClick}
    disabled={disabled}
    className={`px-3 py-2 rounded ${bgClasses[theme]} ${textClasses[theme]} disabled:opacity-50`}
  >
    Add
  </button>
);

export default AddButton;
