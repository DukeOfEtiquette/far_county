import { render, fireEvent, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HamburgerMenu from './HamburgerMenu';

describe('HamburgerMenu', () => {
  it('opens and closes when button clicked', () => {
    render(
      <MemoryRouter>
        <HamburgerMenu theme="dark" />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByTestId('hamburger-button'));
    expect(screen.getByTestId('hamburger-overlay')).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText('Close menu'));
    expect(screen.queryByTestId('hamburger-overlay')).not.toBeInTheDocument();
  });

  it('closes when link clicked', () => {
    render(
      <MemoryRouter>
        <HamburgerMenu theme="dark" />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByTestId('hamburger-button'));
    fireEvent.click(screen.getByText('Create'));
    expect(screen.queryByTestId('hamburger-overlay')).not.toBeInTheDocument();
  });
});
