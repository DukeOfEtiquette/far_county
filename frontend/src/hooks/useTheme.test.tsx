import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import React from 'react'
import { ThemeProvider, useTheme } from './useTheme'

afterEach(() => {
  cleanup()
  localStorage.clear()
  document.body.className = ''
})

function TestComp() {
  const { theme, cycleTheme } = useTheme()
  return <button onClick={cycleTheme}>{theme}</button>
}

test('cycles between themes', () => {
  render(
    <ThemeProvider>
      <TestComp />
    </ThemeProvider>
  )
  const btn = screen.getByRole('button')
  expect(btn).toHaveTextContent('dark')
  expect(document.body.className).toContain('theme-dark')
  fireEvent.click(btn)
  expect(btn).toHaveTextContent('light')
  expect(document.body.className).toContain('theme-light')
})
