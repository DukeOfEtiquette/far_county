import "@testing-library/jest-dom"
import { render, screen, cleanup } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Navbar from './Navbar'

afterEach(() => cleanup())

describe('Navbar', () => {
  it('renders all links', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar />
      </MemoryRouter>
    )
    expect(screen.getByText('Characters')).toBeInTheDocument()
    expect(screen.getByText('Create')).toBeInTheDocument()
    expect(screen.getByText('Classes')).toBeInTheDocument()
    expect(screen.getByText('Rules')).toBeInTheDocument()
  })

  it('highlights Characters on root path', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar />
      </MemoryRouter>
    )
    expect(screen.getByText('Characters').className).toContain('text-gold-500')
    expect(screen.getByText('Create').className).toContain('text-white')
  })

  it('highlights Create on /create', () => {
    render(
      <MemoryRouter initialEntries={['/create']}>
        <Navbar />
      </MemoryRouter>
    )
    expect(screen.getByText('Create').className).toContain('text-gold-500')
    expect(screen.getByText('Characters').className).toContain('text-white')
  })

  it('highlights Classes on /classes', () => {
    render(
      <MemoryRouter initialEntries={['/classes']}>
        <Navbar />
      </MemoryRouter>
    )
    expect(screen.getByText('Classes').className).toContain('text-gold-500')
    expect(screen.getByText('Characters').className).toContain('text-white')
  })
})
