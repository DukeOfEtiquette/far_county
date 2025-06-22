import { render, screen } from '@testing-library/react';
import LoreSection from './LoreSection';
import { textClasses } from '../theme/styles';

describe('LoreSection', () => {
  it('applies theme classes', () => {
    render(
      <LoreSection
        lore={[]}
        loreInput=""
        onLoreInputChange={() => {}}
        addLore={() => {}}
        theme="western"
      />,
    );
    expect(screen.getByText('Lore').className).toContain(textClasses.western);
  });
});
