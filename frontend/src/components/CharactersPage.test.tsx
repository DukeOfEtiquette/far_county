import { render } from '@testing-library/react';
import CharactersPage from './CharactersPage';
import type { Character } from '../types';
import { textClasses } from '../theme/styles';

describe('CharactersPage', () => {
  it('applies theme classes', () => {
    const chars: Character[] = [];
    const { container } = render(
      <CharactersPage
        characters={chars}
        activeId={null}
        onSelect={() => {}}
        onUpdate={() => {}}
        onDelete={() => {}}
        theme="western"
      />,
    );
    expect(container.querySelector('h2')?.className).toContain(
      textClasses.western,
    );
  });
});
