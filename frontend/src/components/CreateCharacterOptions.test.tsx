import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import CreateCharacterOptions from './CreateCharacterOptions';
import { baseSkills } from '@src/constants/defaultData';
import { textClasses } from '@src/theme/styles';
import useCreateCharacter from '@src/hooks/useCreateCharacter';

afterEach(() => cleanup());

describe('CreateCharacterOptions', () => {
  const state: ReturnType<typeof useCreateCharacter> = {
    name: '',
    setName: jest.fn(),
    clsName: '',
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

  it('renders and triggers callbacks', () => {
    render(<CreateCharacterOptions state={state} theme="dark" />);
    fireEvent.click(screen.getAllByText('60')[0]);
    expect(state.toggle).toHaveBeenCalledWith(baseSkills[0], 60);

    fireEvent.change(screen.getByPlaceholderText('Add lore'), {
      target: { value: 'note' },
    });
    fireEvent.click(screen.getAllByText('Add')[2]);
    expect(state.addAbility).toHaveBeenCalled();
    fireEvent.click(screen.getAllByText('Add')[3]);
    expect(state.setLoreInput).toHaveBeenCalledWith('note');
    expect(state.addLore).toHaveBeenCalled();

    const bordered = document.querySelectorAll('div.border.rounded');
    expect(bordered.length).toBe(6);
  });

  it('applies theme classes to instructions', () => {
    render(<CreateCharacterOptions state={state} theme="western" />);
    const p = screen.getByText('Pick 2 skills at 60, 2 at 50, 2 at 40');
    expect(p.className).toContain(textClasses.western);
  });
});
