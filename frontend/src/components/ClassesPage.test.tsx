import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import ClassesPage from './ClassesPage';
import useTheme from '../hooks/useTheme';

afterEach(() => cleanup());

test('renders class info', () => {
  render(<ClassesPage theme="dark" />);
  expect(screen.getByText('Adventurer')).toBeInTheDocument();
  expect(screen.getByText('Mage')).toBeInTheDocument();
  expect(screen.getByText('Rogue')).toBeInTheDocument();
  // ability from Adventurer class
  expect(screen.getByText('Cheat Death')).toBeInTheDocument();
  // should include the Spells section heading
  expect(screen.getAllByText('Spells').length).toBeGreaterThan(0);
  // classes should not show inventory or lore sections
  expect(screen.queryByText('Inventory')).toBeNull();
  expect(screen.queryByText('Lore')).toBeNull();
});

test('card styling updates with theme', () => {
  function Wrapper() {
    const { theme, cycle } = useTheme();
    return (
      <div>
        <button onClick={cycle}>cycle</button>
        <ClassesPage theme={theme} />
      </div>
    );
  }
  const { container } = render(<Wrapper />);
  const card = container.querySelector('section') as HTMLElement;
  expect(card.className).toContain('bg-gray-800');
  fireEvent.click(screen.getByText('cycle'));
  expect(card.className).toContain('bg-charred');
  fireEvent.click(screen.getByText('cycle'));
  expect(card.className).toContain('bg-white');
  fireEvent.click(screen.getByText('cycle'));
  expect(card.className).toContain('bg-purple-800');
});
