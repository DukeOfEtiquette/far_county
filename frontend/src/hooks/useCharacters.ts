import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Character } from '../types';
import {
  loadCharacters,
  saveCharacters,
  parseCharacters,
  exportCharacters,
} from '../utils/storage';

export default function useCharacters() {
  const navigate = useNavigate();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const chars = loadCharacters();
    setCharacters(chars);
    if (chars.length > 0) setActiveId(chars[0].id);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveCharacters(characters);
  }, [characters, loaded]);

  const addCharacter = (c: Character) => {
    setCharacters((prev) => [...prev, c]);
    setActiveId(c.id);
  };

  const updateCharacter = (c: Character) => {
    setCharacters((prev) => prev.map((ch) => (ch.id === c.id ? c : ch)));
  };

  const deleteCharacter = (id: string) => {
    setCharacters((prev) => {
      const filtered = prev.filter((c) => c.id !== id);
      if (activeId === id) setActiveId(filtered[0]?.id ?? null);
      return filtered;
    });
  };

  const exportAll = () => exportCharacters(characters);

  const importFile = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = parseCharacters(text);
      let imported: Character[] = [];
      setCharacters((prev) => {
        const ids = new Set(prev.map((c) => c.id));
        imported = parsed.map((c) => {
          let id = c.id;
          while (!id || ids.has(id)) {
            id = crypto.randomUUID();
          }
          ids.add(id);
          return { ...c, id };
        });
        return [...prev, ...imported];
      });
      if (!activeId && imported.length > 0) setActiveId(imported[0].id);
      navigate('/');
      return true;
    } catch (err) {
      toast.error('Failed to import characters');
      return false;
    }
  };

  return {
    characters,
    activeId,
    loaded,
    addCharacter,
    updateCharacter,
    deleteCharacter,
    setActiveId,
    exportAll,
    importFile,
  };
}
