import { renderHook, act } from '@testing-library/react';
import useCharacterActions from './useCharacterActions';
import type { Character } from '../types';

const makeCharacter = (overrides: Partial<Character> = {}): Character => ({
  id: '1',
  name: 'Hero',
  class: {
    name: 'Adventurer',
    favoredStatBonuses: {},
    abilities: [],
    inventory: [],
    spells: [],
    lore: [],
  },
  level: 1,
  sessions: 0,
  baseStats: {},
  favoredStatBonuses: {},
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
  ...overrides,
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('useCharacterActions', () => {
  it('increments sessions and hp', () => {
    const onUpdate = jest.fn();
    const character = makeCharacter();
    const { result } = renderHook(() =>
      useCharacterActions(character, onUpdate),
    );
    act(() => result.current.increment());
    expect(onUpdate).toHaveBeenCalledWith({ ...character, sessions: 1, hp: 9 });
  });

  it('adds a wound', () => {
    const onUpdate = jest.fn();
    const character = makeCharacter();
    const { result } = renderHook(() =>
      useCharacterActions(character, onUpdate),
    );
    act(() => result.current.addWound());
    expect(onUpdate).toHaveBeenCalledWith({ ...character, wounds: 1 });
  });

  it('heals a wound down to zero', () => {
    const onUpdate = jest.fn();
    const character = makeCharacter({ wounds: 1 });
    const { result } = renderHook(() =>
      useCharacterActions(character, onUpdate),
    );
    act(() => result.current.healWound());
    expect(onUpdate).toHaveBeenCalledWith({ ...character, wounds: 0 });
  });

  it('adds damage', () => {
    const onUpdate = jest.fn();
    const character = makeCharacter();
    const { result } = renderHook(() =>
      useCharacterActions(character, onUpdate),
    );
    act(() => result.current.addDamage());
    expect(onUpdate).toHaveBeenCalledWith({ ...character, damage: 1 });
  });

  it('heals damage down to zero', () => {
    const onUpdate = jest.fn();
    const character = makeCharacter({ damage: 1 });
    const { result } = renderHook(() =>
      useCharacterActions(character, onUpdate),
    );
    act(() => result.current.healDamage());
    expect(onUpdate).toHaveBeenCalledWith({ ...character, damage: 0 });
  });
});
