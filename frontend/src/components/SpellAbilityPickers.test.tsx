import { render, screen, fireEvent } from '@testing-library/react';
import SpellAbilityPickers from './SpellAbilityPickers';
import useCreateCharacter from '@src/hooks/useCreateCharacter';

const state: ReturnType<typeof useCreateCharacter> = {
  name: '',
  setName: jest.fn(),
  clsName: 'Adventurer',
  setClsName: jest.fn(),
  chosen: {},
  toggle: jest.fn(),
  abilities: [],
  addAbility: jest.fn(),
  removeAbility: jest.fn(),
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

it('adds spell and ability', () => {
  render(<SpellAbilityPickers state={state} theme="dark" />);
  fireEvent.click(screen.getAllByText('Add')[0]);
  expect(state.setSpells).toHaveBeenCalledWith(['Acid Spray']);
  fireEvent.click(screen.getAllByText('Add')[1]);
  expect(state.addAbility).toHaveBeenCalledWith('Cheat Death');
});
