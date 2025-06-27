import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NavItem from './NavItem';
import { textClasses } from '@src/theme/styles';

test('applies active style', () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <NavItem to="/" label="Home" theme="dark" end />
    </MemoryRouter>,
  );
  expect(screen.getByLabelText('Home').className).toContain(textClasses.dark);
});

test('renders inactive style when not active', () => {
  render(
    <MemoryRouter initialEntries={["/create"]}>
      <NavItem to="/" label="Home" theme="dark" end />
    </MemoryRouter>,
  );
  expect(screen.getByLabelText('Home').className).toContain('text-gold');
});
