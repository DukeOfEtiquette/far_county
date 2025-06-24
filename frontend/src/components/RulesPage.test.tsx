import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RulesPage from './RulesPage';

afterEach(() => cleanup());

describe('RulesPage', () => {
  it('renders rules, sheet link, and shopping list', () => {
    render(
      <MemoryRouter>
        <RulesPage theme="dark" />
      </MemoryRouter>,
    );
    expect(screen.getByText('Far County Rules')).toBeInTheDocument();
    expect(screen.getByText('Character Sheet')).toBeInTheDocument();
    expect(screen.getByText('Shopping List')).toBeInTheDocument();
    expect(screen.getByText('FAR COUNTY')).toBeInTheDocument();
    expect(screen.getByText('Goods and Services')).toBeInTheDocument();
    expect(screen.getByText('Download PDF')).toBeInTheDocument();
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
