import type { FC } from 'react';
import type { CharacterClass } from '../types';
import { Theme } from '../hooks/useTheme';
import { bgClasses, textClasses } from '../theme/styles';

interface Props {
  value: string;
  classes: CharacterClass[];
  onChange: (c: string) => void;
  theme: Theme;
  className?: string;
}

const ClassPicker: FC<Props> = ({
  value,
  classes,
  onChange,
  theme,
  className,
}) => (
  <select
    className={`p-2 rounded ${bgClasses[theme]} ${textClasses[theme]} ${className ?? 'w-full'}`}
    value={value}
    onChange={(e) => onChange(e.target.value)}
  >
    {classes.map((c) => (
      <option key={c.name}>{c.name}</option>
    ))}
  </select>
);

export default ClassPicker;
