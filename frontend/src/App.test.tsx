import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { CHARACTERS_KEY } from './constants/storageKeys';
import useTextFile from './hooks/useTextFile';

jest.mock('./hooks/useTextFile');
const mockedTextFile = useTextFile as jest.MockedFunction<typeof useTextFile>;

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
  mockedTextFile.mockReturnValue({
    data: 'text',
    isLoading: false,
    error: null,
  } as unknown as ReturnType<typeof useTextFile>);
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
  expect(
    screen.getByText(/Hero – Level 1 Adventurer/),
  ).toBeInTheDocument();
});

test('navigates between routes', () => {
  render(<App />);
  fireEvent.click(screen.getByText('Create'));
  expect(screen.getByText('Create Character')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Rules'));
  expect(screen.getByText('Far County Rules')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Classes'));
  expect(screen.getByText('Adventurer')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Characters'));
  expect(
    screen.getByText(/Hero – Level 1 Adventurer/),
  ).toBeInTheDocument();
});
