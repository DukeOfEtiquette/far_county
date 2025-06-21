import { act } from '@testing-library/react'
import useTheme from './useTheme'
import { renderHook } from '@testing-library/react'

describe('useTheme hook', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.className = ''
  })

  it('cycles through dark, light, and weirdwest', () => {
    const { result } = renderHook(() => useTheme())

    expect(result.current.theme).toBe('dark')

    act(() => result.current.cycle())
    expect(result.current.theme).toBe('light')

    act(() => result.current.cycle())
    expect(result.current.theme).toBe('weirdwest')

    act(() => result.current.cycle())
    expect(result.current.theme).toBe('dark')
  })
})
