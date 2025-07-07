import { useState } from 'react';
import { Note } from '@src/types';
import { uuid } from '@src/utils/uuid';

export default function useNotesState(
  notes: Note[],
  onChange: (n: Note[]) => void,
) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const addNote = () => {
    const t = title.trim();
    const c = content.trim();
    if (!t && !c) return;
    onChange([...notes, { id: uuid(), title: t || 'Note', content: c }]);
    setTitle('');
    setContent('');
  };

  const updateNote = (idx: number, note: Note) => {
    const updated = [...notes];
    updated[idx] = note;
    onChange(updated);
  };

  const removeNote = (idx: number) => {
    onChange(notes.filter((_, i) => i !== idx));
  };

  return {
    title,
    content,
    setTitle,
    setContent,
    addNote,
    updateNote,
    removeNote,
  };
}
