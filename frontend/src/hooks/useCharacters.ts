import { useEffect, useState } from 'react';
import { Character } from '../types';
import { loadCharacters, saveCharacters } from '../utils/storage';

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

  const appendCharacters = (chars: Character[]) => {
    setCharacters((prev) => {
      if (prev.length === 0 && chars.length > 0) setActiveId(chars[0].id);
      return [...prev, ...chars];
    });
  };

  return {
    characters,
    activeId,
    loaded,
    addCharacter,
    updateCharacter,
    deleteCharacter,
    appendCharacters,
    setActiveId,
  };
}
