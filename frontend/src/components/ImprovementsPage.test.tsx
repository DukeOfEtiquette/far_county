import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ImprovementsPage from './ImprovementsPage';
import { textClasses } from '@src/theme/styles';

afterEach(() => cleanup());

describe('ImprovementsPage', () => {
  it('renders table and heading', () => {
    render(
      <MemoryRouter>
        <ImprovementsPage theme="dark" />
      </MemoryRouter>,
    );
    expect(screen.getByText('Improvements')).toBeInTheDocument();
    expect(screen.getByText('Cheat Death')).toBeInTheDocument();
  });

  it('applies theme classes', () => {
    render(
      <MemoryRouter>
        <ImprovementsPage theme="western" />
      </MemoryRouter>,
    );
    expect(screen.getByText('Improvements').className).toContain(
      textClasses.western,
    );
  });
});
