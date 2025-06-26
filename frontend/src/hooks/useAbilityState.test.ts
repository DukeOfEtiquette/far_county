import { renderHook, act } from '@testing-library/react';
import useAbilityState from './useAbilityState';
import type { Ability } from '../types';

afterEach(() => {
  jest.restoreAllMocks();
});

describe('useAbilityState', () => {
  it('adds ability and clears inputs', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() => useAbilityState([], onChange));
    act(() => result.current.setName(' Jump '));
    act(() => result.current.setDescription(' leap high '));
    act(() => result.current.add());
    expect(onChange).toHaveBeenCalledWith([
      { name: 'Jump', description: 'leap high' },
    ]);
    expect(result.current.name).toBe('');
    expect(result.current.description).toBe('');
  });

  it('removes ability by index', () => {
    const abilities: Ability[] = [{ name: 'Jump', description: 'high' }];
    const onChange = jest.fn();
    const { result } = renderHook(() => useAbilityState(abilities, onChange));
    act(() => result.current.remove(0));
    expect(onChange).toHaveBeenCalledWith([]);
  });

  it('ignores blank input', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() => useAbilityState([], onChange));
    act(() => result.current.add());
    expect(onChange).not.toHaveBeenCalled();
  });
});
