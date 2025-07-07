import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CharactersPage from './CharactersPage';
import type { Character } from '@src/types';

describe('CharactersPage', () => {
  it('renders without crashing', () => {
    const chars: Character[] = [];
    render(
      <MemoryRouter>
        <CharactersPage
          characters={chars}
          activeId={null}
          onSelect={() => {}}
          onUpdate={() => {}}
          onDelete={() => {}}
          theme="western"
        />
      </MemoryRouter>,
    );
    expect(true).toBe(true);
  });
});
