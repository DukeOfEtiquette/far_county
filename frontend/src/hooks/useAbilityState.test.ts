import { renderHook, act } from '@testing-library/react';
import useAbilityState from './useAbilityState';
import type { Ability } from '@src/types';
import { ABILITIES } from '@src/constants/abilities';

afterEach(() => {
  jest.restoreAllMocks();
});

describe('useAbilityState', () => {
  it('adds ability from options', () => {
    const onChange = jest.fn();
    const opts = ABILITIES.slice(0, 1);
    const { result } = renderHook(() => useAbilityState([], onChange, opts));
    act(() => result.current.add());
    expect(onChange).toHaveBeenCalledWith([
      { name: opts[0].name, description: opts[0].description },
    ]);
  });

  it('removes ability by index', () => {
    const abilities: Ability[] = [
      { name: ABILITIES[0].name, description: ABILITIES[0].description },
    ];
    const onChange = jest.fn();
    const { result } = renderHook(() =>
      useAbilityState(abilities, onChange, ABILITIES),
    );
    act(() => result.current.remove(0));
    expect(onChange).toHaveBeenCalledWith([]);
  });

  it('ignores blank input', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() =>
      useAbilityState([], onChange, ABILITIES),
    );
    act(() => result.current.setChoice(''));
    act(() => result.current.add());
    expect(onChange).not.toHaveBeenCalled();
  });
});
