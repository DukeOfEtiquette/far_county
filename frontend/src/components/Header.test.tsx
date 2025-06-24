import { render, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Header from './Header';
import useTheme from '../hooks/useTheme';

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.className = '';
});

test('clicking header cycles themes', () => {
  function Wrapper() {
    const { theme, cycle } = useTheme();
    return (
      <MemoryRouter>
        <Header onClick={cycle} theme={theme} />
      </MemoryRouter>
    );
  }
  const { container } = render(<Wrapper />);
  const header = container.querySelector('header') as HTMLElement;
  expect(document.documentElement.classList.contains('dark')).toBe(true);
  fireEvent.click(header);
  expect(document.documentElement.classList.contains('western')).toBe(true);
  fireEvent.click(header);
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
  const header = container.querySelector('header') as HTMLElement;
  expect(header.className).toContain('bg-gray-900');
  fireEvent.click(header);
  expect(header.className).toContain('bg-charred');
  fireEvent.click(header);
  expect(header.className).toContain('bg-white');
});
