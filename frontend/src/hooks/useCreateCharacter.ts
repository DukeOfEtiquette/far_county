import { useState, useEffect } from 'react';
import { Character, InventoryItem } from '@src/types';
import { classes } from '@src/constants/defaultData';
import { generateCharacter } from '@src/utils/generateCharacter';
import {
  loadCreateFormState,
  saveCreateFormState,
  clearCreateFormState,
} from '@src/utils/createFormStorage';
import {
  generateRandomStats,
  generateRandomOptions,
} from '@src/utils/createCharacterRandom';

export default function useCreateCharacter(onCreate: (c: Character) => void) {
  const i = loadCreateFormState();
  const [name, setName] = useState(i.name);
  const [clsName, setClsName] = useState(i.clsName);
  const [chosen, setChosen] = useState<Record<string, number>>(i.chosen);
  const [loreInput, setLoreInput] = useState(i.loreInput);
  const [lore, setLore] = useState<string[]>(i.lore);
  const [spells, setSpells] = useState<string[]>(i.spells);
  const [inventory, setInventory] = useState<InventoryItem[]>(i.inventory);
  const [abilities, setAbilities] = useState<string[]>(i.abilities ?? []);

  useEffect(() => {
    saveCreateFormState({
      name,
      clsName,
      chosen,
      loreInput,
      lore,
      spells,
      inventory,
      abilities,
    });
  }, [name, clsName, chosen, loreInput, lore, spells, inventory, abilities]);

  const randomizeStats = () => {
    setChosen(generateRandomStats());
  };

  const randomizeOptions = () => {
    const {
      name: newName,
      inventory: inv,
      spells: s,
    } = generateRandomOptions(name);
    if (!name) setName(newName);
    setInventory(inv);
    setSpells(s);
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

  const addAbility = (name: string) => {
    if (!name) return;
    setAbilities((a) => [...a, name]);
  };

  const removeAbility = (idx: number) => {
    setAbilities((a) => a.filter((_, i) => i !== idx));
  };
  const handleCreate = () => {
    const char = generateCharacter(
      name,
      clsName,
      chosen,
      lore,
      spells,
      inventory,
      abilities,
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
    setAbilities([]);
  };

  const clearOptions = () => {
    setLoreInput('');
    setLore([]);
    setSpells([]);
    setInventory([]);
    setAbilities([]);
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
    abilities,
    addAbility,
    removeAbility,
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
