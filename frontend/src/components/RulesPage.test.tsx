import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RulesPage from './RulesPage';

afterEach(() => cleanup());

describe('RulesPage', () => {
  it('renders rules content from markdown', () => {
    render(
      <MemoryRouter>
        <RulesPage theme="dark" />
      </MemoryRouter>,
    );
    expect(screen.getByText(/core rules/i)).toBeInTheDocument();
    expect(screen.getByText('Spellcasting')).toBeInTheDocument();
    expect(screen.getByText('Downtime Actions')).toBeInTheDocument();
    expect(screen.getByText(/This living rules document/i)).toBeInTheDocument();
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
