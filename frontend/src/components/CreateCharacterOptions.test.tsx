import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import CreateCharacterOptions from './CreateCharacterOptions';
import useCreateCharacter from '@src/hooks/useCreateCharacter';

afterEach(() => cleanup());

describe('CreateCharacterOptions', () => {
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

  it('renders and triggers callbacks', () => {
    render(<CreateCharacterOptions state={state} theme="dark" />);
    fireEvent.change(screen.getByPlaceholderText('Add lore'), {
      target: { value: 'note' },
    });
    fireEvent.click(screen.getAllByText('Add')[3]);
    expect(state.setImprovements).toHaveBeenCalled();
    fireEvent.click(screen.getAllByText('Add')[2]);
    expect(state.setLoreInput).toHaveBeenCalledWith('note');
    expect(state.addLore).toHaveBeenCalled();

    const bordered = document.querySelectorAll('div.border.rounded');
    expect(bordered.length).toBe(5);
  });
});
