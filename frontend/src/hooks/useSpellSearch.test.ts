import { renderHook } from '@testing-library/react';
import { useSpellSearch } from './useSpellSearch';
import { SPELLS } from '@src/constants/spells';

describe('useSpellSearch', () => {
  it('filters spells by prefix', () => {
    const { result } = renderHook(() => useSpellSearch('or', true));
    const names = result.current.map((s) => s.name);
    expect(names).toContain('Oracle');
    expect(names).not.toContain('Anthropomorphize');
  });

  it('sorts descending when asc is false', () => {
    const { result: asc } = renderHook(() => useSpellSearch('', true));
    const { result: desc } = renderHook(() => useSpellSearch('', false));
    expect(asc.current[0].name).not.toBe(desc.current[0].name);
    expect(asc.current.length).toBe(SPELLS.length);
  });
});
