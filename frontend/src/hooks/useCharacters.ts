import { useEffect, useState } from 'react';
import { Character } from '../types';
import {
  loadCharacters,
  saveCharacters,
  parseCharacters,
  exportCharacters,
} from '../utils/storage';

export default function useCharacters() {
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
      setCharacters((prev) => [...prev, ...parsed]);
      if (!activeId && parsed.length > 0) setActiveId(parsed[0].id);
      return true;
    } catch (err) {
      console.error('Failed to import characters:', err);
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
