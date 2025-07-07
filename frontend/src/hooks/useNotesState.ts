import { useState } from 'react';
import { Note } from '@src/types';
import { uuid } from '@src/utils/uuid';

export default function useNotesState(
  notes: Note[],
  onChange: (n: Note[]) => void,
) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const add = () => {
    if (!title.trim() && !content.trim()) return;
    onChange([...notes, { id: uuid(), title: title.trim(), content }]);
    setTitle('');
    setContent('');
  };

  const update = (id: string, t: string, c: string) => {
    onChange(
      notes.map((n) => (n.id === id ? { ...n, title: t, content: c } : n)),
    );
  };

  const remove = (id: string) => {
    onChange(notes.filter((n) => n.id !== id));
  };

  return { title, setTitle, content, setContent, add, update, remove };
}
