import type { FC } from 'react';
import type { Skill } from '@src/types';
import SkillRating from './SkillRating';
import SkillName from './atoms/SkillName';
import SkillActions from './atoms/SkillActions';
import SkillRowContainer from './SkillRowContainer';
import { Theme } from '@src/hooks/useTheme';

interface Props {
  skill: Skill;
  base: number;
  showTip: boolean;
  tooltip: string;
  setActiveTip: (name: string | null) => void;
  save: (name: string, base: number) => void;
  update: (name: string, field: 'success' | 'failure') => void;
  improve: (name: string) => void;
  theme: Theme;
  light?: boolean;
}

const SkillRowContent: FC<Props> = ({
  skill,
  base,
  showTip,
  tooltip,
  setActiveTip,
  save,
  update,
  improve,
  theme,
  light,
}) => (
  <SkillRowContainer theme={theme} light={light}>
    <SkillName
      name={skill.name}
      showTip={showTip}
      tooltip={tooltip}
      theme={theme}
      setActiveTip={setActiveTip}
    />
    <SkillRating
      rating={skill.rating}
      editValue={base}
      onSave={(r) => save(skill.name, r)}
      theme={theme}
    />
    <SkillActions
      name={skill.name}
      success={skill.success}
      failure={skill.failure}
      update={update}
      improve={improve}
      theme={theme}
    />
  </SkillRowContainer>
);

export default SkillRowContent;
