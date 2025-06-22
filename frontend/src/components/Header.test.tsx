import '@testing-library/jest-dom'
import { render, fireEvent, cleanup } from '@testing-library/react'
import Header from './Header'
import useTheme from '../hooks/useTheme'

afterEach(() => {
  cleanup()
  localStorage.clear()
  document.documentElement.className = ''
})

test('clicking header cycles themes', () => {
  function Wrapper() {
    const { theme, cycle } = useTheme()
    return <Header onClick={cycle} theme={theme} />
  }
  const { container } = render(<Wrapper />)
  const header = container.querySelector('header') as HTMLElement
  expect(document.documentElement.classList.contains('dark')).toBe(true)
  expect(header).toHaveAttribute('data-theme', 'dark')
  fireEvent.click(header)
  expect(document.documentElement.classList.contains('western')).toBe(true)
  fireEvent.click(header)
  expect(document.documentElement.classList.contains('light')).toBe(true)
})

test('header styling updates with theme', () => {
  function Wrapper() {
    const { theme, cycle } = useTheme()
    return <Header onClick={cycle} theme={theme} />
  }
  const { container } = render(<Wrapper />)
  const header = container.querySelector('header') as HTMLElement
  expect(header.className).toContain('bg-gray-800')
  expect(header).toHaveAttribute('data-theme', 'dark')
  fireEvent.click(header)
  expect(header.className).toContain('bg-charred')
  fireEvent.click(header)
  expect(header.className).toContain('bg-white')
})
