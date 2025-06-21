import { renderHook, act } from '@testing-library/react'
import useTheme from './useTheme'

describe('useTheme', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('cycles through available themes', () => {
    const { result } = renderHook(() => useTheme())
    expect(result.current.theme).toBe('dark')
    act(() => result.current.cycle())
    expect(result.current.theme).toBe('light')
    act(() => result.current.cycle())
    expect(result.current.theme).toBe('weird')
    act(() => result.current.cycle())
    expect(result.current.theme).toBe('frontier')
  })
})
