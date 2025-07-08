import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import CreateCharacterForm from './CreateCharacterForm';
import { COMBAT_TOOLS } from '@src/constants/combatTools';
import { MAX_INVENTORY_ITEMS } from '@src/constants/limits';
import { SPELLS } from '@src/constants/spells';
import { baseSkills } from '@src/constants/defaultData';

afterEach(() => cleanup());

function makeState() {
  return {
    name: '',
    setName: jest.fn(),
    clsName: 'Adventurer',
    setClsName: jest.fn(),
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
    favoredSkill: baseSkills[0],
    setFavoredSkill: jest.fn(),
  };
}

test('renders subcomponents', () => {
  const state = makeState();
  render(<CreateCharacterForm state={state} theme="dark" />);
  expect(screen.getByPlaceholderText('Name')).toBeInTheDocument();
  expect(screen.getByDisplayValue('Adventurer')).toBeInTheDocument();
  expect(screen.getByText(baseSkills[0])).toBeInTheDocument();
  expect(
    screen.getByText(`Inventory (0/${MAX_INVENTORY_ITEMS})`),
  ).toBeInTheDocument();
  expect(screen.getByText('Spells')).toBeInTheDocument();
  expect(screen.getByText('Lore')).toBeInTheDocument();
  expect(screen.getAllByText('Random').length).toBe(2);
  expect(screen.getAllByText('Clear').length).toBe(2);
});

test('calls callbacks on user actions', () => {
  const state = makeState();
  render(<CreateCharacterForm state={state} theme="dark" />);
  fireEvent.change(screen.getByPlaceholderText('Name'), {
    target: { value: 'Hero' },
  });
  expect(state.setName).toHaveBeenCalledWith('Hero');

  fireEvent.change(screen.getByDisplayValue('Adventurer'), {
    target: { value: 'Adventurer' },
  });
  expect(state.setClsName).toHaveBeenCalledWith('Adventurer');

  fireEvent.click(screen.getAllByText('60')[0]);
  expect(state.toggle).toHaveBeenCalledWith(baseSkills[0], 60);

  fireEvent.click(screen.getAllByText('Add')[0]);
  expect(state.setInventory).toHaveBeenCalledWith([COMBAT_TOOLS[0]]);

  fireEvent.click(screen.getAllByText('Add')[1]);
  expect(state.setSpells).toHaveBeenCalledWith([SPELLS[0].name]);

  fireEvent.click(screen.getAllByText('Add')[3]);
  expect(state.setImprovements).toHaveBeenCalled();

  fireEvent.change(screen.getByPlaceholderText('Add lore'), {
    target: { value: 'History' },
  });
  expect(state.setLoreInput).toHaveBeenCalledWith('History');

  fireEvent.click(screen.getAllByText('Add')[2]);
  expect(state.addLore).toHaveBeenCalled();

  fireEvent.click(screen.getAllByText('Random')[0]);
  expect(state.randomizeStats).toHaveBeenCalled();

  fireEvent.click(screen.getAllByText('Clear')[0]);
  expect(state.clearStats).toHaveBeenCalled();

  fireEvent.click(screen.getAllByText('Random')[1]);
  expect(state.randomizeOptions).toHaveBeenCalled();

  fireEvent.click(screen.getAllByText('Clear')[1]);
  expect(state.clearOptions).toHaveBeenCalled();

  fireEvent.click(screen.getByText('Create'));
  expect(state.handleCreate).toHaveBeenCalled();
});
