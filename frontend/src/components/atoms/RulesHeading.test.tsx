import { render, screen } from '@testing-library/react';
import RulesHeading from './RulesHeading';

test('renders heading with id for spellcasting', () => {
  render(<RulesHeading level={2} text="Spellcasting" />);
  const h = screen.getByRole('heading', { name: 'Spellcasting' });
  expect(h.tagName).toBe('H2');
  expect(h).toHaveAttribute('id', 'spellcasting');
});

test('applies level styles', () => {
  render(<RulesHeading level={1} text="Intro" />);
  const h1 = screen.getByRole('heading', { name: 'Intro' });
  expect(h1.className).toContain('text-3xl');
});
