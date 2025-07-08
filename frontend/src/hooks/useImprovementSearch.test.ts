import { renderHook } from '@testing-library/react';
import { useImprovementSearch } from './useImprovementSearch';
import { IMPROVEMENTS } from '@src/constants/improvements';

describe('useImprovementSearch', () => {
  it('returns all improvements when search is blank', () => {
    const { result } = renderHook(() => useImprovementSearch('', true));
    expect(result.current.length).toBe(IMPROVEMENTS.length);
  });

  it('filters improvements by name', () => {
    const { result } = renderHook(() => useImprovementSearch('cheat', true));
    expect(result.current.map((a) => a.name)).toContain('Cheat Death');
  });

  it('returns empty list when no match', () => {
    const { result } = renderHook(() => useImprovementSearch('missing', true));
    expect(result.current).toEqual([]);
  });

  it('does not match description text', () => {
    const { result } = renderHook(() => useImprovementSearch('time', true));
    expect(result.current.map((a) => a.name)).not.toContain('Cheat Death');
  });
});
