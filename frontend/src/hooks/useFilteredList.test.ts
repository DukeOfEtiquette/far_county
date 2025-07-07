import { renderHook } from '@testing-library/react';
import { useFilteredList } from './useFilteredList';

interface Item {
  name: string;
}
const items: Item[] = [
  { name: 'Banana' },
  { name: 'Apple' },
  { name: 'Apricot' },
];

const match = (item: Item, q: string) => item.name.toLowerCase().includes(q);

describe('useFilteredList', () => {
  it('filters and sorts ascending', () => {
    const { result } = renderHook(() =>
      useFilteredList(items, 'ap', true, match),
    );
    expect(result.current.map((i) => i.name)).toEqual(['Apple', 'Apricot']);
  });

  it('sorts descending', () => {
    const { result } = renderHook(() =>
      useFilteredList(items, '', false, match),
    );
    expect(result.current[0].name).toBe('Banana');
  });
});
