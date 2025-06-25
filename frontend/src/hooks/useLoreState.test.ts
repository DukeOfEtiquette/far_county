import { renderHook, act } from '@testing-library/react';
import useLoreState from './useLoreState';

afterEach(() => {
  jest.restoreAllMocks();
});

describe('useLoreState', () => {
  it('adds lore and clears input', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() => useLoreState([], onChange));
    act(() => result.current.setLoreInput(' legend '));
    act(() => result.current.addLore());
    expect(onChange).toHaveBeenCalledWith(['legend']);
    expect(result.current.loreInput).toBe('');
  });

  it('removes lore by index', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() => useLoreState(['one', 'two'], onChange));
    act(() => result.current.removeLore(0));
    expect(onChange).toHaveBeenCalledWith(['two']);
  });

  it('ignores blank input', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() => useLoreState([], onChange));
    act(() => result.current.addLore());
    expect(onChange).not.toHaveBeenCalled();
  });
});
