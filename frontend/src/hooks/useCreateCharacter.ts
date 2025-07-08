import { useState, useEffect } from 'react';
import { Character, InventoryItem, Improvement } from '@src/types';
import { classes } from '@src/constants/defaultData';
import { IMPROVEMENTS } from '@src/constants/improvements';
import { generateCharacter } from '@src/utils/generateCharacter';
import { SKILLS } from '@src/constants/skills';
import {
  loadCreateFormState,
  saveCreateFormState,
  clearCreateFormState,
} from '@src/utils/createFormStorage';
import useCharacterRandom from './useCharacterRandom';

export default function useCreateCharacter(onCreate: (c: Character) => void) {
  const i = loadCreateFormState();
  const [name, setName] = useState(i.name);
  const [clsName, setClsName] = useState(i.clsName);
  const [chosen, setChosen] = useState<Record<string, number>>(i.chosen);
  const [favoredSkill, setFavoredSkill] = useState(i.favoredSkill);
  const [loreInput, setLoreInput] = useState(i.loreInput);
  const [lore, setLore] = useState<string[]>(i.lore);
  const [spells, setSpells] = useState<string[]>(i.spells);
  const [inventory, setInventory] = useState<InventoryItem[]>(i.inventory);
  const [improvements, setImprovements] = useState<Improvement[]>(
    i.improvements,
  );

  useEffect(() => {
    saveCreateFormState({
      name,
      clsName,
      chosen,
      favoredSkill,
      loreInput,
      lore,
      spells,
      inventory,
      improvements,
    });
  }, [
    name,
    clsName,
    chosen,
    favoredSkill,
    loreInput,
    lore,
    spells,
    inventory,
    improvements,
  ]);

  const { randomizeStats, randomizeOptions } = useCharacterRandom(
    name,
    setName,
    setChosen,
    setLore,
    setLoreInput,
    setSpells,
    setInventory,
  );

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

  const addImprovement = (name: string) => {
    if (!name) return;
    const info = IMPROVEMENTS.find((a) => a.name === name);
    setImprovements((a) => [
      {
        name,
        description: info?.description ?? '',
        state: info?.type === 'permanent' ? 'permanent' : 'active',
      },
      ...a,
    ]);
  };

  const removeImprovement = (idx: number) => {
    setImprovements((a) => a.filter((_, i) => i !== idx));
  };
  const handleCreate = () => {
    const char = generateCharacter(
      name,
      clsName,
      chosen,
      lore,
      spells,
      inventory,
      improvements,
      favoredSkill,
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
    setImprovements([]);
    setFavoredSkill(SKILLS[0].name);
  };

  const clearOptions = () => {
    setLoreInput('');
    setLore([]);
    setSpells([]);
    setInventory([]);
    setImprovements([]);
    setFavoredSkill(SKILLS[0].name);
  };

  const clearForm = () => {
    clearCreateFormState();
    setName('');
    setClsName(classes[0].name);
    setChosen({});
    setFavoredSkill(SKILLS[0].name);
    clearOptions();
  };
  return {
    name,
    setName,
    clsName,
    setClsName,
    chosen,
    toggle,
    favoredSkill,
    setFavoredSkill,
    improvements,
    setImprovements,
    addImprovement,
    removeImprovement,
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
