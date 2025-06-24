import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SpellsPage from './SpellsPage';
import { textClasses } from '../theme/styles';

afterEach(() => cleanup());

describe('SpellsPage', () => {
  it('renders table and heading', () => {
    render(
      <MemoryRouter>
        <SpellsPage theme="dark" />
      </MemoryRouter>,
    );
    expect(screen.getByText('Spells')).toBeInTheDocument();
    expect(screen.getByText('Acid Spray')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /spellcasting rules/i }),
    ).toHaveAttribute('href', '/rules#spellcasting');
  });

  it('applies theme classes', () => {
    render(
      <MemoryRouter>
        <SpellsPage theme="western" />
      </MemoryRouter>,
    );
    expect(screen.getByText('Spells').className).toContain(textClasses.western);
  });
});
