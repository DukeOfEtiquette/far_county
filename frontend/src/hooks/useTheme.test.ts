import { renderHook, act } from '@testing-library/react';
import useTheme from './useTheme';
import { THEME_KEY } from '@src/constants/storageKeys';

describe('useTheme', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('cycles through available themes', () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe('dark');
    act(() => result.current.cycle());
    expect(result.current.theme).toBe('western');
    act(() => result.current.cycle());
    expect(result.current.theme).toBe('light');
    act(() => result.current.cycle());
    expect(result.current.theme).toBe('eldritch');
  });

  it('reads stored theme from localStorage on mount', () => {
    localStorage.setItem(THEME_KEY, 'western');
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe('western');
    expect(document.documentElement.classList.contains('western')).toBe(true);
  });

  it('writes the current theme to localStorage when changed', () => {
    const spy = jest.spyOn(localStorage.__proto__, 'setItem');
    const { result } = renderHook(() => useTheme());
    act(() => result.current.cycle());
    expect(spy).toHaveBeenLastCalledWith(THEME_KEY, 'western');
    act(() => result.current.cycle());
    expect(spy).toHaveBeenLastCalledWith(THEME_KEY, 'light');
    act(() => result.current.cycle());
    expect(spy).toHaveBeenLastCalledWith(THEME_KEY, 'eldritch');
  });

  it('adds the expected class to document.documentElement', () => {
    const { result } = renderHook(() => useTheme());
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    act(() => result.current.cycle());
    expect(document.documentElement.classList.contains('western')).toBe(true);
    act(() => result.current.cycle());
    expect(document.documentElement.classList.contains('light')).toBe(true);
    act(() => result.current.cycle());
    expect(document.documentElement.classList.contains('eldritch')).toBe(true);
  });
});
