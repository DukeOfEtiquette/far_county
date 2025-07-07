import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import SkillList from './SkillList';
import { skillLightBgClasses } from '@src/theme/styles';
import { baseCharacter } from './testUtils/testData';

afterEach(() => cleanup());

describe('SkillList', () => {
  it('renders a SkillRow for each skill', () => {
    const { container } = render(
      <SkillList character={baseCharacter} onUpdate={() => {}} theme="dark" />,
    );
    // Skill names should be rendered
    baseCharacter.skills.forEach((s) => {
      expect(screen.getByText(s.name)).toBeInTheDocument();
    });
    // There should be a row container for each skill
    const rows = container.querySelectorAll('div.flex');
    expect(rows).toHaveLength(baseCharacter.skills.length);
  });

  it('updates rating and calls onUpdate', () => {
    const onUpdate = jest.fn();
    render(
      <SkillList character={baseCharacter} onUpdate={onUpdate} theme="dark" />,
    );
    fireEvent.click(screen.getByText('30%'));
    const input = screen.getByDisplayValue('30');
    fireEvent.change(input, { target: { value: '35' } });
    fireEvent.blur(input);
    expect(onUpdate).toHaveBeenCalledWith({
      ...baseCharacter,
      baseStats: { ...baseCharacter.baseStats, Stealth: 35 },
      skills: [
        { ...baseCharacter.skills[0], rating: 35 },
        baseCharacter.skills[1],
      ],
    });
  });

  it('passes theme classes to each SkillRow', () => {
    const { container } = render(
      <SkillList
        character={baseCharacter}
        onUpdate={() => {}}
        theme="western"
      />,
    );
    const rows = container.querySelectorAll('div.flex');
    rows.forEach((row) => {
      expect(row.className).toContain(skillLightBgClasses.western);
    });
  });
});
