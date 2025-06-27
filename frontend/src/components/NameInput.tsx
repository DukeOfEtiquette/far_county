import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  value: string;
  onChange: (v: string) => void;
  theme: Theme;
}

const NameInput: FC<Props> = ({ value, onChange, theme }) => (
  <input
    className={`w-full p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
    placeholder="Name"
    value={value}
    onChange={(e) => onChange(e.target.value)}
  />
);

export default NameInput;
