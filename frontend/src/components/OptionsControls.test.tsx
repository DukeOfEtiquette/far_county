import { render, screen, fireEvent } from '@testing-library/react';
import OptionsControls from './OptionsControls';
import useCreateCharacter from '@src/hooks/useCreateCharacter';
import useInventoryState from '@src/hooks/useInventoryState';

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

const inv: ReturnType<typeof useInventoryState> = {
  mode: 'combat',
  tool: 'Bow',
  text: '',
  setMode: jest.fn(),
  setTool: jest.fn(),
  setText: jest.fn(),
  add: jest.fn(),
  remove: jest.fn(),
  toggleLow: jest.fn(),
};

it('handles primary actions', () => {
  render(<OptionsControls state={state} inv={inv} theme="dark" />);
  fireEvent.click(screen.getByText('Random'));
  fireEvent.click(screen.getByText('Clear'));
  fireEvent.click(screen.getByTestId('add-button'));
  expect(state.randomizeOptions).toHaveBeenCalled();
  expect(state.clearOptions).toHaveBeenCalled();
  expect(inv.add).toHaveBeenCalled();
});

it('renders container borders', () => {
  render(<OptionsControls state={state} inv={inv} theme="dark" />);
  const wrapper = document.querySelector('div.border.rounded');
  expect(wrapper).toBeInTheDocument();
});

it('add button stays enabled with full inventory', () => {
  const fullState = { ...state, inventory: Array(10).fill('Bow') };
  const fullInv = { ...inv };
  render(<OptionsControls state={fullState} inv={fullInv} theme="dark" />);
  expect(screen.getByTestId('add-button')).not.toBeDisabled();
});
