import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { CHARACTERS_KEY } from './constants/storageKeys';
import fs from 'fs';
import path from 'path';

jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    BrowserRouter: ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={['/']}>{children}</MemoryRouter>
    ),
  };
});

const rules = fs.readFileSync(
  path.join(__dirname, '../public/far_county_rules.md'),
  'utf8',
);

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
];

beforeEach(() => {
  localStorage.setItem(CHARACTERS_KEY, JSON.stringify(characters));
  // @ts-expect-error fetch not typed
  global.fetch = jest.fn(() =>
    Promise.resolve({ text: () => Promise.resolve(rules) }),
  );
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  // @ts-expect-error fetch not typed
  global.fetch.mockReset();
});

test('loads characters from storage and sets active character', async () => {
  render(<App />);
  expect(
    await screen.findByText('Hero (Lvl 1 Adventurer – Sessions 0)'),
  ).toBeInTheDocument();
  expect(screen.getByText(/Hero – Level 1 Adventurer/)).toBeInTheDocument();
});

test('navigates between routes', async () => {
  render(<App />);
  fireEvent.click(screen.getByText('Create'));
  expect(screen.getByPlaceholderText('Name')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Rules'));
  expect(await screen.findByText(/core rules/i)).toBeInTheDocument();
  fireEvent.click(screen.getByText('Spells'));
  expect(await screen.findByText('Acid Spray')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Classes'));
  expect(await screen.findByText('Adventurer')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Characters'));
  expect(
    await screen.findByText(/Hero – Level 1 Adventurer/),
  ).toBeInTheDocument();
});
