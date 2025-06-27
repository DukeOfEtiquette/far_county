import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AbilitiesPage from './AbilitiesPage';
import { textClasses } from '@src/theme/styles';

afterEach(() => cleanup());

describe('AbilitiesPage', () => {
  it('renders table and heading', () => {
    render(
      <MemoryRouter>
        <AbilitiesPage theme="dark" />
      </MemoryRouter>,
    );
    expect(screen.getByText('Abilities')).toBeInTheDocument();
    expect(screen.getByText('Cheat Death')).toBeInTheDocument();
  });

  it('applies theme classes', () => {
    render(
      <MemoryRouter>
        <AbilitiesPage theme="western" />
      </MemoryRouter>,
    );
    expect(screen.getByText('Abilities').className).toContain(
      textClasses.western,
    );
  });
});
