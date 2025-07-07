import { renderHook, act } from '@testing-library/react';
import useNotesState from './useNotesState';
import { Note } from '@src/types';

const note: Note = { id: '1', title: 'Session 1', content: 'text' };

describe('useNotesState', () => {
  it('adds notes and clears input', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() => useNotesState([], onChange));
    act(() => result.current.setTitle(' Title '));
    act(() => result.current.setContent(' Content '));
    act(() => result.current.addNote());
    expect(onChange).toHaveBeenCalledWith([
      expect.objectContaining({ title: 'Title', content: 'Content' }),
    ]);
    expect(result.current.title).toBe('');
    expect(result.current.content).toBe('');
  });

  it('updates notes by index', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() => useNotesState([note], onChange));
    act(() => result.current.updateNote(0, { ...note, title: 'New' }));
    expect(onChange).toHaveBeenCalledWith([{ ...note, title: 'New' }]);
  });

  it('removes notes by index', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() => useNotesState([note], onChange));
    act(() => result.current.removeNote(0));
    expect(onChange).toHaveBeenCalledWith([]);
  });
});
