import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CharacterList from './CharacterList';
import type { Character } from '@src/types';
import useTheme from '@src/hooks/useTheme';

afterEach(() => {
  cleanup();
});

const characters: Character[] = [
  {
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
    hp: 10,
    wounds: 0,
    damage: 0,
    dodge: 2,
    guard: 1,
    spellPower: 2,
  },
  {
    id: '2',
    name: 'Sidekick',
    class: {
      name: 'Adventurer',
      skillBonuses: {},
      improvements: [],
      inventory: [],
      spells: [],
      lore: [],
    },
    level: 2,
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
    dodge: 1,
    guard: 2,
    spellPower: 2,
  },
];

describe('CharacterList', () => {
  it('renders characters and highlights active with theme classes', () => {
    function Wrapper() {
      const { theme } = useTheme();
      return (
        <MemoryRouter>
          <CharacterList
            characters={characters}
            activeId="1"
            onSelect={() => {}}
            onDelete={() => {}}
            theme={theme}
          />
        </MemoryRouter>
      );
    }

    render(<Wrapper />);
    const first = screen.getByText('Hero (Lvl 1 Adventurer – Sessions 0)');
    const second = screen.getByText('Sidekick (Lvl 2 Adventurer – Sessions 0)');
    expect(first.className).toContain('bg-gray-700');
    expect(second.className).toContain('bg-gray-900');
  });

  it('calls onSelect when clicked', () => {
    const onSelect = jest.fn();
    render(
      <MemoryRouter>
        <CharacterList
          characters={characters}
          activeId={null}
          onSelect={onSelect}
          onDelete={() => {}}
          theme="dark"
        />
      </MemoryRouter>,
    );
    fireEvent.click(
      screen.getByText('Sidekick (Lvl 2 Adventurer – Sessions 0)'),
    );
    expect(onSelect).toHaveBeenCalledWith('2');
  });

  it('calls onDelete when Delete clicked', () => {
    const onDelete = jest.fn();
    render(
      <MemoryRouter>
        <CharacterList
          characters={characters}
          activeId={null}
          onSelect={() => {}}
          onDelete={onDelete}
          theme="dark"
        />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getAllByText('Delete')[0]);
    expect(onDelete).toHaveBeenCalledWith('1');
  });

  it('shows create link on desktop', () => {
    render(
      <MemoryRouter>
        <CharacterList
          characters={characters}
          activeId={null}
          onSelect={() => {}}
          onDelete={() => {}}
          theme="dark"
        />
      </MemoryRouter>,
    );
    const link = screen.getByLabelText('Create character');
    expect(link).toHaveAttribute('href', '/create');
    expect(link.parentElement?.className).toContain('hidden md:flex');
  });
});
