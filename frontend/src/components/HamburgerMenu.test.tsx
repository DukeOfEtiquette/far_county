import { render, fireEvent, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HamburgerMenu from './HamburgerMenu';

it('opens and closes the menu', () => {
  render(
    <MemoryRouter>
      <HamburgerMenu theme="dark" />
    </MemoryRouter>,
  );
  const button = screen.getByLabelText('Open menu');
  fireEvent.click(button);
  expect(screen.getByRole('navigation')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Create'));
  expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
});
