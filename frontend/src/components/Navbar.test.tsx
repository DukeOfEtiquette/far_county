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
    const container = screen.getByRole('navigation')
    expect(container).toHaveAttribute('data-theme', 'dark')
  })

  it('highlights Characters on root path', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar />
      </MemoryRouter>
    )
    expect(screen.getByText('Characters').className).toContain('text-amberlite')
    expect(screen.getByText('Create').className).toContain('text-gold')
    expect(screen.getByText('Classes').className).toContain('text-gold')
    const container = screen.getByRole('navigation')
    expect(container).toHaveAttribute('data-theme', 'dark')
  })

  it('highlights Create on /create', () => {
    render(
      <MemoryRouter initialEntries={['/create']}>
        <Navbar />
      </MemoryRouter>
    )
    expect(screen.getByText('Create').className).toContain('text-amberlite')
    expect(screen.getByText('Characters').className).toContain('text-gold')
    expect(screen.getByText('Classes').className).toContain('text-gold')
    const container = screen.getByRole('navigation')
    expect(container).toHaveAttribute('data-theme', 'dark')
  })
})
