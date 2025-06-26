import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { bgClasses, textClasses } from '../theme/styles';

interface Props {
  name: string;
  description: string;
  setName: (v: string) => void;
  setDescription: (v: string) => void;
  add: () => void;
  theme: Theme;
}

const AbilityInput: FC<Props> = ({
  name,
  description,
  setName,
  setDescription,
  add,
  theme,
}) => (
  <div className="flex flex-wrap gap-2">
    <input
      className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      placeholder="Ability name"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />
    <input
      className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      placeholder="Description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
    />
    <button
      onClick={add}
      className={`px-3 py-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
    >
      Add
    </button>
  </div>
);

export default AbilityInput;
