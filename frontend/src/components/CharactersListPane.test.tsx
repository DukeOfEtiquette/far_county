import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CharactersListPane from './CharactersListPane';
import { baseCharacter } from './testUtils/testData';

afterEach(() => cleanup());

describe('CharactersListPane', () => {
  const characters = [
    baseCharacter,
    { ...baseCharacter, id: '2', name: 'Sidekick' },
  ];

  it('renders characters and calls handlers', () => {
    const onSelect = jest.fn();
    const onDelete = jest.fn();
    render(
      <MemoryRouter>
        <CharactersListPane
          characters={characters}
          activeId={null}
          onSelect={onSelect}
          onDelete={onDelete}
          theme="dark"
        />
      </MemoryRouter>,
    );
    fireEvent.click(
      screen.getByText('Sidekick (Lvl 1 Adventurer – Sessions 0)'),
    );
    expect(onSelect).toHaveBeenCalledWith('2');
    fireEvent.click(screen.getAllByText('Delete')[0]);
    expect(onDelete).toHaveBeenCalledWith('1');
    const bordered = document.querySelector('div.border.rounded');
    expect(bordered).not.toBeNull();
  });
});
