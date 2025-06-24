import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RulesPage from './RulesPage';

afterEach(() => cleanup());

describe('RulesPage', () => {
  it('renders core sections', () => {
    render(
      <MemoryRouter>
        <RulesPage theme="dark" />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole('heading', { name: 'Far\u00A0County' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Core Rules')).toBeInTheDocument();
    expect(
      screen.getByText(/Classes, Templates.*Advances/),
    ).toBeInTheDocument();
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
