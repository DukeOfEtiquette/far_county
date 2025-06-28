import type { Dispatch, SetStateAction } from 'react';
import type { InventoryItem } from '@src/types';
import {
  generateRandomStats,
  generateRandomOptions,
} from '@src/utils/createCharacterRandom';

export default function useCharacterRandom(
  name: string,
  setName: Dispatch<SetStateAction<string>>,
  setChosen: Dispatch<SetStateAction<Record<string, number>>>,
  setLore: Dispatch<SetStateAction<string[]>>,
  setLoreInput: Dispatch<SetStateAction<string>>,
  setSpells: Dispatch<SetStateAction<string[]>>,
  setInventory: Dispatch<SetStateAction<InventoryItem[]>>,
) {
  const randomizeStats = () => {
    setChosen(generateRandomStats());
  };

  const randomizeOptions = () => {
    const { name: newName, inventory, spells } = generateRandomOptions(name);
    if (!name) setName(newName);
    setInventory(inventory);
    setSpells(spells);
    setLore([]);
    setLoreInput('');
  };

  return { randomizeStats, randomizeOptions };
}
