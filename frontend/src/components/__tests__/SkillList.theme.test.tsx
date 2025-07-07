import { render, screen, cleanup } from '@testing-library/react';
import SkillList from '@src/components/SkillList';
import { skillLightBgClasses, buttonClasses } from '@src/theme/styles';
import { baseCharacter } from '@src/components/testUtils/testData';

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
    expect(div.className).toContain(skillLightBgClasses.western);
    const btn = screen.getAllByText('Improve')[0] as HTMLElement;
    expect(btn.className).toContain(buttonClasses.western);
  });
});
