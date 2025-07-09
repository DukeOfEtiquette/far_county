import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import CreateCharacterBasics from './CreateCharacterBasics';
import { classes, baseSkills } from '@src/constants/defaultData';
import useCreateCharacter from '@src/hooks/useCreateCharacter';

afterEach(() => cleanup());

describe('CreateCharacterBasics', () => {
  const state = {
    name: 'Hero',
    setName: jest.fn(),
    clsName: classes[0].name,
    setClsName: jest.fn(),
    chosen: {},
    toggle: jest.fn(),
    improvements: [],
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
  } as unknown as ReturnType<typeof useCreateCharacter>;

  it('renders values and calls change handlers', () => {
    render(<CreateCharacterBasics state={state} theme="dark" />);
    const input = screen.getByPlaceholderText('Name') as HTMLInputElement;
    expect(input.value).toBe('Hero');
    fireEvent.change(input, { target: { value: 'Bob' } });
    expect(state.setName).toHaveBeenCalledWith('Bob');

    const select = screen.getByDisplayValue(state.clsName) as HTMLSelectElement;
    fireEvent.change(select, { target: { value: classes[0].name } });
    expect(state.setClsName).toHaveBeenCalledWith(classes[0].name);
  });

  it('shows favored skill helper text', () => {
    const expState = { ...state, clsName: 'Experienced Adventurer' };
    render(<CreateCharacterBasics state={expState} theme="dark" />);
    expect(screen.getByText('+5% to selected skill')).toBeInTheDocument();
  });

  it('adds a single bordered section when favored skill available', () => {
    const expState = { ...state, clsName: 'Experienced Adventurer' };
    render(<CreateCharacterBasics state={expState} theme="dark" />);
    const bordered = document.querySelectorAll('div.border.rounded');
    expect(bordered.length).toBe(1);
  });
});
