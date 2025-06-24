import { render, screen, cleanup } from '@testing-library/react';
import SpellsPage from './SpellsPage';
import { textClasses } from '../theme/styles';

afterEach(() => cleanup());

describe('SpellsPage', () => {
  it('renders table and heading', () => {
    render(<SpellsPage theme="dark" />);
    expect(screen.getByText('Spells')).toBeInTheDocument();
    expect(
      screen.getByText('spellcasting rules').closest('a')?.getAttribute('href'),
    ).toBe('/rules#spellcasting');
    expect(screen.getByText('Acid Spray')).toBeInTheDocument();
  });

  it('applies theme classes', () => {
    render(<SpellsPage theme="western" />);
    expect(screen.getByText('Spells').className).toContain(textClasses.western);
    expect(screen.getByText('spellcasting rules').className).toContain(
      'underline',
    );
  });
});
