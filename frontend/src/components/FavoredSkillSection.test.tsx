import { render, screen, fireEvent } from '@testing-library/react';
import FavoredSkillSection from './FavoredSkillSection';
import type { CharacterClass } from '@src/types';
import { SKILLS } from '@src/constants/skills';
import { bgClasses } from '@src/theme/styles';

describe('FavoredSkillSection', () => {
  const cls: CharacterClass = {
    name: 'Experienced Adventurer',
    skillBonuses: { Luck: 15 },
    chooseFavoredSkill: 5,
    improvements: [],
    inventory: [],
    spells: [],
    lore: [],
  };

  it('calls onChange when selection changes', () => {
    const onChange = jest.fn();
    render(
      <FavoredSkillSection
        cls={cls}
        value={SKILLS[0].name}
        onChange={onChange}
        theme="dark"
      />,
    );
    fireEvent.change(screen.getByDisplayValue(SKILLS[0].name), {
      target: { value: SKILLS[1].name },
    });
    expect(onChange).toHaveBeenCalledWith(SKILLS[1].name);
  });

  it('applies theme classes', () => {
    render(
      <FavoredSkillSection
        cls={cls}
        value={SKILLS[0].name}
        onChange={() => {}}
        theme="western"
      />,
    );
    expect(screen.getByDisplayValue(SKILLS[0].name).className).toContain(
      bgClasses.western,
    );
  });
});
