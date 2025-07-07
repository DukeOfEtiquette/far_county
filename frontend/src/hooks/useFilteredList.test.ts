import { renderHook } from '@testing-library/react';
import useFilteredList from './useFilteredList';

type Item = { name: string; tag: string };

const items: Item[] = [
  { name: 'Apple', tag: 'fruit' },
  { name: 'Banana', tag: 'fruit' },
  { name: 'Carrot', tag: 'vegetable' },
];

const match = (item: Item, query: string) =>
  item.name.toLowerCase().includes(query) ||
  item.tag.toLowerCase().includes(query);

describe('useFilteredList', () => {
  it('filters and sorts items', () => {
    const { result, rerender } = renderHook(
      ({ search, asc }) => useFilteredList(items, search, asc, match),
      { initialProps: { search: '', asc: true } },
    );

    expect(result.current.map((i) => i.name)).toEqual([
      'Apple',
      'Banana',
      'Carrot',
    ]);

    rerender({ search: 'fr', asc: true });
    expect(result.current.map((i) => i.name)).toEqual(['Apple', 'Banana']);

    rerender({ search: 'a', asc: false });
    expect(result.current.map((i) => i.name)).toEqual([
      'Carrot',
      'Banana',
      'Apple',
    ]);
  });
});
