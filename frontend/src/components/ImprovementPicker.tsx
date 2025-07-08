import type { FC } from 'react';
import type { ImprovementInfo } from '@src/types/improvementInfo';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  options: ImprovementInfo[];
  choice: string;
  setChoice: (c: string) => void;
  skillChoice: string;
  setSkillChoice: (s: string) => void;
  skills: string[];
  add: () => void;
  theme: Theme;
}

const ImprovementPicker: FC<Props> = ({
  options,
  choice,
  setChoice,
  skillChoice,
  setSkillChoice,
  skills,
  add,
  theme,
}) => (
  <div className="flex flex-wrap gap-2">
    <select
      data-testid="improvement-select"
      className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      value={choice}
      onChange={(e) => setChoice(e.target.value)}
    >
      {options.map((ab) => (
        <option key={ab.name} value={ab.name}>
          {ab.name}
        </option>
      ))}
    </select>
    {choice === 'Expertise' && (
      <select
        className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
        value={skillChoice}
        onChange={(e) => setSkillChoice(e.target.value)}
      >
        {skills.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
    )}
    <button
      onClick={add}
      className={`px-3 py-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
    >
      Add
    </button>
  </div>
);

export default ImprovementPicker;
