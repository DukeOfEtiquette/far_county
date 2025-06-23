import { render, screen, cleanup } from '@testing-library/react';
import CharacterDetailPane from './CharacterDetailPane';
import { baseCharacter } from './testUtils/testData';
import { textClasses } from '../theme/styles';

test('shows placeholder with theme classes when no character', () => {
  render(<CharacterDetailPane character={null} onUpdate={() => {}} theme="western" />);
  const placeholder = screen.getByText('No character selected.');
  expect(placeholder).toBeInTheDocument();
  expect(placeholder.className).toContain(textClasses.western);
});

test('renders CharacterSheet when character provided', () => {
  render(<CharacterDetailPane character={baseCharacter} onUpdate={() => {}} theme="dark" />);
  expect(screen.getByText(/Hero/)).toBeInTheDocument();
jest.mock('./CharacterSheet', () => ({
  __esModule: true,
  default: jest.fn(() => <div>sheet</div>),
}));

afterEach(() => {
  cleanup();
  jest.clearAllMocks();
});

describe('CharacterDetailPane', () => {
  it('renders CharacterSheet when character provided', () => {
    render(
      <CharacterDetailPane
        character={baseCharacter}
        onUpdate={() => {}}
        theme="dark"
      />,
    );
    expect(screen.getByText('sheet')).toBeInTheDocument();
  });

  it('shows message when no character', () => {
    render(
      <CharacterDetailPane character={null} onUpdate={() => {}} theme="western" />,
    );
    const msg = screen.getByText('No character selected.');
    expect(msg).toBeInTheDocument();
    expect(msg.className).toContain(textClasses.western);
 });
});
