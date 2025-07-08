import { render, screen, fireEvent } from '@testing-library/react';
import SpellImprovementPickers from './SpellImprovementPickers';
import useCreateCharacter from '@src/hooks/useCreateCharacter';

const state: ReturnType<typeof useCreateCharacter> = {
  name: '',
  setName: jest.fn(),
  clsName: 'Adventurer',
  setClsName: jest.fn(),
  favoredSkill: 'Brawling',
  setFavoredSkill: jest.fn(),
  chosen: {},
  toggle: jest.fn(),
  improvements: [],
  setImprovements: jest.fn(),
  addImprovement: jest.fn(),
  removeImprovement: jest.fn(),
  loreInput: '',
  setLoreInput: jest.fn(),
  lore: [],
  addLore: jest.fn(),
  spells: [],
  setSpells: jest.fn(),
  inventory: [],
  setInventory: jest.fn(),
  randomizeStats: jest.fn(),
  randomizeOptions: jest.fn(),
  handleCreate: jest.fn(),
  clearOptions: jest.fn(),
  clearStats: jest.fn(),
  clearForm: jest.fn(),
};

it('adds spell', () => {
  render(<SpellImprovementPickers state={state} theme="dark" />);
  fireEvent.click(screen.getAllByText('Add')[0]);
  expect(state.setSpells).toHaveBeenCalledWith(['Acid Spray']);
  expect(state.addImprovement).not.toHaveBeenCalled();
});
