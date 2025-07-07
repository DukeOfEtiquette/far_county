import { renderHook } from '@testing-library/react';
import { useAbilitySearch } from './useAbilitySearch';
import { ABILITIES } from '@src/constants/abilities';

describe('useAbilitySearch', () => {
  it('returns all abilities when search is blank', () => {
    const { result } = renderHook(() => useAbilitySearch('', true));
    expect(result.current.length).toBe(ABILITIES.length);
  });

  it('filters abilities by name', () => {
    const { result } = renderHook(() => useAbilitySearch('cheat', true));
    expect(result.current.map((a) => a.name)).toContain('Cheat Death');
  });

  it('returns empty list when no match', () => {
    const { result } = renderHook(() => useAbilitySearch('missing', true));
    expect(result.current).toEqual([]);
  });
});
