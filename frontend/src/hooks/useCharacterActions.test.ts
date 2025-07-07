import { renderHook, act } from '@testing-library/react';
import useCharacterActions from './useCharacterActions';
import { makeCharacter } from '@src/test-utils/makeCharacter';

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
