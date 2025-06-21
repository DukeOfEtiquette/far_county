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
    const { cycle } = useTheme()
    return <Header onClick={cycle} />
  }
  render(<Wrapper />)
  const header = document.querySelector('header') as HTMLElement
  expect(document.documentElement.classList.contains('dark')).toBe(true)
  fireEvent.click(header)
  expect(document.documentElement.classList.contains('western')).toBe(true)
  fireEvent.click(header)
  expect(document.documentElement.classList.contains('light')).toBe(true)
})
