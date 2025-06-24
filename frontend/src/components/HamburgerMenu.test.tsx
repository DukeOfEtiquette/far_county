import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HamburgerMenu from './HamburgerMenu';

test('opens and closes the menu', () => {
  render(
    <MemoryRouter>
      <HamburgerMenu theme="dark" />
    </MemoryRouter>,
  );
  expect(screen.queryByRole('navigation')).toBeNull();
  fireEvent.click(screen.getByLabelText('Open menu'));
  expect(screen.getByRole('navigation')).toBeInTheDocument();
  fireEvent.click(screen.getByLabelText('Close menu'));
  expect(screen.queryByRole('navigation')).toBeNull();
});

test('closes when link clicked', () => {
  render(
    <MemoryRouter>
      <HamburgerMenu theme="dark" />
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByLabelText('Open menu'));
  fireEvent.click(screen.getByText('Create'));
  expect(screen.queryByRole('navigation')).toBeNull();
});
