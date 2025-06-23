import { render, screen, cleanup } from '@testing-library/react';
import CharacterDetailPane from './CharacterDetailPane';
import { baseCharacter } from './testUtils/testData';

jest.mock('./CharacterSheet', () => ({
  __esModule: true,
  default: () => <div>sheet</div>,
}));

afterEach(() => cleanup());

describe('CharacterDetailPane rendering', () => {
  it('shows placeholder when character is null', () => {
    render(
      <CharacterDetailPane character={null} onUpdate={() => {}} theme="dark" />,
    );
    expect(screen.getByText('No character selected.')).toBeInTheDocument();
    expect(screen.queryByText('sheet')).toBeNull();
  });

  it('renders CharacterSheet when character provided', () => {
    render(
      <CharacterDetailPane
        character={baseCharacter}
        onUpdate={() => {}}
        theme="dark"
      />,
    );
    expect(screen.getByText('sheet')).toBeInTheDocument();
    expect(screen.queryByText('No character selected.')).toBeNull();
  });
});
