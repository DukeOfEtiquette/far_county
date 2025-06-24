import { render, screen, cleanup } from '@testing-library/react';
import SpellsPage from './SpellsPage';
import { textClasses } from '../theme/styles';

afterEach(() => cleanup());

describe('SpellsPage', () => {
  it('renders spells table', () => {
    render(<SpellsPage theme="dark" />);
    expect(screen.getByText('Spells')).toBeInTheDocument();
    expect(screen.getByText('Acid Spray')).toBeInTheDocument();
  });

  it('applies theme classes', () => {
    render(<SpellsPage theme="western" />);
    const heading = screen.getByText('Spells');
    expect(heading.className).toContain(textClasses.western);
  });
});
