import type { FC } from 'react';
import type { Skill } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { getSkillTooltip } from './getSkillTooltip';
import SkillRowContent from './SkillRowContent';

interface Props {
  skill: Skill;
  base: number;
  bonus: number;
  activeTip: string | null;
  setActiveTip: (name: string | null) => void;
  save: (name: string, base: number) => void;
  update: (name: string, field: 'success' | 'failure') => void;
  improve: (name: string) => void;
  theme: Theme;
}

const SkillRow: FC<Props> = ({
  skill,
  base,
  bonus,
  activeTip,
  setActiveTip,
  save,
  update,
  improve,
  theme,
}) => {
  const showTip = activeTip === skill.name;
  const tooltip = getSkillTooltip(base, bonus, skill.rating);
  const lightSkills = [
    'Brawling',
    'Shooting',
    'Stealth',
    'Bushcraft',
    'Medicine',
    'Tinkering',
  ];
  const light = lightSkills.includes(skill.name);

  return (
    <SkillRowContent
      skill={skill}
      base={base}
      showTip={showTip}
      tooltip={tooltip}
      setActiveTip={setActiveTip}
      save={save}
      update={update}
      improve={improve}
      theme={theme}
      light={light}
    />
  );
};

export default SkillRow;
