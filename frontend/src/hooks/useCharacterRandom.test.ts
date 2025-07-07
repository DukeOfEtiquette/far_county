import { renderHook, act } from '@testing-library/react';
import useCharacterRandom from './useCharacterRandom';
import * as random from '@src/utils/createCharacterRandom';
import type { InventoryItem } from '@src/types';

afterEach(() => {
  jest.restoreAllMocks();
});

describe('useCharacterRandom', () => {
  it('updates chosen stats', () => {
    const setChosen = jest.fn();
    jest.spyOn(random, 'generateRandomStats').mockReturnValue({ Strength: 42 });
    const { result } = renderHook(() =>
      useCharacterRandom(
        '',
        jest.fn(),
        setChosen,
        jest.fn(),
        jest.fn(),
        jest.fn(),
        jest.fn(),
      ),
    );
    act(() => result.current.randomizeStats());
    expect(setChosen).toHaveBeenCalledWith({ Strength: 42 });
  });

  it('updates options and resets lore', () => {
    const setName = jest.fn();
    const setInventory = jest.fn();
    const setSpells = jest.fn();
    const setLore = jest.fn();
    const setLoreInput = jest.fn();
    jest.spyOn(random, 'generateRandomOptions').mockReturnValue({
      name: 'Bob',
      inventory: ['sword'] as InventoryItem[],
      spells: ['zap'],
    });
    const { result } = renderHook(() =>
      useCharacterRandom(
        '',
        setName,
        jest.fn(),
        setLore,
        setLoreInput,
        setSpells,
        setInventory,
      ),
    );
    act(() => result.current.randomizeOptions());
    expect(setName).toHaveBeenCalledWith('Bob');
    expect(setInventory).toHaveBeenCalledWith(['sword']);
    expect(setSpells).toHaveBeenCalledWith(['zap']);
    expect(setLore).toHaveBeenCalledWith([]);
    expect(setLoreInput).toHaveBeenCalledWith('');
  });
});
