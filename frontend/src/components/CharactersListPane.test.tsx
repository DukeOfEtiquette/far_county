import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import CharactersListPane from './CharactersListPane';
import { baseCharacter } from './testUtils/testData';
import { textClasses } from '../theme/styles';

afterEach(() => cleanup());

describe('CharactersListPane', () => {
  const characters = [
    baseCharacter,
    { ...baseCharacter, id: '2', name: 'Mage' },
  ];

  it('renders characters and calls handlers', () => {
    const onSelect = jest.fn();
    const onDelete = jest.fn();
    render(
      <CharactersListPane
        characters={characters}
        activeId={null}
        onSelect={onSelect}
        onDelete={onDelete}
        theme="dark"
      />,
    );
    fireEvent.click(screen.getByText('Mage (Lvl 1 Adventurer – Sessions 0)'));
    expect(onSelect).toHaveBeenCalledWith('2');
    fireEvent.click(screen.getAllByText('Delete')[0]);
    expect(onDelete).toHaveBeenCalledWith('1');
  });

  it('applies theme classes to heading', () => {
    render(
      <CharactersListPane
        characters={characters}
        activeId={null}
        onSelect={() => {}}
        onDelete={() => {}}
        theme="western"
      />,
    );
    const heading = screen.getByText('Characters');
    expect(heading.className).toContain(textClasses.western);
  });
});
