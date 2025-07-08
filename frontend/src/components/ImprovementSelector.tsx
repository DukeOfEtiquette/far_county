import type { FC } from 'react';
import type { Improvement } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import ImprovementPicker from './ImprovementPicker';
import ImprovementItems from './ImprovementItems';
import useImprovementState from '@src/hooks/useImprovementState';
import type { ImprovementInfo } from '@src/types/improvementInfo';
import { textClasses } from '@src/theme/styles';
import { BASE_SKILL_NAMES } from '@src/constants/skills';

interface Props {
  improvements: Improvement[];
  options: ImprovementInfo[];
  onChange: (improvements: Improvement[]) => void;
  theme: Theme;
}

const ImprovementSelector: FC<Props> = ({
  improvements,
  options,
  onChange,
  theme,
}) => {
  const {
    choice,
    setChoice,
    skillChoice,
    setSkillChoice,
    add,
    remove,
    toggleUsed,
  } = useImprovementState(improvements, onChange, options, BASE_SKILL_NAMES);
  return (
    <div className="space-y-2 border rounded p-2">
      <h3 className={`font-bold ${textClasses[theme]}`}>Improvements</h3>
      <ImprovementPicker
        options={options}
        choice={choice}
        setChoice={setChoice}
        skillChoice={skillChoice}
        setSkillChoice={setSkillChoice}
        skills={BASE_SKILL_NAMES}
        add={add}
        theme={theme}
      />
      <ImprovementItems
        improvements={improvements}
        remove={remove}
        toggleUsed={toggleUsed}
        theme={theme}
      />
    </div>
  );
};

export default ImprovementSelector;
