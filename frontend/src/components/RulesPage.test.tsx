import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RulesPage from './RulesPage';

afterEach(() => cleanup());

describe('RulesPage', () => {
  it('renders rules content', () => {
    render(
      <MemoryRouter>
        <RulesPage theme="dark" />
      </MemoryRouter>,
    );
    expect(screen.getByText(/Far\s*County/)).toBeInTheDocument();
    expect(screen.getByText('Core Rules')).toBeInTheDocument();
    expect(screen.getByText('Spellcasting')).toBeInTheDocument();
    expect(screen.getByText('Goods & Services')).toBeInTheDocument();
  });

  it('contains spellcasting anchor', () => {
    render(
      <MemoryRouter>
        <RulesPage theme="dark" />
      </MemoryRouter>,
    );
    expect(screen.getByText('Spellcasting').id).toBe('spellcasting');
  });
});
