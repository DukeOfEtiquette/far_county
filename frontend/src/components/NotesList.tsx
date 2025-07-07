import type { FC } from 'react';
import { Note } from '@src/types';
import NoteItem from './NoteItem';
import { Theme } from '@src/hooks/useTheme';

interface Props {
  notes: Note[];
  update: (idx: number, note: Note) => void;
  remove: (idx: number) => void;
  theme: Theme;
}

const NotesList: FC<Props> = ({ notes, update, remove, theme }) => (
  <div className="space-y-2">
    {notes.map((n, i) => (
      <NoteItem
        key={n.id}
        note={n}
        index={i}
        update={update}
        remove={remove}
        theme={theme}
      />
    ))}
  </div>
);

export default NotesList;
