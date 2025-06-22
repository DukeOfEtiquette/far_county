import { render, screen, cleanup } from '@testing-library/react'
import RulesPage from './RulesPage'

afterEach(() => cleanup())

describe('RulesPage', () => {
  it('renders all rule sections', () => {
    const { container } = render(<RulesPage />)
    const iframes = container.querySelectorAll('iframe')
    expect(screen.getByText('Far County Rules')).toBeInTheDocument()
    expect(screen.getByText('Character Sheet')).toBeInTheDocument()
    expect(screen.getByText('Shopping List')).toBeInTheDocument()
    expect(iframes).toHaveLength(3)
    expect(iframes[0]).toHaveAttribute('src', '/pdfs/far_county.pdf')
    expect(iframes[1]).toHaveAttribute('src', '/pdfs/charsheet.pdf')
    expect(iframes[2]).toHaveAttribute('src', '/pdfs/shopping_list.pdf')
  })

  it('applies theme classes', () => {
    render(<RulesPage />)
    expect(screen.getByText('Far County Rules').className).toContain('theme-text')
  })
})
