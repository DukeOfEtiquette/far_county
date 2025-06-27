import { render } from '@testing-library/react';
import CharactersPage from './CharactersPage';
import type { Character } from '@src/types';

describe('CharactersPage', () => {
  it('renders without crashing', () => {
    const chars: Character[] = [];
    render(
      <CharactersPage
        characters={chars}
        activeId={null}
        onSelect={() => {}}
        onUpdate={() => {}}
        onDelete={() => {}}
        theme="western"
      />,
    );
    expect(true).toBe(true);
  });
});
