import { render, screen } from '@testing-library/react'
import LoreSection from './LoreSection'

describe('LoreSection', () => {
  it('applies theme classes', () => {
    render(
      <LoreSection lore={[]} loreInput="" onLoreInputChange={() => {}} addLore={() => {}} theme="western" />
    )
    expect(screen.getByText('Lore').className).toContain('text-amberlite')
  })
})
