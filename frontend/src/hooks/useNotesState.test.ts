import { renderHook, act } from '@testing-library/react';
import useNotesState from './useNotesState';
import { Note } from '@src/types';

const note: Note = { id: '1', title: 't', content: 'c' };

describe('useNotesState', () => {
  it('adds notes and clears inputs', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() => useNotesState([], onChange));
    act(() => result.current.setTitle('test'));
    act(() => result.current.setContent('note'));
    act(() => result.current.add());
    expect(onChange).toHaveBeenCalledWith([
      expect.objectContaining({ title: 'test', content: 'note' }),
    ]);
    expect(result.current.title).toBe('');
    expect(result.current.content).toBe('');
  });

  it('updates notes', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() => useNotesState([note], onChange));
    act(() => result.current.update('1', 'a', 'b'));
    expect(onChange).toHaveBeenCalledWith([
      { id: '1', title: 'a', content: 'b' },
    ]);
  });

  it('removes notes', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() => useNotesState([note], onChange));
    act(() => result.current.remove('1'));
    expect(onChange).toHaveBeenCalledWith([]);
  });
});
