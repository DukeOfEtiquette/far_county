import { render, fireEvent, cleanup } from '@testing-library/react';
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
  const { container } = render(<Wrapper />);
  const logo = container.querySelector('img') as HTMLElement;
  expect(document.documentElement.classList.contains('dark')).toBe(true);
  fireEvent.click(logo);
  expect(document.documentElement.classList.contains('western')).toBe(true);
  fireEvent.click(logo);
  expect(document.documentElement.classList.contains('light')).toBe(true);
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
  const { container } = render(<Wrapper />);
  const logo = container.querySelector('img') as HTMLElement;
  const header = container.querySelector('header') as HTMLElement;
  expect(header.className).toContain('bg-gray-900');
  fireEvent.click(logo);
  expect(header.className).toContain('bg-charred');
  fireEvent.click(logo);
  expect(header.className).toContain('bg-white');
});

test('title links to characters page', () => {
  function Wrapper() {
    const { theme, cycle } = useTheme();
    return (
      <MemoryRouter>
        <Header onClick={cycle} theme={theme} />
      </MemoryRouter>
    );
  }
  const { getByText } = render(<Wrapper />);
  const link = getByText('Far County').closest('a');
  expect(link).not.toBeNull();
  expect(link?.getAttribute('href')).toBe('/');
});
