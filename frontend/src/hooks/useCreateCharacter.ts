import { useState, useEffect } from 'react';
import { Character, InventoryItem } from '../types';
import { baseSkills, classes } from '../constants/defaultData';
import { COMBAT_TOOLS } from '../constants/combatTools';
import { RANDOM_NAMES, SUNDRY_OPTIONS } from '../constants/randomData';
import { SPELLS } from '../constants/spells';
import { generateCharacter } from '../utils/generateCharacter';
import {
  loadCreateFormState,
  saveCreateFormState,
  clearCreateFormState,
} from '../utils/createFormStorage';
import { shuffle } from '../utils/random';

export default function useCreateCharacter(onCreate: (c: Character) => void) {
  const i = loadCreateFormState();
  const [name, setName] = useState(i.name);
  const [clsName, setClsName] = useState(i.clsName);
  const [chosen, setChosen] = useState<Record<string, number>>(i.chosen);
  const [loreInput, setLoreInput] = useState(i.loreInput);
  const [lore, setLore] = useState<string[]>(i.lore);
  const [spells, setSpells] = useState<string[]>(i.spells);
  const [inventory, setInventory] = useState<InventoryItem[]>(i.inventory);

  useEffect(() => {
    saveCreateFormState({
      name,
      clsName,
      chosen,
      loreInput,
      lore,
      spells,
      inventory,
    });
  }, [name, clsName, chosen, loreInput, lore, spells, inventory]);

  const randomizeStats = () => {
    const s = shuffle(baseSkills);
    const picks: Record<string, number> = {};
    s.slice(0, 2).forEach((k) => (picks[k] = 60));
    s.slice(2, 4).forEach((k) => (picks[k] = 50));
    s.slice(4, 6).forEach((k) => (picks[k] = 40));
    setChosen(picks);
  };

  const randomizeOptions = () => {
    if (!name) {
      const n = RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)];
      setName(n);
    }
    const tool = COMBAT_TOOLS[Math.floor(Math.random() * COMBAT_TOOLS.length)];
    const count = Math.floor(Math.random() * 6);
    const sundries = shuffle(SUNDRY_OPTIONS)
      .slice(0, count)
      .map((n) => ({ name: n, low: false }));
    setInventory([tool, ...sundries]);
    const randomSpells = shuffle(SPELLS)
      .slice(0, 3)
      .map((s) => s.name);
    setSpells(randomSpells);
    setLore([]);
    setLoreInput('');
  };

  const clearStats = () => {
    setChosen({});
  };
  const toggle = (skill: string, v: number) =>
    setChosen((p) => ({ ...p, [skill]: p[skill] === v ? 20 : v }));
  const addLore = () => {
    if (!loreInput.trim()) return;
    setLore((p) => [...p, loreInput.trim()]);
    setLoreInput('');
  };
  const handleCreate = () => {
    const char = generateCharacter(
      name,
      clsName,
      chosen,
      lore,
      spells,
      inventory,
    );
    if (!char) return;
    onCreate(char);
    clearCreateFormState();
    setName('');
    setClsName(classes[0].name);
    setChosen({});
    setLoreInput('');
    setLore([]);
    setSpells([]);
    setInventory([]);
  };

  const clearOptions = () => {
    setLoreInput('');
    setLore([]);
    setSpells([]);
    setInventory([]);
  };

  const clearForm = () => {
    clearCreateFormState();
    setName('');
    setClsName(classes[0].name);
    setChosen({});
    clearOptions();
  };
  return {
    name,
    setName,
    clsName,
    setClsName,
    chosen,
    toggle,
    loreInput,
    setLoreInput,
    lore,
    addLore,
    spells,
    setSpells,
    inventory,
    setInventory,
    randomizeStats,
    randomizeOptions,
    clearStats,
    handleCreate,
    clearOptions,
    clearForm,
  };
}
