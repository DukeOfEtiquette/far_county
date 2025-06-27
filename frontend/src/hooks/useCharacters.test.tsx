import { renderHook, act, screen } from '@testing-library/react';
import useCharacters from './useCharacters';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});
import type { Character } from '@src/types';
import { CHARACTERS_KEY } from '@src/constants/storageKeys';

const makeCharacter = (id: string, name = 'Hero'): Character => ({
  id,
  name,
  class: {
    name: 'Adventurer',
    skillBonuses: {},
    abilities: [],
    inventory: [],
    spells: [],
    lore: [],
  },
  level: 1,
  sessions: 0,
  baseStats: {},
  skills: [],
  abilities: [],
  inventory: [],
  spells: [],
  lore: [],
  hp: 8,
  wounds: 0,
  damage: 0,
  dodge: 0,
  guard: 0,
});

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  mockNavigate.mockReset();
});

describe('useCharacters import', () => {
  it('assigns unique ids to imported characters and navigates home', async () => {
    localStorage.setItem(CHARACTERS_KEY, JSON.stringify([makeCharacter('1')]));
    const { result } = renderHook(() => useCharacters());
    await act(async () => {}); // allow load effect
    const file = {
      text: async () => '[{"id":"1","name":"Imp"}]',
    } as unknown as File;
    await act(async () => {
      await result.current.importFile(file);
    });
    expect(mockNavigate).toHaveBeenCalledWith('/');
    expect(result.current.characters).toHaveLength(2);
    const ids = result.current.characters.map((c) => c.id);
    expect(new Set(ids).size).toBe(2);
    const importedId = result.current.characters[1].id;
    act(() => {
      result.current.deleteCharacter(importedId);
    });
    expect(result.current.characters).toHaveLength(1);
    expect(result.current.characters[0].name).toBe('Hero');
  });

  it('shows error toast when import fails', async () => {
    const { result } = renderHook(() => useCharacters(), {
      wrapper: ({ children }) => (
        <>
          {children}
          <ToastContainer />
        </>
      ),
    });
    await act(async () => {}); // allow load effect
    const file = { text: async () => 'not json' } as unknown as File;
    await act(async () => {
      await result.current.importFile(file);
    });
    expect(
      await screen.findByText('Failed to import characters'),
    ).toBeInTheDocument();
  });
});
