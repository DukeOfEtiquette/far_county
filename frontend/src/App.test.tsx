import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import React from 'react'
import App from './App'
import { ThemeProvider } from './hooks/useTheme'
import '@testing-library/jest-dom'

afterEach(() => {
  cleanup()
  localStorage.clear()
  document.body.className = ''
})

test('clicking header cycles theme', () => {
  localStorage.setItem('farcounty-characters', '[]')
  render(
    <ThemeProvider>
      <App />
    </ThemeProvider>
  )
  const header = screen.getByText(/Far County Character Manager/)
  const before = document.body.className
  fireEvent.click(header)
  expect(document.body.className).not.toBe(before)
})
