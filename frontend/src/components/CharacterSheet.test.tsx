import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import CharacterSheet from './CharacterSheet';
import { textClasses } from '@src/theme/styles';
import type { Character } from '@src/types';
import { IMPROVEMENTS } from '@src/constants/improvements';

afterEach(() => {
  cleanup();
});

const character: Character = {
  id: '1',
  name: 'Hero',
  class: {
    name: 'Adventurer',
    skillBonuses: {},
    improvements: [],
    inventory: [],
    spells: [],
    lore: [],
  },
  level: 1,
  sessions: 0,
  baseStats: {},
  skills: [],
  improvements: [],
  inventory: [],
  spells: [],
  lore: [],
  notes: [],
  hp: 8,
  wounds: 0,
  damage: 0,
  dodge: 2,
  guard: 1,
};

test('increments sessions count and hp', () => {
  const onUpdate = jest.fn();
  render(
    <CharacterSheet character={character} onUpdate={onUpdate} theme="dark" />,
  );
  fireEvent.click(screen.getByRole('button', { name: '+1' }));
  expect(onUpdate).toHaveBeenCalledWith({ ...character, sessions: 1, hp: 9 });
});

test('adds a wound', () => {
  const onUpdate = jest.fn();
  render(
    <CharacterSheet character={character} onUpdate={onUpdate} theme="dark" />,
  );
  fireEvent.click(screen.getAllByText('+')[0]);
  expect(onUpdate).toHaveBeenCalledWith({ ...character, wounds: 1 });
});

test('adds damage', () => {
  const onUpdate = jest.fn();
  render(
    <CharacterSheet character={character} onUpdate={onUpdate} theme="dark" />,
  );
  fireEvent.click(screen.getAllByText('+')[1]);
  expect(onUpdate).toHaveBeenCalledWith({ ...character, damage: 1 });
});

test('adds an improvement', () => {
  const onUpdate = jest.fn();
  render(
    <CharacterSheet character={character} onUpdate={onUpdate} theme="dark" />,
  );
  fireEvent.click(screen.getAllByText('Add')[0]);
  const imp = IMPROVEMENTS.find((i) => i.classes.includes('Adventurer'))!;
  expect(onUpdate).toHaveBeenCalledWith({
    ...character,
    improvements: [
      { name: imp.name, description: imp.description, category: imp.category },
    ],
  });
});

test('removes an improvement', () => {
  const imp = IMPROVEMENTS.find((i) => i.classes.includes('Adventurer'))!;
  const char: Character = {
    ...character,
    improvements: [
      { name: imp.name, description: imp.description, category: imp.category },
    ],
  };
  const onUpdate = jest.fn();
  render(<CharacterSheet character={char} onUpdate={onUpdate} theme="dark" />);
  fireEvent.click(screen.getByText('x'));
  expect(onUpdate).toHaveBeenCalledWith({ ...char, improvements: [] });
});

test('adds inventory item', () => {
  const onUpdate = jest.fn();
  render(
    <CharacterSheet character={character} onUpdate={onUpdate} theme="dark" />,
  );
  fireEvent.click(screen.getAllByText('Add')[1]);
  expect(onUpdate).toHaveBeenCalledWith({
    ...character,
    inventory: ['Hand Weapon'],
  });
});

test('removes inventory item', () => {
  const char: Character = { ...character, inventory: ['Bow'] };
  const onUpdate = jest.fn();
  render(<CharacterSheet character={char} onUpdate={onUpdate} theme="dark" />);
  fireEvent.click(screen.getByText('x'));
  expect(onUpdate).toHaveBeenCalledWith({ ...char, inventory: [] });
});

test('toggles low status for item', () => {
  const char: Character = {
    ...character,
    inventory: [{ name: 'Torch', low: false }],
  };
  const onUpdate = jest.fn();
  render(<CharacterSheet character={char} onUpdate={onUpdate} theme="dark" />);
  fireEvent.click(screen.getByText('Full'));
  expect(onUpdate).toHaveBeenCalledWith({
    ...char,
    inventory: [{ name: 'Torch', low: true }],
  });
});

test('adds a spell', () => {
  const onUpdate = jest.fn();
  render(
    <CharacterSheet character={character} onUpdate={onUpdate} theme="dark" />,
  );
  fireEvent.click(screen.getAllByText('Add')[2]);
  expect(onUpdate).toHaveBeenCalledWith({
    ...character,
    spells: ['Acid Spray'],
  });
});

test('removes a spell', () => {
  const char: Character = { ...character, spells: ['Acid Spray'] };
  const onUpdate = jest.fn();
  render(<CharacterSheet character={char} onUpdate={onUpdate} theme="dark" />);
  fireEvent.click(screen.getByText('x'));
  expect(onUpdate).toHaveBeenCalledWith({ ...char, spells: [] });
});

test('adds lore', () => {
  const onUpdate = jest.fn();
  render(
    <CharacterSheet character={character} onUpdate={onUpdate} theme="dark" />,
  );
  fireEvent.change(screen.getByPlaceholderText('Add lore'), {
    target: { value: 'tale' },
  });
  fireEvent.click(screen.getAllByText('Add')[3]);
  expect(onUpdate).toHaveBeenCalledWith({
    ...character,
    lore: ['tale'],
  });
});

test('removes lore', () => {
  const char: Character = { ...character, lore: ['old'] };
  const onUpdate = jest.fn();
  render(<CharacterSheet character={char} onUpdate={onUpdate} theme="dark" />);
  fireEvent.click(screen.getByText('x'));
  expect(onUpdate).toHaveBeenCalledWith({ ...char, lore: [] });
});

test('applies theme classes', () => {
  const { container } = render(
    <CharacterSheet
      character={character}
      onUpdate={() => {}}
      theme="western"
    />,
  );
  const heading = container.querySelector('h2') as HTMLElement;
  expect(heading.className).toContain(textClasses.western);
});

test('renders weapon bonuses section', () => {
  render(
    <CharacterSheet character={character} onUpdate={() => {}} theme="dark" />,
  );
  expect(screen.getByText('Weapon Bonuses')).toBeInTheDocument();
});
