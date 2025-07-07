import { FC, useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Theme } from '@src/hooks/useTheme';
import { Note } from '@src/types';
import { bgClasses, textClasses } from '@src/theme/styles';
import useNotesState from '@src/hooks/useNotesState';

interface Props {
  notes: Note[];
  onChange: (notes: Note[]) => void;
  theme: Theme;
}

const modules = {
  toolbar: [
    [{ header: [1, 2, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    ['clean'],
  ],
};

const NotesSection: FC<Props> = ({ notes, onChange, theme }) => {
  const { title, setTitle, content, setContent, add, update, remove } =
    useNotesState(notes, onChange);
  const [editing, setEditing] = useState<string | null>(null);

  const startEdit = (id: string) => {
    const note = notes.find((n) => n.id === id);
    if (!note) return;
    setTitle(note.title);
    setContent(note.content);
    setEditing(id);
  };

  const save = () => {
    if (editing) {
      update(editing, title, content);
      setEditing(null);
      setTitle('');
      setContent('');
    } else {
      add();
    }
  };

  return (
    <div className="space-y-2 border rounded p-2">
      <h3 className={`font-bold ${textClasses[theme]}`}>Notes</h3>
      {notes.length > 0 && (
        <ul className={`space-y-1 ${textClasses[theme]}`}>
          {notes.map((n) => (
            <li key={n.id} className="flex justify-between">
              <span>{n.title || 'Untitled'}</span>
              <div className="space-x-1">
                <button
                  onClick={() => startEdit(n.id)}
                  className="text-blue-500"
                >
                  Edit
                </button>
                <button onClick={() => remove(n.id)} className="text-red-500">
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className={`w-full p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      />
      <ReactQuill value={content} onChange={setContent} modules={modules} />
      <button
        onClick={save}
        className={`px-3 py-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      >
        {editing ? 'Update' : 'Add'} Note
      </button>
    </div>
  );
};

export default NotesSection;
