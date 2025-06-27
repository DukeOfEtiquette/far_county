import type { FC } from 'react';
import { Character } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import {
  activeClasses,
  inactiveClasses,
  deleteClasses,
} from '@src/theme/classes';

interface Props {
  characters: Character[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  theme: Theme;
}

const CharacterList: FC<Props> = ({
  characters,
  activeId,
  onSelect,
  onDelete,
  theme,
}) => (
  <div className="space-y-2">
    {characters.map((c) => (
      <div key={c.id} className="flex">
        <button
          onClick={() => onSelect(c.id)}
          className={`flex-1 text-left p-2 rounded-l-lg ${
            activeId === c.id ? activeClasses[theme] : inactiveClasses[theme]
          }`}
        >
          {c.name} (Lvl {c.level} {c.class.name} – Sessions {c.sessions})
        </button>
        <button
          onClick={() => onDelete(c.id)}
          className={`px-2 text-white rounded-r-lg ${deleteClasses[theme]}`}
        >
          Delete
        </button>
      </div>
    ))}
  </div>
);

export default CharacterList;
