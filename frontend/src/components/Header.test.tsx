import { render, fireEvent, cleanup, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Header from './Header';
import useTheme from '../hooks/useTheme';

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.className = '';
});

test('clicking logo cycles themes', () => {
  function Wrapper() {
    const { theme, cycle } = useTheme();
    return (
      <MemoryRouter>
        <Header onClick={cycle} theme={theme} />
      </MemoryRouter>
    );
  }
  const { getByAltText } = render(<Wrapper />);
  const logo = getByAltText('Far County Logo');
  expect(document.documentElement.classList.contains('dark')).toBe(true);
  fireEvent.click(logo);
  expect(document.documentElement.classList.contains('western')).toBe(true);
  fireEvent.click(logo);
  expect(document.documentElement.classList.contains('light')).toBe(true);
  fireEvent.click(logo);
  expect(document.documentElement.classList.contains('eldritch')).toBe(true);
});

test('header styling updates with theme', () => {
  function Wrapper() {
    const { theme, cycle } = useTheme();
    return (
      <MemoryRouter>
        <Header onClick={cycle} theme={theme} />
      </MemoryRouter>
    );
  }
  const { container, getByAltText } = render(<Wrapper />);
  const header = container.querySelector('header') as HTMLElement;
  const logo = getByAltText('Far County Logo');
  expect(header.className).toContain('bg-gray-900');
  fireEvent.click(logo);
  expect(header.className).toContain('bg-charred');
  fireEvent.click(logo);
  expect(header.className).toContain('bg-white');
  fireEvent.click(logo);
  expect(header.className).toContain('bg-purple-900');
});

test('title links to characters page', () => {
  render(
    <MemoryRouter>
      <Header onClick={() => {}} theme="dark" />
    </MemoryRouter>,
  );
  const link = (screen.getByText('Far County') as HTMLAnchorElement).closest(
    'a',
  );
  expect(link).toHaveAttribute('href', '/');
});

test('header uses sticky positioning', () => {
  const { container } = render(
    <MemoryRouter>
      <Header onClick={() => {}} theme="dark" />
    </MemoryRouter>,
  );
  const header = container.querySelector('header') as HTMLElement;
  expect(header.className).toContain('sticky');
  expect(header.className).toContain('top-0');
});
