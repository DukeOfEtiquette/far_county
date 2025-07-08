import type { FC } from 'react';
import type { CharacterClass } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  value: string;
  classes: CharacterClass[];
  onChange: (c: string) => void;
  theme: Theme;
}

const ClassPicker: FC<Props> = ({ value, classes, onChange, theme }) => (
  <select
    className={`w-full p-2 rounded border ${bgClasses[theme]} ${textClasses[theme]}`}
    value={value}
    onChange={(e) => onChange(e.target.value)}
  >
    {classes.map((c) => (
      <option key={c.name}>{c.name}</option>
    ))}
  </select>
);

export default ClassPicker;
