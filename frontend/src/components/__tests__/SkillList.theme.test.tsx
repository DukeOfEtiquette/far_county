import { render, screen, cleanup } from '@testing-library/react';
import SkillList from '../SkillList';
import { bgClasses, buttonClasses } from '../../theme/styles';
import { baseCharacter } from '../testUtils/testData';

afterEach(() => cleanup());

describe('SkillList theme classes', () => {
  test('applies theme styles', () => {
    const { container } = render(
      <SkillList
        character={baseCharacter}
        onUpdate={() => {}}
        theme="western"
      />,
    );
    const div = container.querySelector('div.flex') as HTMLElement;
    expect(div.className).toContain(bgClasses.western);
    const btn = screen.getAllByText('Improve')[0] as HTMLElement;
    expect(btn.className).toContain(buttonClasses.western);
  });
});
