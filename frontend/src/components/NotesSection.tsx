import type { FC } from 'react';
import { Note } from '@src/types';
import useNotesState from '@src/hooks/useNotesState';
import { Theme } from '@src/hooks/useTheme';
import { textClasses, bgClasses } from '@src/theme/styles';
import NoteEditor from './NoteEditor';
import NotesList from './NotesList';

interface Props {
  notes: Note[];
  onChange: (n: Note[]) => void;
  theme: Theme;
}

const NotesSection: FC<Props> = ({ notes, onChange, theme }) => {
  const state = useNotesState(notes, onChange);
  return (
    <div className="space-y-2 border rounded p-2">
      <h3 className={`font-bold ${textClasses[theme]}`}>Notes</h3>
      <input
        className={`w-full p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
        placeholder="Title"
        value={state.title}
        onChange={(e) => state.setTitle(e.target.value)}
      />
      <NoteEditor value={state.content} onChange={state.setContent} />
      <button
        onClick={state.addNote}
        className={`px-3 py-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      >
        Add
      </button>
      <NotesList
        notes={notes}
        update={state.updateNote}
        remove={state.removeNote}
        theme={theme}
      />
    </div>
  );
};

export default NotesSection;
