import { FC, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Note } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { textClasses, bgClasses } from '@src/theme/styles';
import NoteEditor from './NoteEditor';

interface Props {
  note: Note;
  index: number;
  update: (idx: number, note: Note) => void;
  remove: (idx: number) => void;
  theme: Theme;
}

const NoteItem: FC<Props> = ({ note, index, update, remove, theme }) => {
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(note.content);

  const save = () => {
    update(index, { ...note, content });
    setEditing(false);
  };

  return (
    <div className={`space-y-2 p-2 border rounded ${bgClasses[theme]}`}>
      <h4 className={`font-bold ${textClasses[theme]}`}>{note.title}</h4>
      {editing ? (
        <>
          <NoteEditor value={content} onChange={setContent} />
          <button onClick={save} className="mr-2">
            Save
          </button>
          <button onClick={() => setEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <div className={textClasses[theme]}>
            <ReactMarkdown>{note.content}</ReactMarkdown>
          </div>
          <button onClick={() => setEditing(true)} className="mr-2">
            Edit
          </button>
          <button onClick={() => remove(index)}>Delete</button>
        </>
      )}
    </div>
  );
};

export default NoteItem;
