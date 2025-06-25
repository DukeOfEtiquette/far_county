import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { CHARACTERS_KEY } from './constants/storageKeys';

// Replace BrowserRouter with MemoryRouter for testing
jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    BrowserRouter: ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={['/']}>{children}</MemoryRouter>
    ),
  };
});

const characters = [
  {
    id: '1',
    name: 'Hero',
    class: {
      name: 'Adventurer',
      skillBonuses: {},
      abilities: [],
      inventory: [],
      spells: [],
      lore: [],
    },
    level: 1,
    sessions: 0,
    skills: [],
    abilities: [],
    inventory: [],
    spells: [],
    lore: [],
    hp: 10,
    wounds: 0,
    damage: 0,
    dodge: 2,
    guard: 1,
  },
  {
    id: '2',
    name: 'Mage',
    class: {
      name: 'Mage',
      skillBonuses: {},
      abilities: [],
      inventory: [],
      spells: [],
      lore: [],
    },
    level: 2,
    sessions: 0,
    skills: [],
    abilities: [],
    inventory: [],
    spells: [],
    lore: [],
    hp: 8,
    wounds: 0,
    damage: 0,
    dodge: 1,
    guard: 2,
  },
];

beforeEach(() => {
  localStorage.setItem(CHARACTERS_KEY, JSON.stringify(characters));
});

afterEach(() => {
  cleanup();
  localStorage.clear();
});

test('loads characters from storage and sets active character', () => {
  render(<App />);
  expect(
    screen.getByText('Hero (Lvl 1 Adventurer – Sessions 0)'),
  ).toBeInTheDocument();
  expect(screen.getByText(/Hero – Level 1 Adventurer/)).toBeInTheDocument();
});

test('navigates between routes', () => {
  render(<App />);
  fireEvent.click(screen.getByText('Create'));
  expect(screen.getByPlaceholderText('Name')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Rules'));
  expect(screen.getByText(/Core Rules/i)).toBeInTheDocument();
  fireEvent.click(screen.getByText('Spells'));
  expect(screen.getByText('Acid Spray')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Classes'));
  expect(screen.getByText('Adventurer')).toBeInTheDocument();
  fireEvent.click(screen.getByLabelText('Far County'));
  expect(screen.getByText(/Hero – Level 1 Adventurer/)).toBeInTheDocument();
});

test('redirects to create page when no characters exist', () => {
  localStorage.clear();
  render(<App />);
  expect(screen.getByPlaceholderText('Name')).toBeInTheDocument();
});

test('navigating home after redirect shows characters page', () => {
  localStorage.clear();
  render(<App />);
  fireEvent.click(screen.getByLabelText('Far County'));
  expect(screen.queryByPlaceholderText('Name')).not.toBeInTheDocument();
});

test('header and navigation are fixed', () => {
  render(<App />);
  const wrapper = document.querySelector('div.fixed');
  expect(wrapper).toBeInTheDocument();
  expect(wrapper?.className).toContain('top-0');
  const inner = wrapper?.querySelector('.container-custom');
  expect(inner?.className).toContain('border-b');
  expect(inner?.className).toContain('backdrop-blur');

  const main = document.querySelector('div.min-h-screen');
  expect(main?.className).toContain('pt-24');
});
