import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import CreateCharacterBasics from './CreateCharacterBasics';
import { classes } from '../constants/defaultData';
import useCreateCharacter from '../hooks/useCreateCharacter';

afterEach(() => cleanup());

describe('CreateCharacterBasics', () => {
  const state: ReturnType<typeof useCreateCharacter> = {
    name: 'Hero',
    setName: jest.fn(),
    clsName: classes[0].name,
    setClsName: jest.fn(),
    chosen: {},
    toggle: jest.fn(),
    loreInput: '',
    setLoreInput: jest.fn(),
    lore: [],
    addLore: jest.fn(),
    spells: [],
    setSpells: jest.fn(),
    inventory: [],
    setInventory: jest.fn(),
    randomize: jest.fn(),
    handleCreate: jest.fn(),
    clearForm: jest.fn(),
  };

  it('renders values and calls change handlers', () => {
    render(<CreateCharacterBasics state={state} theme="dark" />);
    const input = screen.getByPlaceholderText('Name') as HTMLInputElement;
    expect(input.value).toBe('Hero');
    fireEvent.change(input, { target: { value: 'Bob' } });
    expect(state.setName).toHaveBeenCalledWith('Bob');

    const select = screen.getByDisplayValue(state.clsName) as HTMLSelectElement;
    fireEvent.change(select, { target: { value: classes[1].name } });
    expect(state.setClsName).toHaveBeenCalledWith(classes[1].name);

    fireEvent.click(screen.getByText('Random'));
    expect(state.randomize).toHaveBeenCalled();

    fireEvent.click(screen.getByText('Clear'));
    expect(state.clearForm).toHaveBeenCalled();
  });
});
